// App shell: the whole build (pages, scripts, styles, fonts, data files) is
// stored when the service worker installs, so the app opens offline. Online a
// page always comes from the network (the current build, never an old copy);
// only hashed files (/_astro/), which never change under their name, are served
// from the store first.
// scripts/version-sw.mjs fills in both constants after `astro build`: a cache
// name derived from the build, the list of its files (without /x/) and the
// files over 1 MB. In `astro dev` the worker is not registered at all.
const CACHE_NAME = 'pgd-v1';
const PRECACHE = ['/'];
const LARGE = [];

// Same-origin files outside the shell — the LARGE ones (the 5 MB Baumscheibe
// template) and anything fetched later: kept across deploys, so a deploy does
// not make every device download them again, and refreshed from the network
// whenever it is reachable.
const RUNTIME_CACHE = 'pgd-runtime';

// Plant pictures (/geo/commons/, Wikimedia through our server): cache-first,
// kept across deploys, at most IMAGE_MAX of them (oldest stored go first).
const IMAGE_CACHE = 'pgd-images';
const IMAGE_MAX = 400;

/** Stores this build. Hashed files (/_astro/) never change under the same
 *  name, so they are taken over from the previous shell instead of downloaded
 *  again. Fails as a whole if one file is missing — a half shell is worse than the old one. */
async function storeShell() {
  const cache = await caches.open(CACHE_NAME);
  await Promise.all(PRECACHE.map(async (url) => {
    const kept = url.startsWith('/_astro/') ? await caches.match(url) : undefined;
    if (kept) return cache.put(url, kept);
    // cache: 'reload' — the file of this build, not what the HTTP cache still holds.
    const response = await fetch(new Request(url, { cache: 'reload' }));
    if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
    return cache.put(url, response);
  }));
}

/** Best effort: large files once, so they are there offline even if never used online. */
async function storeLarge() {
  const cache = await caches.open(RUNTIME_CACHE);
  await Promise.all(LARGE.map(async (url) => {
    try {
      if (await cache.match(url)) return;
      const response = await fetch(url);
      if (response.ok) await cache.put(url, response);
    } catch { /* fetched when first used */ }
  }));
}

self.addEventListener('install', (event) => {
  event.waitUntil(Promise.all([storeShell(), storeLarge()]));
  // Takes over at once, so the next page load is the new build. Open tabs keep
  // running the code they loaded and show "reload" (Layout.astro); the chunks
  // they may still load lazily stay on the server for 30 days (deploy.sh).
  self.skipWaiting();
});

// Pages of earlier builds still ask for it.
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('pgd-') && k !== CACHE_NAME && k !== RUNTIME_CACHE && k !== IMAGE_CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

/** The shell's copy of a request: exact URL, else without the query string
 *  (/?view=cards), else with a trailing slash (/gartenplan → /gartenplan/). */
async function fromShell(request) {
  const cache = await caches.open(CACHE_NAME);
  const url = new URL(request.url);
  return (await cache.match(request))
    || (await cache.match(url.pathname))
    || (url.pathname.endsWith('/') ? undefined : await cache.match(url.pathname + '/'));
}

/** How long a page waits for the network before the stored copy is taken instead. */
const NETWORK_WAIT_MS = 4000;

async function stored(request) {
  return (await fromShell(request)) || (await caches.match(request));
}

async function respond(request) {
  // Hashed build files never change under their name: the stored one is the right one.
  if (new URL(request.url).pathname.startsWith('/_astro/')) {
    const cached = await stored(request);
    if (cached) return cached;
  }
  // Everything else (pages, boot scripts, data files): network first, so a page
  // is always the current build; the stored copy only offline, on a server
  // error or when the network takes too long. Only successful same-origin
  // responses outside the shell are kept — an error page must never replace a
  // good copy, and a newer build's file must not mix into this shell.
  const network = fetch(request).then(async (response) => {
    if (response.ok && response.type === 'basic' && !(await fromShell(request))) {
      const clone = response.clone();
      caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, clone)).catch(() => {});
    }
    return response;
  });
  const first = await Promise.race([
    network.catch(() => null),
    new Promise((resolve) => setTimeout(resolve, NETWORK_WAIT_MS, null)),
  ]);
  if (first && first.status < 500) return first;
  const cached = await stored(request);
  if (cached) return cached;
  // Nothing stored: the network's answer after all, however late or bad.
  return first || network.catch(() => Response.error());
}

async function plantImage(request) {
  const cache = await caches.open(IMAGE_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  // Pictures only — an error page must not stick.
  if (response.ok && (response.headers.get('Content-Type') || '').startsWith('image/')) {
    await cache.put(request, response.clone());
    const keys = await cache.keys(); // in insertion order
    await Promise.all(keys.slice(0, Math.max(0, keys.length - IMAGE_MAX)).map((k) => cache.delete(k)));
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/geo/commons/')) return event.respondWith(plantImage(event.request));
  // Live data, and geodata that lib/geo-cache.ts keeps in its own cache.
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/geo/')) return;

  event.respondWith(respond(event.request));
});
