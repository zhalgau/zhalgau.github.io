#!/usr/bin/env node
/*
 * Проверки курса. Запуск из корня репозитория:
 *
 *     node tools/check.js
 *
 * Курс — один index.html на несколько тысяч строк, и почти все поломки в нём
 * тихие: забытый регистр не роняет страницу, а просто выключает тему; слово
 * без словарной статьи не переводится по тапу, но выглядит как обычное.
 * Глазами это не ловится, поэтому четыре проверки ниже.
 *
 * ВАЖНО: скрипт не хранит копию данных приложения. И словарь, и список
 * отрезаемых окончаний он вытаскивает из самого index.html — иначе разошлись
 * бы, как когда-то разошлись наборы слов и VOCAB.
 *
 * Ещё две проверки требуют браузера и живут в tools/browser-checks.js:
 * ширина таблиц и прохождение заданий на 11/11.
 */

'use strict';

const fs = require('fs');
const path = require('path');

const FILE = path.join(path.resolve(__dirname, '..'), 'index.html');
const html = fs.readFileSync(FILE, 'utf8');

let failed = 0;
const ok   = (msg) => console.log('  ok   ' + msg);
const bad  = (msg) => { failed++; console.log('  ФЕЙЛ ' + msg); };
const head = (msg) => console.log('\n' + msg);

/* ============ данные из самого index.html ============ */

// Словарь VOCAB + наборы «Слова N», которые досыпает seedVocabFromWordsets.
function buildVocab() {
  const start = html.indexOf('var VOCAB');
  const end   = html.indexOf('\n  };', start);
  if (start < 0 || end < 0) throw new Error('не нашёл объект VOCAB в index.html');
  const vocab = new Set();
  for (const m of html.slice(start, end).matchAll(/"([^"]+)"\s*:\s*"/g)) vocab.add(m[1]);
  // .w может нести дополнительный класс (class="w zi") — приложение берёт
  // элемент через querySelector(".w"), значит и мы должны.
  for (const m of html.matchAll(/<span class="w[^"]*">([^<]*)<\/span>/g)) {
    vocab.add(m[1].trim().toLowerCase());
  }
  return vocab;
}

function buildStrip() {
  const m = html.match(/var STRIP = \[([\s\S]*?)\];/);
  if (!m) throw new Error('не нашёл массив STRIP в index.html');
  return [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
}

function buildVoicing() {
  const m = html.match(/\{\s*"ғ":"қ"[^}]*\}/);
  if (!m) throw new Error('не нашёл таблицу озвончения в stripOnce');
  const map = {};
  for (const p of m[0].matchAll(/"(.)":"(.)"/g)) map[p[1]] = p[2];
  return map;
}

const VOCAB   = buildVocab();
const STRIP   = buildStrip();
const VOICING = buildVoicing();

// Повторяет lookupWord из приложения: поиск в ширину по цепочкам отрезаний
// до трёх шагов, с попыткой вернуть озвончение (кітабым → кітаб → кітап).
function stripOnce(w) {
  const out = [];
  for (const s of STRIP) {
    if (w.length > s.length + 1 && w.slice(-s.length) === s) {
      const base = w.slice(0, -s.length);
      out.push(base);
      const back = VOICING[base.slice(-1)];
      if (back) out.push(base.slice(0, -1) + back);
    }
  }
  return out;
}

function lookup(raw) {
  const w = raw.toLowerCase();
  if (VOCAB.has(w)) return true;
  let frontier = [w];
  const seen = new Set();
  for (let depth = 0; depth < 3; depth++) {
    const next = [];
    for (const word of frontier) {
      for (const cand of stripOnce(word)) {
        if (seen.has(cand)) continue;
        seen.add(cand);
        if (VOCAB.has(cand)) return true;
        next.push(cand);
      }
    }
    if (!next.length) break;
    frontier = next;
  }
  return false;
}

/* ============ 1. баланс тегов ============ */

