import { test, expect, loadSamples, stubNetwork } from './helpers';

// The other specs block the service worker (it would fetch past their stubs).
// Here it is the subject: after one visit the whole app has to work offline.
test.use({ serviceWorkers: 'allow' });
// One after the other: the update test changes what the server sends as sw.js.
test.describe.configure({ mode: 'serial' });

/** Resolves once the service worker controls the page, i.e. the shell is stored. */
async function shellReady(page: import('@playwright/test').Page) {
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) await new Promise(r => navigator.serviceWorker.addEventListener('controllerchange', r, { once: true }));
  });
}

test('after one visit every page opens offline, styled and with its scripts', async ({ page, context, errors }) => {
  await stubNetwork(page);
  await loadSamples(page);
  await shellReady(page);

  await context.setOffline(true);
  // Proof that the network is really gone, also for the service worker.
  expect(await page.evaluate(() => fetch('/api/features').then(r => r.status, () => 'offline'))).toBe('offline');

  // a page never visited before
  await page.goto('/gartenplan/');
  await expect(page.locator('html')).toHaveAttribute('data-mode', /.+/);                         // boot.js ran
  expect(await page.evaluate(() => getComputedStyle(document.body).fontFamily)).toContain('Archivo'); // stylesheet applied
  await expect(page.locator('a[data-nav="/gartenplan"]')).toHaveClass(/text-white/);              // Layout script ran

  // the plant page with a query string, the data stored before going offline,
  // and the 5 MB card template that was never used online
  await page.goto('/?view=cards');
  await expect(page.locator('#plant-list svg').first()).toBeAttached();

  for (const path of ['/kalender/', '/polykulturen/', '/settings/', '/hilfe/', '/teilen/']) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('data-mode', /.+/);
  }

});

test('the manifest offers PNG icons and the page an Apple touch icon', async ({ page, request, errors }) => {
  await stubNetwork(page);
  await page.goto('/');
  const manifest = await (await request.get('/manifest.json')).json();
  const pngs = manifest.icons.filter((i: { type: string }) => i.type === 'image/png');
  expect(pngs.map((i: { sizes: string }) => i.sizes)).toEqual(expect.arrayContaining(['192x192', '512x512']));
  for (const icon of pngs) expect((await request.get(icon.src)).status(), icon.src).toBe(200);
  const apple = await page.locator('link[rel="apple-touch-icon"]').getAttribute('href');
  expect((await request.get(apple!)).status()).toBe(200);
  expect(errors).toEqual([]);
});

test('a page load is always the current build; an open page of an older one offers "reload" (#854)', async ({ page, request, errors }) => {
  await stubNetwork(page);
  await page.goto('/');
  await shellReady(page);
  const before = await page.evaluate(() => caches.keys());
  await expect(page.locator('#update-banner')).toBeHidden();

  // The next deploy (scripts/serve-dist.mjs), its pages first: the worker of the old build is still in
  // charge, yet a page load comes from the network, so it is the new build at once.
  await request.get('/__test/next-build?on=pages');
  try {
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-next-build', '');
    expect(await page.evaluate(() => caches.keys())).not.toContain('pgd-nextbuild000');

    // Then its worker (another build name in sw.js): it takes over without waiting. An open page that
    // loaded a file this build no longer has offers the reload.
    await request.get('/__test/next-build?on=1');
    await page.evaluate(() => document.head.append(Object.assign(document.createElement('script'), { type: 'text/plain', src: '/_astro/frueherer-build.js' })));
    await page.evaluate(async () => {
      const switched = new Promise(r => navigator.serviceWorker.addEventListener('controllerchange', r, { once: true }));
      await (await navigator.serviceWorker.getRegistration())!.update();
      await switched;
    });
    await expect(page.locator('#update-banner')).toBeVisible();
    const after = await page.evaluate(() => caches.keys());
    expect(after).toContain('pgd-nextbuild000');
    expect(after.filter(k => /^pgd-[0-9a-f]{12}$/.test(k))).toEqual([]);   // the old shell is gone

    await Promise.all([page.waitForEvent('load'), page.click('#update-reload')]);
    await expect(page.locator('#update-banner')).toBeHidden();
    await expect(page.locator('html')).toHaveAttribute('data-next-build', '');
  } finally {
    await request.get('/__test/next-build?on=0');
  }
  expect(errors).toEqual([]);
});

test('a second tab learns that the data changed and offers a reload', async ({ page, context, errors }) => {
  await stubNetwork(page);
  await page.goto('/');
  const other = await context.newPage();
  await stubNetwork(other);
  await loadSamples(other);

  await expect(page.locator('#stale-banner')).toBeVisible();
  await expect(other.locator('#stale-banner')).toBeHidden();
  await Promise.all([page.waitForEvent('load'), page.click('#stale-reload')]);
  await expect(page.locator('#plant-list [data-id]').first()).toBeAttached();
  await expect(page.locator('#stale-banner')).toBeHidden();
  expect(errors).toEqual([]);
});
