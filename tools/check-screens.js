#!/usr/bin/env node
/*
 * Браузерная проверка иллюстраций на экранах: размеры, загрузка, консоль, 404.
 * Нужен Playwright (см. design/illustrations/README.md, «Проверка в браузере»).
 *
 *     node tools/check-screens.js speak:meet district --widths 375,1280
 *     node tools/check-screens.js --manifest design/illustrations/embed-example.json
 *     node tools/check-screens.js --all
 *
 * Что считается «экраном»:
 *   district        экран темы/инструмента (id из data-open, т.е. #screen-district)
 *   speak:meet      сцена «Сөйлесу» с id "meet" (картинка в #sceneStage)
 * --manifest файл   экраны берутся из манифеста embed-images.js: для каждой
 *                   записи сцены — speak:<anchor>; для текста — тот экран, в
 *                   котором стоит <img src="assets/img/<id>.webp">
 * --all             все экраны, где есть .scene-img, и все сцены с картинкой
 *
 * Прочее:
 *   --widths 375,1280   ширины окна (по умолчанию 375 и 1280)
 *   --themes light,dark темы (по умолчанию обе)
 *   --shots <папка>     сохранять PNG экрана (без флага скриншотов нет)
 *   --root <папка>      откуда раздавать сайт (по умолчанию корень репозитория;
 *                       для проверки копии index.html)
 *
 * Выход: код 1, если есть картинка, которая не загрузилась, ответ ≥400,
 * ошибка консоли/страницы или экран не открылся.
 */
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');

const argv = process.argv.slice(2);
const opt = (n) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
const flag = (n) => argv.includes(n);
const valueFlags = ['--widths', '--themes', '--shots', '--root', '--manifest'];
const positional = argv.filter((a, i) => !a.startsWith('--') && !valueFlags.includes(argv[i - 1]));

const ROOT = path.resolve(opt('--root') || path.join(__dirname, '..'));
const WIDTHS = (opt('--widths') || '375,1280').split(',').map(Number);
const THEMES = (opt('--themes') || 'light,dark').split(',');
const SHOTS = opt('--shots') ? path.resolve(opt('--shots')) : null;

/* ---------- где взять Playwright ---------- */
function loadPlaywright() {
  const tries = ['playwright', 'playwright-core'];
  const roots = [];
  const npx = path.join(process.env.LOCALAPPDATA || '', 'npm-cache', '_npx');
  if (npx && fs.existsSync(npx)) for (const d of fs.readdirSync(npx)) roots.push(path.join(npx, d, 'node_modules'));
  if (process.env.APPDATA) roots.push(path.join(process.env.APPDATA, 'npm', 'node_modules'));
  const npxHome = path.join(os.homedir(), '.npm', '_npx');
  if (fs.existsSync(npxHome)) for (const d of fs.readdirSync(npxHome)) roots.push(path.join(npxHome, d, 'node_modules'));
  for (const name of tries) {
    try { return require(name); } catch (e) { /* дальше */ }
    for (const r of roots) { try { return require(path.join(r, name)); } catch (e) { /* дальше */ } }
  }
  return null;
}
const pw = loadPlaywright();
if (!pw) {
  console.error('ОШИБКА: Playwright не найден. Поставь: npm i -g playwright && npx playwright install chromium');
  process.exit(2);
}