function checkBalance() {
  head('1. Баланс HTML');
  const VOID = new Set(['br','img','input','meta','link','hr','source','area','base','col','embed','param','track','wbr']);
  const clean = html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '');
  const stack = [];
  let errors = 0;
  for (const m of clean.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g)) {
    const closing = m[1] === '/';
    const tag = m[2].toLowerCase();
    if (VOID.has(tag) || m[3].trim().endsWith('/')) continue;
    if (!closing) { stack.push(tag); continue; }
    const top = stack.pop();
    if (top !== tag) {
      bad(`</${tag}> там, где ожидался </${top || '—'}>: …${clean.slice(Math.max(0, m.index - 90), m.index + 30).replace(/\s+/g, ' ')}`);
      if (++errors > 3) return;
    }
  }
  if (errors) return;
  if (stack.length) bad('незакрытые теги: ' + stack.join(', '));
  else ok('все теги закрыты');
}

/* ============ 2. связность тем ============ */

// Тема живёт в пяти местах сразу, и забытое место не роняет страницу,
// а просто выключает часть темы. Поэтому проверяем все пять.
function checkStructure() {
  head('2. Связность тем');

  const screenIds = [...html.matchAll(/id="(screen-[^"]+)"/g)].map((m) => m[1]);
  const dups = screenIds.filter((v, i) => screenIds.indexOf(v) !== i);
  if (dups.length) bad('повторяющиеся id экранов: ' + [...new Set(dups)].join(', '));
  else ok(`${screenIds.length} экранов, id уникальны`);

  // Литералы вида data-open="'+w.id+'" приходят из шаблонных строк в JS.
  const opens = [...new Set([...html.matchAll(/data-open="([^"]+)"/g)].map((m) => m[1]))]
    .filter((o) => !o.includes("'"));
  const orphan = opens.filter((o) => !screenIds.includes('screen-' + o));
  if (orphan.length) bad('data-open без экрана: ' + orphan.join(', '));
  else ok(`${opens.length} переходов ведут на существующие экраны`);

  const topics = [...new Set(
    [...html.matchAll(/<div class="screen topic-screen"[^>]*data-topic="([^"]+)"/g)].map((m) => m[1])
  )];
  let broken = 0;
  for (const t of topics) {
    const missing = [];
    if (!html.includes(`data-badge="${t}"`))            missing.push('значка «пройдено»');
    if (!html.includes(`data-check="${t}"`))            missing.push('строки на главной');
    if (!html.includes(`pane-quiz" data-topic="${t}"`)) missing.push('вкладки заданий');
    if (!new RegExp(`"${t}"\\s*:\\s*\\d+`).test(html))  missing.push('минут в TOPIC_MINUTES');
    if (!new RegExp(`_TOPICS = \\[[^\\]]*"${t}"`).test(html)) missing.push('регистра <БЛОК>_TOPICS');
    if (missing.length) { bad(`тема «${t}» без ${missing.join(', ')}`); broken++; }
  }
  if (!broken) ok(`${topics.length} тем подключены целиком`);
}

/* ============ 3. тап-перевод ============ */

// Слово в тексте, которого нет в словаре, не подсвечивает ошибку — оно
// просто молча не переводится по тапу. Для новичка это дыра в тексте.
function checkVocabCoverage() {
  head('3. Тап-перевод текстов');
  const KK = /[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]+/g;
  const missing = new Map();

  const zones = [
    ...html.matchAll(/<p class="storytext">([\s\S]*?)<\/p>/g),
    ...html.matchAll(/<p class="dline">([\s\S]*?)<\/p>/g),
  ];
  for (const zone of zones) {
    const text = zone[1]
      .replace(/<span class="speaker">[\s\S]*?<\/span>/g, '')
      .replace(/<[^>]+>/g, ' ');
    for (const m of text.matchAll(KK)) {
      const w = m[0].toLowerCase();
      if (!lookup(w)) missing.set(w, (missing.get(w) || 0) + 1);
    }
  }

  if (missing.size) {
    bad(`${missing.size} слов не переводятся — добавь их в VOCAB целиком:`);
    console.log('       ' + [...missing.keys()].sort().join(', '));
  } else {
    ok(`${zones.length} текстов и реплик, каждое слово переводится`);
  }
}

/* ============ 4. целостность заданий ============ */

// Опечатка в data-answer делает задание нерешаемым: правильного варианта
// либо нет среди опций, либо нет в банке слов.
function checkQuizData() {
  head('4. Задания');
  let problems = 0;

  for (const m of html.matchAll(/data-answer="([^"]*)" data-words="([^"]*)"/g)) {
    const answer = m[1].toLowerCase().replace(/[.,!?;:—–-]/g, '').split(/\s+/).filter(Boolean).sort().join(' ');
    const words  = m[2].toLowerCase().split('|').filter(Boolean).sort().join(' ');
    if (answer !== words) {
      bad(`сборка предложения: ответ «${m[1]}» не собирается из банка «${m[2]}»`);
      problems++;
    }
  }

  for (const m of html.matchAll(/<select class="mc" data-answer="([^"]*)">([\s\S]*?)<\/select>/g)) {
    const answer  = m[1];
    const options = [...m[2].matchAll(/<option value="([^"]*)"/g)].map((o) => o[1]);
    if (!answer) { bad('у выпадающего списка пустой data-answer'); problems++; continue; }
    if (!options.includes(answer)) {
      bad(`выбор из списка: правильного варианта «${answer}» нет среди опций (${options.filter(Boolean).join(', ')})`);
      problems++;
    }
  }

  const blanks = [...html.matchAll(/<input class="blank" data-answer="([^"]*)"/g)];
  for (const m of blanks) {
    if (!m[1].trim()) { bad('у поля ввода пустой data-answer'); problems++; }
  }

  if (!problems) {
    const builds  = [...html.matchAll(/data-words="/g)].length;
    const selects = [...html.matchAll(/<select class="mc"/g)].length;
    ok(`${blanks.length} полей, ${selects} списков, ${builds} сборок — ответы согласованы`);
  }
}

/* ============ 5. шпаргалки (K3) ============ */

// Кнопка «Подсказка» открывает шпаргалку — ядро правила, собранное из
// элементов «Ереже» с data-cheat. Тема с заданиями без data-cheat осталась бы
// без кнопки, и ученик снова ушёл бы читать правило целиком. Скрытая строка
// (data-cheat hidden) должна быть короткой: это одна мысль, а не абзац.
function checkCheats() {
  head('5. Шпаргалки');
  let problems = 0, lines = 0, topics = 0;
  const re = /<div class="screen topic-screen" id="screen-([^"]+)"[^>]*>([\s\S]*?)(?=<div class="screen |<script)/g;
  for (const m of html.matchAll(re)) {
    const body = m[2];
    if (!/<div class="pane pane-quiz"/.test(body)) continue;
    topics++;
    const rule = (body.match(/<div class="pane pane-rule[^"]*">([\s\S]*?)<div class="pane pane-/) || [])[1] || '';
    const n = (rule.match(/ data-cheat[ >]/g) || []).length;
    const outside = (body.match(/ data-cheat[ >]/g) || []).length - n;
    if (!n) { bad(`тема ${m[1]}: есть задания, но нет ни одного data-cheat в «Ереже»`); problems++; }
    if (outside) { bad(`тема ${m[1]}: data-cheat вне «Ереже» — в шпаргалку не попадёт`); problems++; }
    for (const h of rule.matchAll(/<p class="cheat-line" data-cheat hidden>([\s\S]*?)<\/p>/g)) {
      const len = h[1].replace(/<[^>]+>/g, '').length;
      if (len > 160) { bad(`тема ${m[1]}: строка только для шпаргалки длиннее 160 знаков (${len})`); problems++; }
    }
    // <p> внутри <table> браузер выносит над таблицей — строка встанет не там.
    for (const t of rule.matchAll(/<table[^>]*>([\s\S]*?)<\/table>/g)) {
      if (/data-cheat hidden/.test(t[1])) { bad(`тема ${m[1]}: строка шпаргалки внутри <table>`); problems++; }
    }
    lines += n;
  }
  if (!problems) ok(`${topics} тем с заданиями, у каждой шпаргалка · ${lines} строк ядра`);
}

