// Service worker: Казахская грамматика
//
// Стратегия:
//  - Весь курс лежит внутри index.html (HTML+CSS+JS одним файлом), поэтому
//    документ отдаётся NETWORK-FIRST: у онлайн-пользователя всегда свежие
//    темы и задания, без ручного бампа версии кеша. Офлайн — откат на
//    последнюю успешно загруженную копию.
//  - Статика (шрифты, иконки, манифест) — CACHE-FIRST: мгновенный офлайн
//    и меньше сетевых запросов.
//
// CACHE_NAME НЕ надо бампать при изменении контента. Бампай только когда
// меняется сам список STATIC_ASSETS (добавил/переименовал шрифт или иконку)
// или содержимое одного из статических файлов (например manifest.json) —
// именно это заставляет сбросить старые статические файлы на activate.
const CACHE_NAME = 'kazakh-grammar-v2';

//  - VERSION — штамп релиза (tools/stamp-version.js, пишется хуком pre-commit).
//    Нужен затем, чтобы sw.js менялся байт-в-байт при каждом релизе: браузер
//    видит новый воркер и ставит его. Кэши он не трогает — их имя выше.
//    Руками не править.
const VERSION = '2026-12-06.11';

//  - Иллюстрации (assets/img/*.webp) — не в precache: cache-first при первом
//    просмотре, отдельный кэш, который activate не стирает. Заменил картинку
//    под тем же именем — бампни IMG_CACHE (или дай новое имя).
const IMG_CACHE = 'kazakh-grammar-img-v1';

const HTML_URLS = ['./', './index.html'];

const STATIC_ASSETS = [
  './manifest.json',
  './assets/fonts/golos-cyrillic-ext.woff2',
  './assets/fonts/golos-cyrillic.woff2',
  './assets/fonts/golos-latin.woff2',
  './assets/fonts/manrope-latin.woff2',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-192-maskable.png',
  './assets/icons/icon-512-maskable.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/favicon-32.png',
  './assets/icons/favicon-16.png'
];

const ASSETS_TO_CACHE = HTML_URLS.concat(STATIC_ASSETS);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  // skipWaiting здесь НЕТ: новый воркер не должен подхватывать открытую
  // страницу посреди занятия. Он ждёт, пока приложение (плашка «Обновить»
  // или «Проверить обновления» в «О приложении») пришлёт SKIP_WAITING.
  // Первая установка активируется сама — ждать там нечего.
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME && key !== IMG_CACHE).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function isHtmlRequest(request) {
  if (request.mode === 'navigate') return true;
  const path = new URL(request.url).pathname;
  return path.endsWith('/') || path.endsWith('/index.html');
}

function isImgRequest(request) {
  const url = new URL(request.url);
  return url.origin === self.location.origin && /\/assets\/img\/[^/]+\.webp$/.test(url.pathname);
}

async function imgResponse(request) {
  const cache = await caches.open(IMG_CACHE);
  const hit = await cache.match(request.url);
  if (hit) return hit;
  const res = await fetch(request.url);
  if (res.ok) await cache.put(request.url, res.clone());
  return res;
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const request = event.request;

  // version.json — это вопрос «что сейчас на сервере»: ответ из кэша его убил бы.
  if (new URL(request.url).pathname.endsWith('/version.json')) return;

  if (isImgRequest(request)) {
    event.respondWith(imgResponse(request));
    return;
  }

  if (isHtmlRequest(request)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && response.ok && request.url.startsWith(self.location.origin)) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);
    })
  );
});