/* ---------- локальный http-сервер (file:// не годится: service worker, fetch) ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf' };
function serve() {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((ok) => srv.listen(0, '127.0.0.1', () => ok(srv)));
}

/* ---------- действия в странице ---------- */
// Открыть экран; вернуть селектор корня, в котором искать картинки.
async function openScreen(page, spec) {
  if (spec.includes(':')) {
    const [, sid] = spec.split(':');
    const ok = await page.evaluate((id) => {
      const open = document.querySelector('[data-open="speak"]'); // раздел «Сөйлесу»
      if (open) open.click();
      const pane = document.getElementById('sceneStage') && document.getElementById('sceneStage').closest('.pane');
      const key = pane && Array.from(pane.classList).map((c) => c.replace(/^pane-/, '')).find((c) => c !== 'pane' && c !== 'active');
      const tab = key && document.querySelector('#screen-speak .subnav-btn[data-pane="' + key + '"]');
      if (tab) tab.click();
      const b = document.querySelector('[data-scene="' + id + '"]');
      if (!b) return false;
      b.click();
      return true;
    }, sid);
    if (!ok) return null;
    await page.waitForSelector('#sceneStage .scene-title', { timeout: 3000 }).catch(() => {});
    return '#sceneStage';
  }
  const ok = await page.evaluate((id) => {
    const b = document.querySelector('[data-open="' + id + '"]');
    if (!b) return false;
    b.click();
    return true;
  }, spec);
  if (!ok) return null;
  await page.waitForSelector('#screen-' + spec, { state: 'visible', timeout: 3000 }).catch(() => {});
  return '#screen-' + spec;
}

// lazy-картинки грузятся только после прокрутки: делаем их eager и ждём.
// Картинки текстов лежат во вкладках темы (Ереже / Мәтін / …) — обходим все.
async function measure(page, root) {
  return page.evaluate(async (sel) => {
    const rootEl = document.querySelector(sel);
    if (!rootEl) return [];
    const result = [];
    const seen = new Set();
    const collect = async (paneKey) => {
      const imgs = Array.from(rootEl.querySelectorAll('img')).filter((i) => i.closest('.scene-img, .dist-map') || (i.getAttribute('src') || '').indexOf('assets/img/') === 0);
      imgs.forEach((i) => { i.loading = 'eager'; });
      await Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); setTimeout(r, 4000); }))));
      for (const i of imgs) {
        const visible = !!(i.getClientRects().length && i.getBoundingClientRect().width > 0);
        const key = i.getAttribute('src');
        if (seen.has(key) || (!visible && paneKey !== null)) continue;   // скрыта в чужой вкладке — увидим в своей
        seen.add(key);
        result.push({
          name: (i.currentSrc || i.src).split('/').pop() + (paneKey ? ' [' + paneKey + ']' : ''),
          natural: i.naturalWidth,
          shown: Math.round(i.getBoundingClientRect().width),
          visible,
          loaded: i.complete && i.naturalWidth > 0,
          alt: !!(i.getAttribute('alt') || '').trim(),
        });
      }
    };
    const tabs = Array.from(rootEl.querySelectorAll('.subnav-btn'));
    if (!tabs.length) { await collect(null); return result; }
    for (const t of tabs) { t.click(); await new Promise((r) => setTimeout(r, 60)); await collect(t.dataset.pane); }
    return result;
  }, root);
}

/* ---------- какие экраны проверять ---------- */
async function discover(page) {
  return page.evaluate(() => {
    const out = [];
    document.querySelectorAll('.screen').forEach((s) => { if (s.querySelector('.scene-img') && s.id.startsWith('screen-')) out.push(s.id.slice(7)); });
    return out;
  });
}