/* ============ 6. диалоги для «Участвовать» (K4) ============ */

// В «Участвовать» над полем стоит смысл реплики по-русски — он берётся из
// .ru-translation, разрезанного по <br> (пустые строки между сценками
// выпадают). Если строк перевода больше или меньше, чем реплик, задание
// теряет подсказку смысла, а «Не помню» без лишних слов из наборов темы
// превращает сборку в раскладывание реплики по порядку.
function checkDialogues() {
  head('6. Диалоги для «Участвовать»');
  let problems = 0, dialogs = 0, lines = 0;
  const re = /<div class="screen topic-screen" id="screen-([^"]+)" data-topic[^>]*>([\s\S]*?)(?=<div class="screen |<script)/g;
  for (const m of html.matchAll(re)) {
    const body = m[2];
    const words = [...body.matchAll(/<span class="w[^"]*">([^<]+)<\/span>/g)].length;
    for (const d of body.matchAll(/<div class="mini-text">\s*<div class="dialogue">([\s\S]*?)<\/div>([\s\S]*?)<\/div>\s*<\/div>/g)) {
      const speakers = new Set([...d[1].matchAll(/<span class="speaker">([^<]+?):?<\/span>/g)].map(x => x[1]));
      const n = (d[1].match(/class="dline"/g) || []).length;
      if (speakers.size < 2 || n < 2) continue;
      dialogs++; lines += n;
      const tr = (d[2].match(/<p class="ru-translation">([\s\S]*?)<\/p>/) || [])[1];
      const k = tr ? tr.split(/<br\s*\/?>/).filter(x => x.replace(/<[^>]+>/g, '').trim()).length : 0;
      if (k !== n) { bad(`тема ${m[1]}: реплик ${n}, строк перевода ${k}`); problems++; }
      if (words < 4) { bad(`тема ${m[1]}: в наборах слов меньше 4 слов — не из чего взять лишние в банк`); problems++; }
    }
  }
  if (!problems) ok(`${dialogs} диалогов в темах, ${lines} реплик — у каждой строка перевода`);
}

