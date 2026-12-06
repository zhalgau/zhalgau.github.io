#!/usr/bin/env node
/*
 * Встраивание иллюстраций в index.html по манифесту. Без зависимостей.
 *
 *     node tools/embed-images.js design/illustrations/embed-example.json
 *     node tools/embed-images.js манифест.json --dry-run
 *
 * Формат манифеста и правила — в design/illustrations/README.md.
 *
 * Флаги:
 *   --dry-run        ничего не писать, только напечатать, что изменится
 *   --index <файл>   править другой index.html (для проверок на копии)
 *   --img-dir <папка> где искать webp (по умолчанию assets/img рядом с index.html, иначе в репозитории)
 *   --bump-img-cache поднять IMG_CACHE в sw.js (v1 → v2): нужно, только если
 *                    картинку ПЕРЕГЕНЕРИРОВАЛИ под тем же id
 *
 * Скрипт не трогает версию: после встраивания запусти
 * `node tools/stamp-version.js`, затем `node tools/check.js`.
 * Повторный запуск с теми же данными ничего не меняет и не дублирует.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const argv = process.argv.slice(2);
const flag = (n) => argv.includes(n);
const opt = (n) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
const valueFlags = ['--index', '--img-dir'];
const manifestPath = argv.find((a, i) => !a.startsWith('--') && !valueFlags.includes(argv[i - 1]));
const DRY = flag('--dry-run');
const INDEX = path.resolve(opt('--index') || path.join(ROOT, 'index.html'));
const nextToIndex = path.join(path.dirname(INDEX), 'assets', 'img');
const IMG_DIR = path.resolve(opt('--img-dir') || (fs.existsSync(nextToIndex) ? nextToIndex : path.join(ROOT, 'assets', 'img')));

function die(msg) { console.error('ОШИБКА: ' + msg); process.exit(1); }
if (!manifestPath) die('не указан манифест. Пример: node tools/embed-images.js design/illustrations/embed-example.json');

/* ---------- размер webp без библиотек ---------- */
function webpSize(file) {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') throw new Error('не webp: ' + file);
  const t = b.toString('ascii', 12, 16);
  if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (t === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
  throw new Error('неизвестный тип webp ' + t);
}

const escHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escJs = (s) => s.replace(/\\/g, '\\\\').replace(/"/g, '\\"');

/* ---------- манифест ---------- */
let manifest;
try { manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8').replace(/^﻿/, '')); }
catch (e) { die('манифест не читается как JSON: ' + e.message); }
const entries = Array.isArray(manifest) ? manifest : manifest.images;
if (!Array.isArray(entries) || !entries.length) die('в манифесте нет массива "images"');

entries.forEach((e, i) => {
  const where = `запись №${i + 1}${e && e.id ? ' (' + e.id + ')' : ''}`;
  if (!e || typeof e !== 'object') die(where + ': не объект');
  if (!e.id || !/^[a-z0-9][a-z0-9-]*$/.test(e.id)) die(where + ': "id" — имя файла без расширения (a-z, 0-9, дефис)');
  if (e.kind !== 'scene' && e.kind !== 'text') die(where + ': "kind" должен быть "scene" или "text"');
  if (!e.anchor || typeof e.anchor !== 'string') die(where + ': нет "anchor"');
  if (!e.alt || !e.alt.trim()) die(where + ': пустой "alt"');
  if (e.kind === 'text' && e.position && !['before', 'after'].includes(e.position)) die(where + ': "position" — "before" или "after"');
});
const seen = new Set();
for (const e of entries) { if (seen.has(e.id)) die('id "' + e.id + '" встречается в манифесте дважды'); seen.add(e.id); }

/* ---------- index.html ---------- */
const orig = fs.readFileSync(INDEX, 'utf8');
const EOL = orig.includes('\r\n') ? '\r\n' : '\n';
const lines = orig.split(EOL);   // строки без перевода строки: правим как массив
const report = [];
let changed = 0;

const figureHtml = (e, w, h) =>
  '<figure class="scene-img"><img src="assets/img/' + e.id + '.webp" srcset="assets/img/' + e.id + '-640.webp 640w, assets/img/' + e.id +
  '.webp 960w" sizes="(min-width:700px) 640px, calc(100vw - 32px)" loading="lazy" decoding="async" width="' + w + '" height="' + h +
  '" alt="' + escHtml(e.alt) + '">' + (e.caption ? '<figcaption>' + escHtml(e.caption) + '</figcaption>' : '') + '</figure>';

for (const e of entries) {
  for (const f of [e.id + '.webp', e.id + '-640.webp']) {
    if (!fs.existsSync(path.join(IMG_DIR, f))) die(`${e.id}: нет файла ${path.join(IMG_DIR, f)} (сначала sh tools/compress-img.sh ${e.id})`);
  }
  const [w, h] = webpSize(path.join(IMG_DIR, e.id + '.webp'));

  if (e.kind === 'scene') {
    const re = new RegExp('^\\s*\\{\\s*id:"' + e.anchor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"\\s*,');
    const hits = lines.map((l, i) => (re.test(l) ? i : -1)).filter((i) => i >= 0);
    if (hits.length === 0) die(`${e.id}: сцена с id:"${e.anchor}" не найдена в SCENES`);
    if (hits.length > 1) die(`${e.id}: сцена id:"${e.anchor}" найдена ${hits.length} раз (строки ${hits.map((i) => i + 1).join(', ')})`);
    const at = hits[0];
    const next = lines[at + 1] || '';
    // уже есть img у этой сцены (в строке сразу после заголовка сцены)
    if (/^\s*img:"/.test(next)) {
      const same = next.includes('img:"' + e.id + '"');
      report.push(`= ${e.id}: сцена "${e.anchor}" уже с картинкой${same ? '' : ' ДРУГОЙ (' + next.trim().slice(0, 40) + '…) — не трогаю'}`);
      if (!same) process.exitCode = 1;
      continue;
    }
    const used = lines.findIndex((l) => l.includes('img:"' + e.id + '"'));
    if (used >= 0) die(`${e.id}: img:"${e.id}" уже стоит в другом месте (строка ${used + 1}), а якорь — сцена "${e.anchor}"`);
    const indent = (next.match(/^\s*/) || [''])[0];
    const line = indent + 'img:"' + e.id + '", imgAlt:"' + escJs(e.alt) + '"' + (e.caption ? ', imgCap:"' + escJs(e.caption) + '"' : '') + ',';
    lines.splice(at + 1, 0, line);
    changed++;
    report.push(`+ ${e.id}: сцена "${e.anchor}", после строки ${at + 1}:\n    ${line.trim().slice(0, 150)}`);
  } else {
    const src = 'src="assets/img/' + e.id + '.webp"';
    const have = lines.findIndex((l) => l.includes('<figure class="scene-img"><img ' + src));
    if (have >= 0) {
      const same = lines[have].trim() === figureHtml(e, w, h);
      report.push(`= ${e.id}: figure уже есть (строка ${have + 1})${same ? '' : ' — но с другим alt/подписью; не трогаю, правь руками'}`);
      continue;
    }
    const hits = lines.map((l, i) => (l.includes(e.anchor) ? i : -1)).filter((i) => i >= 0);
    if (hits.length === 0) die(`${e.id}: якорь «${e.anchor}» не найден ни в одной строке index.html`);
    if (hits.length > 1) die(`${e.id}: якорь «${e.anchor}» найден в ${hits.length} строках (${hits.slice(0, 6).map((i) => i + 1).join(', ')}) — сделай его длиннее`);
    const at = hits[0];
    const indent = (lines[at].match(/^\s*/) || [''])[0];
    const pos = e.position || 'after';
    const line = indent + figureHtml(e, w, h);
    lines.splice(pos === 'before' ? at : at + 1, 0, line);
    changed++;
    report.push(`+ ${e.id}: текст, ${pos === 'before' ? 'перед' : 'после'} строки ${at + 1} («${lines[pos === 'before' ? at + 1 : at].trim().slice(0, 70)}»), ${w}×${h}`);
  }
}

console.log((DRY ? '[dry-run] ' : '') + 'index: ' + INDEX);
report.forEach((r) => console.log(r));

if (changed && !DRY) fs.writeFileSync(INDEX, lines.join(EOL));

/* ---------- sw.js: только при перегенерации ---------- */
if (flag('--bump-img-cache')) {
  const swFile = path.join(path.dirname(INDEX), 'sw.js');
  const sw = fs.readFileSync(swFile, 'utf8');
  const m = sw.match(/kazakh-grammar-img-v(\d+)/);
  if (!m) die('в sw.js нет IMG_CACHE вида kazakh-grammar-img-vN');
  const to = 'kazakh-grammar-img-v' + (Number(m[1]) + 1);
  console.log((DRY ? '[dry-run] ' : '') + 'sw.js: ' + m[0] + ' → ' + to);
  if (!DRY) fs.writeFileSync(swFile, sw.replace(m[0], to));
} else if (changed) {
  console.log('sw.js не трогаю: новые файлы IMG_CACHE подхватывает сам (бампать только при замене картинки под тем же id).');
}
console.log(changed ? (DRY ? `Было бы вставлено: ${changed}.` : `Вставлено: ${changed}. Дальше: node tools/stamp-version.js && node tools/check.js`) : 'Менять нечего.');