(async () => {
  const srv = await serve();
  const base = 'http://127.0.0.1:' + srv.address().port + '/index.html';
  const browser = await pw.chromium.launch();
  let specs = positional.slice();

  // один «разведочный» заход: --all и --manifest
  if (flag('--all') || opt('--manifest')) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
    const page = await ctx.newPage();
    await page.goto(base, { waitUntil: 'load' });
    if (flag('--all')) {
      specs.push(...(await discover(page)));
      const scenes = await page.evaluate(() => Array.from(document.querySelectorAll('[data-scene]')).map((b) => b.dataset.scene));
      for (const sid of Array.from(new Set(scenes))) {
        await openScreen(page, 'speak:' + sid);
        if (await page.evaluate(() => !!document.querySelector('#sceneStage .scene-img'))) specs.push('speak:' + sid);
      }
    }
    if (opt('--manifest')) {
      const m = JSON.parse(fs.readFileSync(opt('--manifest'), 'utf8').replace(/^﻿/, ''));
      for (const e of (Array.isArray(m) ? m : m.images)) {
        if (e.kind === 'scene') specs.push('speak:' + e.anchor);
        else {
          const sid = await page.evaluate((id) => {
            const im = document.querySelector('img[src$="assets/img/' + id + '.webp"]');
            const s = im && im.closest('.screen');
            return s ? s.id.replace(/^screen-/, '') : null;
          }, e.id);
          if (sid) specs.push(sid); else { console.error('Не нашёл на экранах картинку ' + e.id + ' (встроена ли она?)'); process.exitCode = 1; }
        }
      }
    }
    await ctx.close();
    specs = Array.from(new Set(specs));
  }
  if (!specs.length) { console.error('Нет экранов. Пример: node tools/check-screens.js speak:meet district  (или --manifest файл, или --all)'); await browser.close(); srv.close(); process.exit(2); }

  const rows = [];
  let problems = 0;
  for (const w of WIDTHS) for (const theme of THEMES) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 700 ? 812 : 900 }, serviceWorkers: 'block', colorScheme: theme });
    await ctx.addInitScript((t) => { try { localStorage.setItem('kkThemeV1', t); } catch (e) { /* ignore */ } }, theme);
    for (const spec of specs) {
      const page = await ctx.newPage();
      const errs = [];
      page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 140)); });
      page.on('pageerror', (e) => errs.push('pageerror: ' + String(e.message).slice(0, 140)));
      page.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url().replace(/^https?:\/\/[^/]+/, '')); });
      page.on('requestfailed', (r) => errs.push('FAILED ' + r.url().replace(/^https?:\/\/[^/]+/, '')));
      await page.goto(base, { waitUntil: 'load' });
      const root = await openScreen(page, spec);
      let imgs = [];
      if (!root) errs.push('экран не открылся (нет кнопки ' + (spec.includes(':') ? 'data-scene="' + spec.split(':')[1] + '"' : 'data-open="' + spec + '"') + ')');
      else {
        imgs = await measure(page, root);
        if (!imgs.length) errs.push('на экране нет картинок');
        if (SHOTS) {
          fs.mkdirSync(SHOTS, { recursive: true });
          await page.screenshot({ path: path.join(SHOTS, spec.replace(/[:/]/g, '-') + '-' + w + '-' + theme + '.png'), fullPage: false });
        }
      }
      await page.waitForTimeout(150);
      rows.push({ spec, w, theme, imgs, errs });
      await page.close();
    }
    await ctx.close();
  }
  await browser.close();
  srv.close();

  /* ---------- таблица ---------- */
  const pad = (s, n) => String(s).padEnd(n);
  console.log(pad('экран', 22) + pad('ширина', 8) + pad('тема', 7) + 'картинки (файл: natural → показано, статус)');
  for (const r of rows) {
    const head = pad(r.spec, 22) + pad(r.w, 8) + pad(r.theme, 7);
    if (!r.imgs.length) console.log(head + '—');
    r.imgs.forEach((i, k) => {
      const bad = !i.loaded || !i.alt || !i.visible;
      if (bad) problems++;
      const st = !i.loaded ? 'НЕ ЗАГРУЗИЛАСЬ' : !i.alt ? 'нет alt' : !i.visible ? 'НЕ ПОКАЗАНА (0px)' : 'ok';
      console.log((k ? pad('', 37) : head) + `${i.name}: ${i.natural} → ${i.shown}px, ${st}`);
    });
    for (const e of Array.from(new Set(r.errs))) { problems++; console.log(pad('', 37) + '! ' + e); }
  }
  console.log(problems ? `\nПроблем: ${problems}` : `\nВсё в порядке: ${rows.length} прогонов.`);
  process.exit(problems ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