/* ============ 7. фразы для очереди повторения (K5) ============ */

// Очередь «Қайталау» берёт сборки .qbuild из заданий: смысл фразы — текст
// .ru-hint в том же .qitem. Сборка без подсказки смысла попала бы в очередь
// без перевода — ученику нечего было бы вспоминать. Фраза короче двух слов
// или длиннее 14 в очередь не идёт — это не ошибка, только счёт.
function checkPhrases() {
  head('7. Фразы для очереди повторения');
  let problems = 0, builds = 0, skipped = 0;
  for (const q of html.matchAll(/<div class="qitem">((?:(?!<div class="qitem">)[\s\S])*?)<div class="qbuild" data-answer="([^"]*)"/g)) {
    builds++;
    const hint = (q[1].match(/<span class="ru-hint">([\s\S]*?)<\/span>/) || [])[1];
    if (!hint || !hint.replace(/<[^>]+>/g, '').trim()) { bad(`сборка «${q[2]}»: нет .ru-hint со смыслом`); problems++; }
    const n = q[2].split(/\s+/).filter(Boolean).length;
    if (n < 2 || n > 14) skipped++;
  }
  if (!problems) ok(`${builds} сборок, у каждой смысл по-русски${skipped ? ` · ${skipped} не по длине` : ''}`);
}

/* ============ 8. версия (K2b) ============ */

// Плашка «Обновить» срабатывает, когда version.json на сервере не равен
// APP_VERSION запущенной страницы. Забытый штамп — и ученик либо не узнает о
// новой версии, либо будет видеть плашку вечно. Штамп ставит хук pre-commit
// (git config core.hooksPath tools/hooks) или руками: node tools/stamp-version.js
function checkVersion() {
  head('8. Версия');
  const sv = require('./stamp-version.js');
  const p = sv.problems(sv.read());
  if (p.length) { p.forEach(bad); console.log('       поправить: node tools/stamp-version.js'); }
  else ok('version.json, APP_VERSION и VERSION в sw.js сходятся');
}

/* ============ ============ */

/* ============ Иллюстрации: assets/img ↔ <img>, alt, размеры ============ */

function checkImages() {
  head('Иллюстрации: файлы, alt, размеры');
  const root = path.resolve(__dirname, '..');
  const dir = path.join(root, 'assets', 'img');
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.webp$/i.test(f)) : [];
  const used = new Set();
  let problems = 0, n = 0;
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    const attr = (a) => (tag.match(new RegExp('\\s' + a + '="([^"]*)"')) || [])[1];
    const refs = [attr('src'), ...(attr('srcset') || '').split(',').map((x) => x.trim().split(/\s+/)[0])]
      .filter((u) => u && u.startsWith('assets/img/') && !u.includes("'+")); // шаблон в JS (sceneImgHtml) проверяется по полям img ниже
    if (!refs.length) continue;
    n++;
    const what = 'img ' + refs[0];
    for (const u of refs) {
      used.add(u.replace('assets/img/', ''));
      if (!fs.existsSync(path.join(root, u))) { bad(what + ': нет файла ' + u); problems++; }
    }
    if (!attr('alt') || !attr('alt').trim()) { bad(what + ': нет alt'); problems++; }
    if (!/^\d+$/.test(attr('width') || '') || !/^\d+$/.test(attr('height') || '')) { bad(what + ': нет width/height'); problems++; }
    if (attr('loading') !== 'lazy' || attr('decoding') !== 'async') { bad(what + ': нужны loading="lazy" decoding="async"'); problems++; }
  }
  // Поля img в SCENES (картинки рисуются из JS): файл, оба размера, imgAlt.
  for (const m of html.matchAll(/^\s+img:\s*"([a-z0-9-]+)",\s*imgAlt:\s*"([^"]*)"/gm)) {
    n++;
    const what = 'поле img ' + m[1];
    for (const u of [m[1] + '.webp', m[1] + '-640.webp']) {
      used.add(u);
      if (!fs.existsSync(path.join(dir, u))) { bad(what + ': нет файла assets/img/' + u); problems++; }
    }
    if (!m[2].trim()) { bad(what + ': пустой imgAlt'); problems++; }
  }
  const imgFields = (html.match(/^\s+img:\s*"[a-z0-9-]+",/gm) || []).length;
  const imgFull = (html.match(/^\s+img:\s*"[a-z0-9-]+",\s*imgAlt:\s*"/gm) || []).length;
  if (imgFields !== imgFull) { bad('у ' + (imgFields - imgFull) + ' полей img нет imgAlt'); problems++; }
  for (const f of files) {
    if (!used.has(f)) { bad('файл assets/img/' + f + ' нигде не используется'); problems++; }
  }
  if (!problems) ok(n + ' картинок, ' + files.length + ' файлов — все на месте, alt и размеры заданы');
}

console.log('Проверка index.html');
checkBalance();
checkStructure();
checkVocabCoverage();
checkQuizData();
checkCheats();
checkDialogues();
checkPhrases();
checkVersion();
checkImages();

console.log('');
if (failed) {
  console.log(`ИТОГ: ${failed} проблем${failed === 1 ? 'а' : ''}.`);
  process.exit(1);
}
console.log('ИТОГ: всё чисто. Осталось проверить в браузере — см. tools/browser-checks.js:');
console.log('  · ширину таблиц (на теле темы доступно 343px при вьюпорте 375);');
console.log('  · что задания новых тем дают N / N верно.');
