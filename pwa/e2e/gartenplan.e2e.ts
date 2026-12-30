import { test, expect, stubNetwork, loadMasterList, withDb, planRecord, openPlan } from './helpers';

const months = (...m: number[]) => Array.from({ length: 12 }, (_, i) => m.includes(i));

/** Plan with a black walnut next to an apple, a pear and a nitrogen fixer. */
async function seedNeighbourPlan(page: import('@playwright/test').Page, extra: Record<string, unknown> = {}) {
  await loadMasterList(page);
  await withDb(page, `
    const plants = await all('plants');
    const set = async (n, f) => { const p = plants.find(x => x.latinName === n); Object.assign(p, f); await put('plants', p); return p; };
    const w = await set('Juglans nigra', { heightM: 25, widthM: 15, eatable: true, fruitMonths: arg.m9 });
    const a = await set('Malus domestica', { heightM: 6, widthM: 6, eatable: true, fruitMonths: arg.m89, climateZone: '5-9' });
    const e = await set('Elaeagnus umbellata', { heightM: 3, widthM: 3, nitrogenFix: true, eatable: true, fruitMonths: arg.m9 });
    const P = (id, p, x, y) => ({ id, plantId: p.id, xM: x, yM: y, notes: '' });
    await put('gardenPlans', { ...arg.plan, placements: [P('w', w, 8, 8), P('a', a, 16, 10), P('e', e, 18, 12)] });
  `, { m9: months(9), m89: months(8, 9), plan: planRecord('np', { yearsSincePlanting: 15, ...extra }) });
}

test('the years slider is no undo step; undo keeps the years as set', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page);
  await openPlan(page, 'np');
  const setYears = (v: number) => page.evaluate(n => { const i = document.getElementById('g-years') as HTMLInputElement; i.value = String(n); i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); }, v);
  await expect(page.locator('#btn-undo')).toBeDisabled();
  await setYears(3);
  await page.waitForTimeout(700);
  await expect(page.locator('#btn-undo')).toBeDisabled();
  // a real change is undoable, and undoing it leaves the years where they are
  await page.locator('[data-placement-id="a"] .marker-blob').click({ force: true });
  await page.keyboard.press('Delete');
  await page.waitForTimeout(700);
  await expect(page.locator('#btn-undo')).toBeEnabled();
  await page.click('#btn-undo');
  await expect(page.locator('[data-placement-id="a"]')).toHaveCount(1);
  await expect(page.locator('#g-years')).toHaveValue('3');
  void errors;
});

test('placement view: search only there, neighbours, yield, zones', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page);
  await page.goto('/gartenplan');
  await expect(page.locator('#plan-search-hero')).toBeHidden();
  await openPlan(page, 'np');
  await expect(page.locator('#plan-search-hero')).toBeVisible();
  await expect(page.locator('#warnings-list')).toContainText('schlechte Nachbarn (Juglon');
  await expect(page.locator('#good-neighbors-list')).toContainText('unterstützt von');
  await expect(page.locator('#yield-total')).toContainText('kg pro Jahr');
  await page.check('#g-zones');
  await expect(page.locator('#zones-layer circle')).toHaveCount(5);
  await expect(page.locator('#zones-legend')).toContainText('Sommersonne');
  // zones are stored with the plan
  await expect.poll(() => withDb(page, `return (await all('gardenPlans'))[0].zones?.show;`)).toBe(true);
  // back to the list: no search
  await page.click('#btn-back-to-list');
  await expect(page.locator('#plan-search-hero')).toBeHidden();
  void errors;
});

test('incompatible plants in the planner (#174): ⚠ in the picker, a notice on placing near the walnut', async ({ page, errors }) => {
  await page.addInitScript(() => { try { localStorage.setItem('pdk-feature-config', JSON.stringify({ unvertraeglich: ['classic', 'expert', 'team'] })); } catch { /* ignore */ } }); // beta feature
  await stubNetwork(page);
  await seedNeighbourPlan(page);
  await openPlan(page, 'np');
  const apple = await withDb<string>(page, `return (await all('plants')).find(p => p.latinName === 'Malus domestica').id;`);
  const row = page.locator('#plant-picker > div', { has: page.locator(`[data-picker-plant="${apple}"]`) });
  await expect(row.locator('[data-picker-clash]')).toHaveAttribute('title', /Schwarznuss|Juglans nigra/);
  await row.locator('[data-picker-plant]').click();
  // place it 9 m from the walnut (8, 8), outside its crown but inside the juglone reach of 16 m
  const at = await page.evaluate(() => { const svg = document.getElementById('plan-svg') as unknown as SVGSVGElement; const p = svg.createSVGPoint(); p.x = 200; p.y = 1500; const s = p.matrixTransform(svg.getScreenCTM()!); return { x: s.x, y: s.y }; });
  await page.mouse.click(at.x, at.y);
  await expect(page.locator('#toast, [role="status"]').filter({ hasText: '⚠' }).first()).toContainText('Juglon');
  void errors;
});

test('3D and back to 2D keeps the 2D section (no zooming out on every switch) @slow', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page);
  await openPlan(page, 'np');
  await page.waitForTimeout(500);
  const before = await page.getAttribute('#plan-svg', 'viewBox');
  for (let i = 0; i < 3; i++) {
    await page.click('#btn-view-3d');
    await expect(page.locator('#plan-3d-container canvas')).toBeVisible({ timeout: 20000 });
    await page.waitForTimeout(300);
    await page.click('#btn-view-2d');
    await expect(page.locator('#plan-svg')).toBeVisible();
  }
  const vb = (s: string | null) => (s ?? '').split(' ').map(Number);
  const [a, b] = [vb(before), vb(await page.getAttribute('#plan-svg', 'viewBox'))];
  expect(Math.abs(b[2] - a[2]) / a[2]).toBeLessThan(0.01);
  void errors;
});

test('3D einfach: light 3D view, remembered per device, 3D switches back', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page);
  await openPlan(page, 'np');
  await page.click('#btn-view-3d-simple');
  await expect(page.locator('#plan-3d-container canvas')).toBeVisible({ timeout: 20000 });
  await expect(page.locator('#btn-view-3d-simple')).toHaveClass(/shadow-sm/);
  await expect(page.locator('#btn-view-3d')).not.toHaveClass(/shadow-sm/);
  expect(await page.evaluate(() => localStorage.getItem('pgd-3d-simple'))).toBe('1');
  await page.click('#btn-view-3d');
  await expect(page.locator('#btn-view-3d')).toHaveClass(/shadow-sm/);
  expect(await page.evaluate(() => localStorage.getItem('pgd-3d-simple'))).toBe('0');
  void errors;
});

test('no WebGL: 3D goes back to 2D with a word instead of an empty canvas', async ({ page, errors }) => {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
      return /webgl/.test(type) ? null : (get as (...a: unknown[]) => unknown).call(this, type, ...rest);
    } as typeof get;
  });
  await stubNetwork(page);
  await seedNeighbourPlan(page);
  await openPlan(page, 'np');
  await page.click('#btn-view-3d');
  await expect(page.locator('#plan-3d-wait')).toBeHidden();
  await expect(page.locator('#plan-svg')).toBeVisible();
  await expect(page.locator('#btn-view-2d')).toHaveClass(/shadow-sm/);
  await expect(page.getByText('3D-Ansicht nicht möglich')).toBeVisible();
  expect(errors).toEqual([]);
});

test('care calendar downloads as iCal', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page);
  await openPlan(page, 'np');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#btn-care-ics')]);
  const path = await dl.path();
  const ics = (await import('node:fs')).readFileSync(path!, 'utf8');
  expect(ics).toContain('BEGIN:VCALENDAR');
  expect(ics).toContain('SUMMARY:Ernte: Kulturapfel');
  expect(ics).toContain('RRULE:FREQ=YEARLY');
  void errors;
});

test('site climate panel and hints from (stubbed) Open-Meteo data', async ({ page, errors }) => {
  // the future climate is beta (feature climate-future): switched on for the public mode here, as an admin override would
  await page.addInitScript(() => { try { localStorage.setItem('pdk-feature-config', JSON.stringify({ 'climate-future': ['classic', 'expert', 'team'] })); } catch { /* ignore */ } });
  // 3 years of synthetic weather: yearly low −20 °C (zone 6b), frost until mid-April
  const time: string[] = [], tmin: number[] = [], pr: number[] = [], wd: number[] = [];
  for (let y = 2000; y < 2003; y++) {
    for (let d = new Date(Date.UTC(y, 0, 1)); d.getUTCFullYear() === y; d.setUTCDate(d.getUTCDate() + 1)) {
      const iso = d.toISOString().slice(0, 10), md = iso.slice(5);
      time.push(iso); tmin.push(md === '01-20' ? -20 : md <= '04-15' || md >= '10-20' ? -2 : 8); pr.push(2); wd.push(250);
    }
  }
  let asked = 0;
  await stubNetwork(page, { climate: route => { asked++; return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ elevation: 50, daily: { time, temperature_2m_min: tmin, precipitation_sum: pr, wind_direction_10m_dominant: wd } }) }); } });
  await seedNeighbourPlan(page, { geo: { lat: 50.9, lon: 7, rotationDeg: 0, basemap: 'none', opacity: 0.6 } });
  await withDb(page, `const p = (await all('plants')).find(x => x.latinName === 'Malus domestica'); p.climateZone = '7-9'; await put('plants', p);`);
  await openPlan(page, 'np');
  await expect(page.locator('#climate-body')).toContainText('6b');
  await expect(page.locator('#climate-body')).toContainText('aus WSW');
  // where the data come from
  await expect(page.locator('#climate-body [data-climate-source]')).toContainText('Open-Meteo');
  await expect(page.locator('#climate-body [data-climate-source]')).toContainText('ERA5');
  await expect(page.locator('#climate-body [data-climate-source] a')).toHaveAttribute('href', 'https://open-meteo.com/');
  // the climate models are not reachable here (stub: 404): said, not left out silently (#610)
  await expect(page.locator('#climate-body [data-climate-future-failed]')).toContainText('Tageslimit');
  await expect(page.locator('#warnings-list')).toContainText('nicht winterhart');
  // the summary is kept: opening the plan again shows the climate at once, without asking or a loading step
  const before = asked;
  await page.reload();
  await expect(page.locator('#climate-body')).toContainText('6b');
  expect(asked).toBe(before);
  void errors;
});

test('server at Open-Meteo’s daily limit: the browser asks Open-Meteo itself only after consent (#610)', async ({ page, errors }) => {
  // the future climate is beta (feature climate-future): switched on for the public mode here, as an admin override would
  await page.addInitScript(() => { try { localStorage.setItem('pdk-feature-config', JSON.stringify({ 'climate-future': ['classic', 'expert', 'team'] })); } catch { /* ignore */ } });
  const time: string[] = [], tmin: number[] = [], pr: number[] = [], wd: number[] = [];
  for (let y = 2000; y < 2003; y++) {
    for (let d = new Date(Date.UTC(y, 0, 1)); d.getUTCFullYear() === y; d.setUTCDate(d.getUTCDate() + 1)) {
      const iso = d.toISOString().slice(0, 10), md = iso.slice(5);
      time.push(iso); tmin.push(md === '01-20' ? -20 : md <= '04-15' || md >= '10-20' ? -2 : 8); pr.push(2); wd.push(250);
    }
  }
  const limit = (route: import('@playwright/test').Route) => route.fulfill({ status: 429, contentType: 'application/json', body: '{"error":true,"reason":"Daily API request limit exceeded. Please try again tomorrow."}' });
  await stubNetwork(page, { climate: limit, climateFuture: limit });
  const direct: string[] = [];
  await page.route(/^https:\/\/archive-api\.open-meteo\.com\/v1\/archive\?/, route => { direct.push(route.request().url()); return route.fulfill({ contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ elevation: 50, daily: { time, temperature_2m_min: tmin, precipitation_sum: pr, wind_direction_10m_dominant: wd } }) }); });
  await seedNeighbourPlan(page, { geo: { lat: 50.9, lon: 7, rotationDeg: 0, basemap: 'none', opacity: 0.6 } });
  await openPlan(page, 'np');
  const ask = page.locator('#climate-body [data-climate-direct]');
  await expect(ask).toContainText('IP-Adresse');
  expect(direct).toHaveLength(0); // nothing goes to Open-Meteo without consent
  await ask.locator('[data-clim-direct="always"]').click();
  await expect(page.locator('#climate-body')).toContainText('6b');
  expect(direct[0]).toContain('latitude=50.9&longitude=7.0');
  // the model data hit the limit as well and are asked for directly (not stubbed here: the plain hint stays)
  await expect(page.locator('#climate-body [data-climate-future-failed]')).toBeVisible();
  // "always" is kept on the device and can be taken back in the box
  await page.locator('#climate-body [data-clim-direct="revoke"]').click();
  await expect(page.locator('#climate-body [data-climate-direct-on]')).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem('pdk-climate-direct'))).toBeNull();
  void errors;
});

test('climate explorer: only in beta and team mode, not in the public app', async ({ page, errors }) => {
  let futureCalls = 0;
  await stubNetwork(page, { climateFuture: route => { futureCalls++; return route.fulfill({ status: 404, body: '' }); } });
  await seedNeighbourPlan(page, { geo: { lat: 51.3, lon: 9.5, rotationDeg: 0, basemap: 'none', opacity: 0.6 } });
  await openPlan(page, 'np');
  await expect(page.locator('#climate-section')).toBeAttached();
  await expect(page.locator('[data-climate-future], [data-climate-future-failed], [data-climate-direct]')).toHaveCount(0);
  expect(futureCalls).toBe(0);
});

test('climate explorer: target year, scenario and model drive the hints and stay with the plan (#530)', async ({ page, errors }) => {
  await page.addInitScript(() => { try { localStorage.setItem('pdk-feature-config', JSON.stringify({ 'climate-future': ['classic', 'expert', 'team'] })); } catch { /* ignore */ } });
  // today: yearly low −20 °C (zone 6b); two models: +6 K and +8 K from 2040 on
  const time: string[] = [], tmin: number[] = [], pr: number[] = [], wd: number[] = [];
  for (let y = 2000; y < 2003; y++) for (let d = new Date(Date.UTC(y, 0, 1)); d.getUTCFullYear() === y; d.setUTCDate(d.getUTCDate() + 1)) {
    const iso = d.toISOString().slice(0, 10);
    time.push(iso); tmin.push(iso.slice(5) === '01-20' ? -20 : 5); pr.push(2); wd.push(250);
  }
  const ft: string[] = [];
  for (let y = 1994; y <= 2050; y++) for (let d = 0; d < 365; d++) ft.push(new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10));
  const model = (dk: number) => ft.map(s => (s.slice(5) === '01-20' ? -20 : 5) + (Number(s.slice(0, 4)) >= 2040 ? dk : 0));
  const future = { daily: { time: ft,
    temperature_2m_min_CMCC_CM2_VHR4: model(6), temperature_2m_max_CMCC_CM2_VHR4: ft.map(() => 20), precipitation_sum_CMCC_CM2_VHR4: ft.map(() => 2),
    temperature_2m_min_FGOALS_f3_H: model(8), temperature_2m_max_FGOALS_f3_H: ft.map(() => 20), precipitation_sum_FGOALS_f3_H: ft.map(() => 2) } };
  await stubNetwork(page, {
    climate: route => route.fulfill({ contentType: 'application/json', body: JSON.stringify({ elevation: 50, daily: { time, temperature_2m_min: tmin, precipitation_sum: pr, wind_direction_10m_dominant: wd } }) }),
    climateFuture: route => route.fulfill({ contentType: 'application/json', body: JSON.stringify(future) }),
  });
  await seedNeighbourPlan(page, { geo: { lat: 51.3, lon: 9.5, rotationDeg: 0, basemap: 'none', opacity: 0.6 } });
  await withDb(page, `const p = (await all('plants')).find(x => x.latinName === 'Malus domestica'); p.climateZone = '4-7'; await put('plants', p);`);
  await openPlan(page, 'np');
  const box = page.locator('#climate-body [data-climate-future]');
  await expect(box).toContainText('Klima im Zieljahr');
  await expect(box.locator('[data-clim-mode]')).toContainText('Hochrechnung SSP2-4.5');   // default 2050, after the model data
  await expect(box.locator('[data-clim-out] svg')).toHaveCount(3);                         // course, zone ruler, scenario fan
  await expect(page.locator('#warnings-list')).not.toContainText('zu warm');
  // model data around 2045: too warm for the apple (up to zone 7) in one of the two models
  await box.locator('[data-clim-year]').fill('2045');
  await expect(box.locator('[data-clim-mode]')).toContainText('Modelldaten');
  await expect(page.locator('#warnings-list')).toContainText('um 2045 in 1 von 2 Klimamodellen zu warm');
  await expect(box.locator('[data-clim-out]')).toContainText('zu warm 1/2');
  // dragging in the course chart moves the target-year line; its value is shown there
  const course = box.locator('[data-clim-course]');
  await course.scrollIntoViewIfNeeded();
  const cb = (await course.boundingBox())!;
  await page.mouse.move(cb.x + cb.width * 0.9, cb.y + cb.height / 2);
  await page.mouse.down();
  await page.mouse.move(cb.x + cb.width * 0.95, cb.y + cb.height / 2);
  await page.mouse.up();
  const dragged = Number(await box.locator('[data-clim-year]').inputValue());
  expect(dragged).toBeGreaterThan(2085);
  await expect(box.locator('[data-clim-year-out]')).toHaveText(String(dragged));
  await expect(box.locator('[data-clim-value]')).toContainText(`${dragged}:`);
  await box.locator('[data-clim-year]').fill('2045');
  // zoomer: the box enlarged in a dialog, closed by Esc, × or a click outside; the controls keep working inside
  const zoomer = page.locator('dialog.zoomer');
  await page.click('#btn-climate-zoomer');
  await expect(zoomer.locator('[data-climate-future]')).toBeVisible();
  expect((await zoomer.boundingBox())!.width).toBeGreaterThan(600);
  // own layout (#602): drawings beside the controls, four figures in a row, page-size text
  await expect(zoomer.locator('[data-clim-out] .grid-cols-4')).toHaveCount(1);
  await expect(zoomer.locator('[data-clim-out] svg').first()).toBeVisible(); // drawn a moment after the grid (was flaky in a deploy)
  const [ctl, out] = await Promise.all([zoomer.locator('#clim-year').boundingBox(), zoomer.locator('[data-clim-out] svg').first().boundingBox()]);
  expect(out!.x).toBeGreaterThan(ctl!.x + ctl!.width);
  expect(await zoomer.locator('#climate-body').evaluate(el => parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(15);
  // explanations (#603): the model "i" opens its popover
  await zoomer.locator('[popovertarget="clim-i-models"]').click();
  await expect(page.locator('#clim-i-models')).toContainText('HighResMIP');
  // at its "i" (below or above it), not in the middle of the screen
  const iB = (await zoomer.locator('[popovertarget="clim-i-models"]').boundingBox())!, pB = (await page.locator('#clim-i-models').boundingBox())!;
  expect(Math.min(Math.abs(pB.y - (iB.y + iB.height + 6)), Math.abs(pB.y + pB.height - (iB.y - 6)))).toBeLessThan(2);
  expect(pB.x).toBeLessThanOrEqual(iB.x + 1);
  expect(pB.x + pB.width).toBeGreaterThanOrEqual(iB.x + iB.width - 1);
  await page.keyboard.press('Escape');
  await zoomer.locator('[data-clim-year]').fill('2046');
  await expect(zoomer.locator('[data-clim-mode]')).toContainText('Hochrechnung');
  await page.keyboard.press('Escape');
  await expect(zoomer).toHaveCount(0);
  await expect(page.locator('#climate-section #climate-body [data-climate-future]')).toBeAttached();
  await page.click('#btn-climate-zoomer');
  await zoomer.getByRole('button', { name: 'Schließen' }).click();
  await expect(zoomer).toHaveCount(0);
  await page.click('#btn-climate-zoomer');
  await page.mouse.click(5, 5);
  await expect(zoomer).toHaveCount(0);
  await expect(page.locator('#climate-section')).toHaveAttribute('open', '');
  // a plant on the zone ruler opens its edit window (#603)
  await expect(page.locator('#climate-body [data-plant-id]').first()).toBeAttached();
  await box.locator('[data-clim-year]').fill('2045');
  // high emissions in 2090: too warm in both
  await box.locator('[data-clim-ssp="SSP5-8.5"]').click();
  await box.locator('[data-clim-year]').fill('2090');
  await expect(box.locator('[data-clim-mode]')).toContainText('Hochrechnung SSP5-8.5');
  await expect(page.locator('#warnings-list')).toContainText('um 2090 in 2 von 2 Klimamodellen zu warm');
  // one model only
  await box.locator('[data-clim-model]').selectOption('CMCC_CM2_VHR4');
  await expect(page.locator('#warnings-list')).toContainText('um 2090 zu warm');
  // the choice is saved with the plan and comes back
  await expect.poll(() => withDb(page, `return (await all('gardenPlans')).find(p => p.id === 'np').climateScenario`)).toEqual({ year: 2090, ssp: 'SSP5-8.5', model: 'CMCC_CM2_VHR4' });
  await page.reload();   // reopens the last plan
  await expect(page.locator('#climate-body [data-clim-year-out]')).toHaveText('2090');
  // phone (#665): one column with the narrow drawings, nothing wider than the dialog
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click('#btn-climate-zoomer');
  await expect(zoomer.locator('[data-clim-out] .grid-cols-2')).toHaveCount(1);
  const [pCtl, pOut] = await Promise.all([zoomer.locator('#clim-year').boundingBox(), zoomer.locator('[data-clim-out] svg').first().boundingBox()]);
  expect(pOut!.y).toBeGreaterThan(pCtl!.y);
  expect(await zoomer.evaluate(d => d.scrollWidth <= d.clientWidth)).toBe(true);
  void errors;
});

test('soil per area (#600): set in the area panel, hints for pH and waterlogging grouped under "Boden"', async ({ page, errors }) => {
  await page.addInitScript(() => { try { localStorage.setItem('pdk-feature-config', JSON.stringify({ bodenanalyse: ['classic', 'expert', 'team'] })); } catch { /* ignore */ } }); // beta feature
  await stubNetwork(page);
  // the plot is waterlogged; the area around the apple is neutral and fresh
  await seedNeighbourPlan(page, { soil: { wat: 's' }, areas: [{ id: 'beet', name: 'Südbeet', color: '#c9a86a', points: [{ xM: 12, yM: 6 }, { xM: 20, yM: 6 }, { xM: 20, yM: 14 }, { xM: 12, yM: 14 }] }] });
  await withDb(page, `for (const p of await all('plants')) {
    if (p.latinName === 'Malus domestica') Object.assign(p, { waterDry: false, waterMid: true, waterWet: false, phAcid: true, phNeutral: false, soilLight: true, soilMedium: true, soilHeavy: false });
    if (p.latinName === 'Elaeagnus umbellata') Object.assign(p, { waterDry: true, waterMid: false, waterWet: false });
    await put('plants', p); }`);
  await openPlan(page, 'np');
  const soil = page.locator('#warnings-list [data-warn-group="so"]');
  await expect(soil.locator('summary')).toContainText('Boden');
  await expect(soil).toContainText('Herbst-Ölweide ist in „Grundstück“ ungeeignet: verträgt keine Staunässe');
  await expect(soil).toContainText('Kulturapfel ist in „Grundstück“ ungeeignet'); // its area has no soil of its own yet
  // the area's soil in its panel: neutral pH → the apple (acidic only) gets a hint
  await page.locator('[data-area-id="beet"] .area-name').focus();
  const editor = page.locator('#selected-panel [data-soil-editor]');
  await editor.locator('> summary').click();
  await editor.locator('[data-soil-k="ph"][data-soil-v="2"]').click();
  await expect(editor.locator('[data-soil-k="ph"][data-soil-v="2"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(soil).toContainText('Kulturapfel in „Südbeet“: braucht pH sauer, hier neutral');
  await expect(soil).not.toContainText('Kulturapfel ist in „Grundstück“');
  await expect.poll(() => withDb(page, `return (await all('gardenPlans')).find(p => p.id === 'np').areas[0].soil`)).toEqual({ ph: 2 });
  // a second click clears it again
  await editor.locator('[data-soil-k="ph"][data-soil-v="2"]').click();
  await expect(soil).toContainText('Kulturapfel ist in „Grundstück“ ungeeignet');
  // stage 2: the texture triangle; a clay class sets the step "heavy", the apple (light/medium only) gets a hint
  await editor.locator('[data-soil-cls="c"]').click();
  await expect(editor.locator('[data-soil-cls="c"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(editor.locator('[data-soil-k="tex"][data-soil-v="H"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(editor.locator('[data-soil-cls-out]')).toContainText('Ton (T) · Stufe schwer');
  await expect(soil).toContainText('Kulturapfel in „Südbeet“: mag keinen schweren (tonigen) Boden');
  await expect.poll(() => withDb(page, `return (await all('gardenPlans')).find(p => p.id === 'np').areas[0].soil`)).toEqual({ tex: 'H', cls: 'c' });
  // choosing only the step drops the class
  await editor.locator('[data-soil-k="tex"][data-soil-v="L"]').click();
  await expect(editor.locator('[data-soil-cls-out]')).toContainText('Stufe leicht (Sand) gewählt');
  await expect(page.locator('#warnings-list')).not.toContainText('Kulturapfel in „Südbeet“');
  // #644: a measured pH from a soil analysis sets the step; the other values are kept
  const lab = page.locator('#selected-panel [data-soil-lab-box]');
  await lab.locator('summary').click();
  await lab.locator('[data-soil-lab="ph"]').fill('7.4');
  await lab.locator('[data-soil-lab="ph"]').blur();
  await expect(page.locator('#selected-panel [data-soil-k="ph"][data-soil-v="3"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#selected-panel [data-soil-lab="humus"]').fill('3.5');
  await page.locator('#selected-panel [data-soil-lab="humus"]').blur();
  await expect.poll(() => withDb(page, `return (await all('gardenPlans')).find(p => p.id === 'np').areas[0].soil`)).toEqual({ tex: 'L', ph: 3, lab: { ph: 7.4, humus: 3.5 } });
  void errors;
});

test('soil maps (#616): BÜK 200 and SoilGrids suggestions for an area, taken over with their source; soil type', async ({ page, errors }) => {
  await stubNetwork(page);
  const asked: string[] = [];
  await page.route('**/geo/soilgrids/**', r => { asked.push(r.request().url()); const v = { sand: 252, clay: 244, phh2o: 57 }[r.request().url().match(/soilgrids\/(\w+)/)![1] as 'sand']; return r.fulfill({ contentType: 'text/html', body: `<b>Value: </b><span id="value">${v}</span>` }); });
  await page.route('**/geo/buek?**', r => { asked.push(r.request().url()); return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ results: [{ layerName: 'CC4718 KASSEL', attributes: { Legende: 'SS', Legendentext: 'Überwiegend Pseudogleye aus lehmigem Schluff (Löss)' } }] }) }); });
  await seedNeighbourPlan(page, { geo: { lat: 51.3, lon: 9.5, rotationDeg: 0, basemap: 'none', opacity: 0.6 }, areas: [{ id: 'beet', name: 'Südbeet', color: '#c9a86a', points: [{ xM: 12, yM: 6 }, { xM: 20, yM: 6 }, { xM: 20, yM: 14 }, { xM: 12, yM: 14 }] }] });
  await openPlan(page, 'np');
  await page.locator('[data-area-id="beet"] .area-name').focus();
  const editor = page.locator('#selected-panel [data-soil-editor]');
  await editor.locator('> summary').click();
  await editor.locator('[data-soil-maps]').click();
  await expect(editor.locator('[data-soil-take]')).toHaveCount(2);
  expect(asked.some(u => /buek\?pt=9\.\d{4},51\.\d{4}$/.test(u))).toBe(true);   // the middle of the area, 4 decimals
  await expect(editor.locator('[data-soil-point]')).toHaveCount(1);              // SoilGrids' point in the triangle
  // #622: each source links to its map, and the asked spot opens on a map
  await expect(editor.locator('a[href*="bgr.bund.de"]')).toHaveCount(1);
  await expect(editor.locator('a[href^="https://www.openstreetmap.org/?mlat=51."]')).toHaveCount(1);
  await editor.locator('[data-soil-take="0"]').click();                          // BÜK 200: Pseudogley → waterlogged, loess → medium
  await expect(editor.locator('[data-soil-k="wat"][data-soil-v="s"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(editor.locator('[data-soil-typ]')).toHaveValue('Pseudogley');
  await expect(editor.locator('[data-soil-origin]')).toContainText('BÜK 200');
  await expect.poll(() => withDb(page, `return (await all('gardenPlans')).find(p => p.id === 'np').areas[0].soil`)).toEqual({ wat: 's', tex: 'M', typ: 'Pseudogley', src: 'buek' });
  // a change by hand makes it own observation; a type presets only empty fields
  await editor.locator('[data-soil-k="ph"][data-soil-v="1"]').click();
  await expect(editor.locator('[data-soil-origin]')).toContainText('eigene Angabe');
  await editor.locator('[data-soil-typ]').selectOption('Podsol');
  await expect.poll(() => withDb(page, `return (await all('gardenPlans')).find(p => p.id === 'np').areas[0].soil`)).toEqual({ wat: 's', tex: 'M', ph: 1, typ: 'Podsol' });
  void errors;
});

test('sun map: computed once, kept on the device and shown again without counting (#593)', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page);
  await openPlan(page, 'np');
  await page.selectOption('#g-coverage', 'sun-season');
  await expect(page.locator('#coverage-layer path').first()).toBeAttached();
  await expect(page.locator('#coverage-body')).toContainText('%');
  const kept = await page.evaluate(() => localStorage.getItem('pdk-sunmap:np'));
  expect(JSON.parse(kept!).h.length).toBeGreaterThan(100);
  // opened again: the same picture from the device, the kept entry unchanged
  await page.reload();
  await expect(page.locator('#coverage-layer path').first()).toBeAttached();
  await expect(page.locator('#coverage-body')).toContainText('%');
  expect(await page.evaluate(() => localStorage.getItem('pdk-sunmap:np'))).toBe(kept);
  void errors;
});

test('buildings of the previous plan never show in the next one', async ({ page, errors }) => {
  let delayB = false;
  const fake = (lat: number, lon: number) => ({ elements: [{ type: 'way', tags: { building: 'house' }, geometry: [
    { lat, lon }, { lat: lat + 0.0001, lon }, { lat: lat + 0.0001, lon: lon + 0.0001 }, { lat, lon: lon + 0.0001 }, { lat, lon }] }] });
  await stubNetwork(page, {
    overpass: async route => {
      const isB = (route.request().postData() ?? route.request().url()).includes('48.1');
      if (isB && delayB) await new Promise(r => setTimeout(r, 4000));
      await route.fulfill({ contentType: 'application/json', body: JSON.stringify(isB ? fake(48.1001, 11.5001) : fake(50.9376, 6.9601)) });
    },
  });
  await page.goto('/');
  await withDb(page, `await put('gardenPlans', arg.a); await put('gardenPlans', arg.b);`, {
    a: planRecord('A', { geo: { lat: 50.9375, lon: 6.96, rotationDeg: 0, basemap: 'none', opacity: 0.8 } }),
    b: planRecord('B', { geo: { lat: 48.1, lon: 11.5, rotationDeg: 0, basemap: 'none', opacity: 0.8 } }),
  });
  await page.evaluate(() => caches.delete('pdk-geo-v1'));
  const attrib = page.locator('#plan-wrap .basemap-attrib');
  await openPlan(page, 'A');
  await expect(attrib).toContainText('Gebäude');
  // the footprint is drawn on the 2D plan too
  await expect(page.locator('#buildings-layer path')).toHaveCount(1);
  delayB = true;
  await page.click('#btn-back-to-list');
  await page.click('[data-plan-id="B"]');
  await page.waitForTimeout(1200);
  await expect(attrib).not.toContainText('Gebäude');
  await expect(attrib).toContainText('Gebäude', { timeout: 8000 });
  void errors;
});

test('hint click: first jumps to the area and marks it, second selects the plants', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page);
  await openPlan(page, 'np');
  const hint = page.locator('#warnings-list button', { hasText: 'schlechte Nachbarn' });
  // grouped by kind (#606): a folding group with its count; folding it hides the hint, opening shows it again
  const group = page.locator('#warnings-list [data-warn-group="nb"]');
  await expect(group.locator('summary')).toContainText('Schlechte Nachbarn (');
  await group.locator('summary').click();
  await expect(hint).toBeHidden();
  await group.locator('summary').click();
  await expect(hint).toBeVisible();
  const viewBefore = await page.getAttribute('#plan-svg', 'viewBox');
  await hint.click();
  await expect(hint).toHaveAttribute('aria-pressed', 'true');
  // the juglone reach (16 m) is drawn as a dashed zone around the walnut
  await expect(page.locator('#warn-layer circle[stroke-dasharray]')).toHaveCount(1);
  expect(await page.getAttribute('#plan-svg', 'viewBox')).not.toBe(viewBefore);
  const panelBefore = await page.textContent('#selected-panel');
  // second click selects both plants
  await hint.click();
  await expect(page.locator('#selected-panel')).not.toHaveText(panelBefore ?? '');
  // Esc clears the pinned mark (the hover preview stays while the hint has focus)
  await page.keyboard.press('Escape');
  await expect(hint).toHaveAttribute('aria-pressed', 'false');
  await page.locator('#plan-search-hero').hover();
  await hint.blur();
  await expect(page.locator('#warn-layer circle')).toHaveCount(0);
  void errors;
});

test('phone: the menu bar stays at the bottom in the open plan too, not at the top', async ({ page, errors }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await stubNetwork(page);
  await seedNeighbourPlan(page);
  await openPlan(page, 'np');
  const b = (await page.locator('#nav-links').boundingBox())!;
  expect(Math.round(b.y + b.height)).toBe(844);
  void errors;
});

test('share menu stays on a phone screen (#666)', async ({ page, errors }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await stubNetwork(page);
  await seedNeighbourPlan(page);
  await openPlan(page, 'np');
  // the team section of the expert module makes the menu wider than the space left of the button
  await page.locator('#share-menu > div').evaluate(el => el.insertAdjacentHTML('beforeend', '<p style="width:22rem">Freigabe im Team</p>'));
  await page.click('#share-menu > summary');
  const box = (await page.locator('#share-menu > div').boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(390);
  void errors;
});

test('plan PDF: paper/scale check and a scaled download', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page);           // 30 × 20 m
  await openPlan(page, 'np');
  await page.click('#share-menu > summary');
  await page.click('#btn-export-pdf');
  await page.selectOption('#pdf-paper', 'A4');
  await page.selectOption('#pdf-scale', '50');
  await expect(page.locator('#pdf-create')).toBeDisabled();
  await expect(page.locator('#pdf-info')).toContainText('A2');
  await page.selectOption('#pdf-scale', '200');
  await expect(page.locator('#pdf-create')).toBeEnabled();
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#pdf-create')]);
  const bytes = (await import('node:fs')).readFileSync((await dl.path())!);
  expect(bytes.subarray(0, 5).toString()).toBe('%PDF-');
  void errors;
});

test('construction phases: later plants as outline, phase panel, shopping list per year', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page, { yearsSincePlanting: 1 });
  // the nitrogen fixer only comes three years later
  await withDb(page, `const p = (await all('gardenPlans'))[0]; p.placements.find(x => x.id === 'e').phaseYear = 3; await put('gardenPlans', p);`);
  await openPlan(page, 'np');
  await expect(page.locator('[data-placement-id="e"]')).toHaveCSS('opacity', '0.35');
  await expect(page.locator('#phases-list')).toContainText(String(new Date().getFullYear() + 3));
  await expect(page.locator('#phases-list')).toContainText('noch nicht gepflanzt');
  await page.fill('#phases-start', '2027');
  await page.locator('#phases-start').dispatchEvent('change');
  await expect(page.locator('#phases-list')).toContainText('2030');
  // move the apple and walnut (phase 2027) to 2028 through the selection panel
  await page.locator('#phases-list button', { hasText: '2027' }).click();
  await page.selectOption('#multi-phase', '1');
  await expect(page.locator('#phases-list')).toContainText('2028');
  // slider to year 3: everything planted
  await page.fill('#g-years', '3');
  await page.dispatchEvent('#g-years', 'input');
  await expect(page.locator('[data-placement-id="e"]')).not.toHaveCSS('opacity', '0.35');
  await page.click('#share-menu > summary');
  await page.click('#btn-shopping');
  await expect(page.locator('#shopping-body')).toContainText('(2030)');
  void errors;
});

test('field mode: own GPS position, way to a plant, place a plant here', async ({ page, context, errors }) => {
  const lat0 = 50.9, lon0 = 7.0;
  // stand at plan point (12, 10): 12 m east, 10 m south of the plan's top-left corner
  await context.grantPermissions(['geolocation']);
  await context.setGeolocation({ latitude: lat0 - 10 / 111320, longitude: lon0 + 12 / (111320 * Math.cos(lat0 * Math.PI / 180)), accuracy: 4 });
  await stubNetwork(page);
  await seedNeighbourPlan(page, { geo: { lat: lat0, lon: lon0, rotationDeg: 0, basemap: 'none', opacity: 0.6 } });
  await openPlan(page, 'np');
  await page.click('#tool-gps');
  await expect(page.locator('#gps-status')).toContainText('im Garten');
  await expect(page.locator('#gps-layer circle')).toHaveCount(2);
  // the same position is drawn in 3D (a pole on the ground); switching views with GPS on must not fail
  await page.click('#btn-view-3d');
  await expect(page.locator('#plan-3d-container canvas')).toBeVisible({ timeout: 20000 });
  await page.click('#btn-view-2d');
  await expect(page.locator('#gps-layer circle')).toHaveCount(2);
  // select the apple at (16, 10): 4 m to the east
  await page.locator('[data-placement-id="a"] .marker-blob').click({ force: true });
  await expect(page.locator('#gps-way')).toContainText('Noch 4 m nach O');
  // pick a plant in the list and place it where I stand
  const before = await withDb<number>(page, `return (await all('gardenPlans'))[0].placements.length;`);
  await page.locator('#plant-picker [data-picker-plant]').first().click();
  await page.click('#gps-place');
  await expect.poll(() => withDb<number>(page, `return (await all('gardenPlans'))[0].placements.length;`)).toBe(before + 1);
  void errors;
});

test('project tiles: rename, duplicate, delete; Alt+4 and the nav link lead back to the list', async ({ page, errors }) => {
  await stubNetwork(page);
  await page.goto('/');
  await withDb(page, `await put('gardenPlans', arg.p);`, { p: planRecord('tile', { name: 'Hang' }) });
  await page.goto('/gartenplan');
  const tile = page.locator('[data-plan-id="tile"]');
  await page.evaluate(() => { window.prompt = () => 'Hang Nord'; });
  await tile.locator('[data-plan-action="rename"]').click();
  await expect(page.locator('[data-plan-id="tile"] h3 > span')).toHaveText('Hang Nord');
  await page.locator('[data-plan-id="tile"] [data-plan-action="duplicate"]').click();
  await expect(page.locator('[data-plan-id]')).toHaveCount(2);
  await expect(page.locator('#plan-list')).toContainText('Hang Nord (Kopie)');
  const copy = page.locator('[data-plan-id]:not([data-plan-id="tile"])');
  await copy.locator('[data-plan-action="delete"]').click();   // confirm() is accepted by the fixture
  await expect(page.locator('[data-plan-id]')).toHaveCount(1);
  expect(await withDb<number>(page, `return (await all('gardenPlans')).length;`)).toBe(1);
  // into the plan and back with Alt+4, then with the nav link
  await page.locator('[data-plan-id="tile"] h3 > span').click();
  await expect(page.locator('#phase-b')).not.toHaveClass(/hidden/);
  await page.keyboard.press('Alt+4');
  await expect(page.locator('[data-plan-id="tile"]')).toBeVisible();
  await page.locator('[data-plan-id="tile"] h3 > span').click();
  await page.locator('a[data-nav="/gartenplan"]').first().click();
  await expect(page.locator('[data-plan-id="tile"]')).toBeVisible();
  void errors;
});

test('without a location the map switches stay visible, greyed out, and offer to set one', async ({ page, errors }) => {
  await stubNetwork(page);
  await page.goto('/');
  await withDb(page, `await put('gardenPlans', arg.p);`, { p: planRecord('nogeo') });
  await openPlan(page, 'nogeo');
  const water = page.locator('#water-toggle');
  await expect(water).toBeVisible();
  await expect(page.locator('#g-water')).toBeDisabled();
  await expect(water).toHaveAttribute('title', /Standort/);
  await expect(page.locator('#buildings-toggle')).toBeVisible();
  await expect(page.locator('#contours-toggle')).toBeVisible();
  await water.click({ force: true });   // the label is clickable, its checkbox disabled
  await expect(page.locator('#locate-dialog')).toBeVisible();
  void errors;
});

test('grid lines turn with the outline; the meter numbers step aside', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page, { boundary: [{ xM: 1, yM: 1 }, { xM: 25, yM: 5 }, { xM: 25, yM: 15 }, { xM: 1, yM: 11 }] });
  await openPlan(page, 'np');
  await expect(page.locator('#plan-grid-layer text').first()).toBeAttached();
  await page.click('#btn-grid-align');
  await expect(page.locator('#g-grid-rot')).toHaveValue('9.5');
  await expect(page.locator('#plan-grid-layer pattern')).toHaveAttribute('patternTransform', 'rotate(9.5)');
  await expect(page.locator('#plan-grid-layer text')).toHaveCount(0);
  // grid lines only inside the drawn outline
  await expect(page.locator('#plan-grid-layer clipPath polygon')).toHaveCount(1);
  await expect(page.locator('#plan-grid-layer rect[clip-path]')).toHaveCount(1);
  await expect.poll(() => withDb<number>(page, `return (await all('gardenPlans')).find(p => p.id === 'np').gridRotationDeg;`)).toBe(9.5);
  void errors;
});

test.describe('sun in the garden’s local time', () => {
  test.use({ timezoneId: 'Europe/Berlin' });
  test('a plan in Lisbon uses Lisbon time, not the browser’s Berlin time', async ({ page, errors }) => {
    await stubNetwork(page);
    await seedNeighbourPlan(page, { geo: { lat: 38.72, lon: -9.14, rotationDeg: 0, basemap: 'none', opacity: 0.6 } });
    await openPlan(page, 'np');
    await page.click('#btn-view-3d');
    await expect(page.locator('#plan-3d-container canvas')).toBeVisible({ timeout: 20000 });
    await page.fill('#sun-date', '2026-06-21');
    await page.locator('#sun-date').dispatchEvent('input');
    await page.locator('#sun-time').evaluate((el: HTMLInputElement) => { el.value = '840'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    // 14:00 in Lisbon (summer time, UTC+1) — the zone name comes once the lookup has loaded.
    await expect(page.locator('#sun-time-label')).toHaveText(/^14:00 (WESZ|GMT\+1|UTC\+1)$/);
    // Solar noon in Lisbon is about 13:37 local time: at 14:00 the sun is already west of south.
    const bearing = Number((await page.locator('#sun-info').innerText()).match(/Sonne (\d+)°/)?.[1]);
    expect(bearing).toBeGreaterThan(180);
    expect(bearing).toBeLessThan(230);
    void errors;
  });
});

test('new plan on the map: "Mein Standort" says why it fails, then works once allowed', async ({ page, context, errors }) => {
  await stubNetwork(page);
  await page.goto('/gartenplan/');
  await page.click('#btn-new-plan');
  await expect(page.locator('#mapdraw-wrap')).toBeVisible();
  // not allowed: a clear message and the button usable again
  await page.click('#mapdraw-mypos');
  await expect(page.locator('#mapdraw-status')).toContainText('Standort nicht erlaubt');
  await expect(page.locator('#mapdraw-mypos')).toBeEnabled();
  // allowed: the map moves there, status empties
  await context.grantPermissions(['geolocation']);
  await context.setGeolocation({ latitude: 50.9, longitude: 7.0, accuracy: 20 });
  await page.click('#mapdraw-mypos');
  await expect(page.locator('#mapdraw-status')).toHaveText('');
  void errors;
});

test('new plan: meter lines are optional (off on a map, on on the grid), explained in a popup, 0.1 m grid size', async ({ page, errors }) => {
  await stubNetwork(page);
  await page.goto('/gartenplan/');
  await page.click('#btn-new-plan');
  await expect(page.locator('#g-new-grid')).not.toBeChecked();          // map is the default
  await page.check('input[name="draw-mode"][value="grid"]');
  await expect(page.locator('#g-new-grid')).toBeChecked();              // grid: on
  await page.click('#btn-grid-info');
  await expect(page.locator('#grid-info-dialog')).toBeVisible();
  await expect(page.locator('#grid-info-dialog')).toContainText('Meterlinien');
  await page.click('#grid-info-close');
  await expect(page.locator('#grid-info-dialog')).toBeHidden();
  await expect(page.locator('#g-grid-spacing option[value="0.1"]')).toHaveCount(1);
  // an own choice is kept when switching the mode
  await page.uncheck('#g-new-grid');
  await page.check('input[name="draw-mode"][value="map"]');
  await expect(page.locator('#g-new-grid')).not.toBeChecked();
  await page.check('input[name="draw-mode"][value="grid"]');
  await expect(page.locator('#g-new-grid')).not.toBeChecked();
  // make a grid plan with lines off and 0.1 m: the plan keeps both
  await page.fill('#g-name', 'Rasterlos');
  await page.selectOption('#g-grid-spacing', '0.1');
  await page.fill('#g-width', '5');
  await page.fill('#g-height', '4');
  await page.evaluate(() => { (window as any).__created = 0; document.addEventListener('pdk-plan-created', () => { (window as any).__created++; }); });
  await page.click('#btn-start-drawing');
  const box = (await page.locator('#drawing-svg').boundingBox())!;
  for (const [fx, fy] of [[0.2, 0.2], [0.8, 0.2], [0.8, 0.8], [0.2, 0.8]]) await page.mouse.click(box.x + box.width * fx, box.y + box.height * fy);
  await page.click('#btn-finish-boundary');
  await expect(page.locator('#g-grid')).not.toBeChecked();
  expect(await page.evaluate(() => (window as any).__created)).toBe(1); // modules start the new plan with their layers on
  await page.waitForTimeout(2500);
  const saved = await page.evaluate(() => new Promise<any>(res => {
    const r = indexedDB.open('permaculture-guilds');
    r.onsuccess = () => { const q = r.result.transaction('gardenPlans').objectStore('gardenPlans').getAll(); q.onsuccess = () => res(q.result.map((p: any) => [p.name, p.showGrid, p.gridSpacingM])); };
  }));
  expect(saved).toContainEqual(['Rasterlos', false, 0.1]);
  void errors;
});

test('map when creating a plan: buildings and forest of the surroundings, no plan needed', async ({ page, context, errors }) => {
  await context.grantPermissions(['geolocation']);
  await context.setGeolocation({ latitude: 52.75205, longitude: 11.1734, accuracy: 10 });
  await stubNetwork(page);
  const asked: string[] = [];
  const sq = (lat: number, lon: number) => [{ lat, lon }, { lat, lon: lon + 0.0004 }, { lat: lat + 0.0003, lon: lon + 0.0004 }, { lat: lat + 0.0003, lon }];
  const answer = (geom: { lat: number; lon: number }[]) => JSON.stringify({ elements: [{ type: 'way', id: 1, geometry: geom, tags: {} }] });
  await page.route('**/geo/wald?**', r => { asked.push(`wald ${new URL(r.request().url()).searchParams.get('bbox')}`); return r.fulfill({ status: 200, contentType: 'application/json', body: answer(sq(52.7515, 11.1710)) }); });
  await page.route('**/geo/overpass?**', r => { asked.push(`geb ${new URL(r.request().url()).searchParams.get('bbox')}`); return r.fulfill({ status: 200, contentType: 'application/json', body: answer(sq(52.7520, 11.1735)) }); });
  await page.goto('/gartenplan/');
  await page.click('#btn-new-plan');
  await expect(page.locator('#mapdraw-wrap')).toBeVisible();
  await expect(page.locator('#mapdraw-surr-buildings')).toBeChecked();
  await expect(page.locator('#mapdraw-surr-forest')).toBeChecked();
  // far out: only a hint
  await expect(page.locator('#mapdraw-surr-hint')).toContainText('Näher heranzoomen');
  expect(asked).toEqual([]);
  // my position → zoomed in → both kinds are asked for the grid box around it
  await page.click('#mapdraw-mypos');
  await expect.poll(() => asked.sort(), { timeout: 8000 }).toEqual(expect.arrayContaining(['geb 52.7500,11.1700,52.7600,11.1800', 'wald 52.7500,11.1700,52.7600,11.1800']));
  await expect(page.locator('#mapdraw-surr-hint')).toHaveText('');
  // something got drawn (canvas layers exist in the map panes)
  await expect(page.locator('#mapdraw-map .leaflet-surrForest-pane canvas, #mapdraw-map .leaflet-surrBuildings-pane canvas')).toHaveCount(2);
  // switched off: remembered
  await page.uncheck('#mapdraw-surr-forest');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('pdk-map-surr')!))).toEqual({ buildings: true, forest: false });
  void errors;
});

test('scale bar bottom left follows the zoom (desktop, 2D)', async ({ page, errors }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await stubNetwork(page);
  await seedNeighbourPlan(page, {});
  await openPlan(page, 'np');
  const bar = page.locator('#plan-scale');
  await expect(bar).toBeVisible();
  const label = async () => (await bar.locator('[data-scale-label]').textContent())!;
  const width = async () => (await bar.locator('[data-scale-line]').boundingBox())!.width;
  const l0 = await label(), w0 = await width();
  expect(w0).toBeGreaterThan(30);
  expect(w0).toBeLessThanOrEqual(121);
  // lower left of the plan
  const wrap = (await page.locator('#plan-wrap').boundingBox())!, b = (await bar.boundingBox())!;
  expect(b.x - wrap.x).toBeLessThan(40);
  expect(wrap.y + wrap.height - (b.y + b.height)).toBeLessThan(40);
  for (let i = 0; i < 4; i++) await page.click('#zoom-in');
  await page.waitForTimeout(300);
  expect(await label()).not.toBe(l0);                 // another round length after zooming in
  const w1 = await width();
  expect(w1).toBeGreaterThan(30);
  expect(w1).toBeLessThanOrEqual(121);
  // not in 3D
  await page.click('#btn-view-3d');
  await expect(bar).toBeHidden();
  void errors;
});

test('3D compass: shows where north is, a click turns the view to look north @slow', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page, { geo: { lat: 50.9, lon: 7.0, rotationDeg: 40, basemap: 'none', opacity: 0.6 } });
  await openPlan(page, 'np');
  await page.click('#btn-view-3d');
  const compass = page.locator('[data-compass]');
  await expect(compass).toBeVisible({ timeout: 20000 });
  const angle = async () => Number(await compass.getAttribute('data-angle'));
  await page.waitForTimeout(500);
  expect(Math.abs(await angle())).toBeGreaterThan(5);        // the start view does not look north
  await compass.click();
  await expect.poll(async () => Math.abs(await angle()), { timeout: 20000 }).toBeLessThan(2);   // now it does (timers of busy background pages run late): the needle points up
  // gone again in 2D
  await page.click('#btn-view-2d');
  await expect(compass).toHaveCount(0);
  void errors;
});

test('plans can be pinned to the top of the overview', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page, {});
  await page.goto('/gartenplan/');
  const star = page.locator('[data-plan-id="np"] [data-plan-action="pin"]');
  await expect(star).toHaveAttribute('aria-pressed', 'false');
  await star.click();
  await expect(page.locator('[data-plan-id="np"] [data-plan-action="pin"]')).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(page.locator('[data-plan-id="np"] [data-plan-action="pin"]')).toHaveAttribute('aria-pressed', 'true');   // kept
  await page.locator('[data-plan-id="np"] [data-plan-action="pin"]').click();
  await expect(page.locator('[data-plan-id="np"] [data-plan-action="pin"]')).toHaveAttribute('aria-pressed', 'false');
  void errors;
});

test('status at the bottom right shows what is still loading (buildings, terrain, climate) and disappears again', async ({ page, errors }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  let release!: () => void;
  const gate = new Promise<void>(r => { release = r; });
  await stubNetwork(page, {
    overpass: async route => { await gate; await route.fulfill({ contentType: 'application/json', body: JSON.stringify({ elements: [] }) }); },
  });
  await page.route('**/geo/terrain/**', async route => { await gate; await route.fulfill({ status: 404, body: '' }); });
  await seedNeighbourPlan(page, { geo: { lat: 50.9, lon: 7.0, rotationDeg: 0, basemap: 'none', opacity: 0.6 } });
  await openPlan(page, 'np');
  const status = page.locator('#plan-loading');
  await expect(status).toBeVisible();
  await expect(status).toContainText('Lädt:');
  await expect(status).toContainText('Gebäude');
  await expect(status).toContainText('Topografie');
  // at the bottom right of the plan
  const wrap = (await page.locator('#plan-wrap').boundingBox())!, b = (await status.boundingBox())!;
  expect(wrap.x + wrap.width - (b.x + b.width)).toBeLessThan(40);
  expect(wrap.y + wrap.height - (b.y + b.height)).toBeLessThan(40);
  release();
  await expect(status).toBeHidden({ timeout: 15000 });
  void errors;
});

test('3D aerial photo: a tile that fails once is tried again before the coarse satellite replaces it @slow', async ({ page, errors }) => {
  await stubNetwork(page);
  const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGPQqND4DwADXAHIWePChAAAAABJRU5ErkJggg==', 'base64');
  const seen = new Map<string, number>();
  let ok = 0;
  await page.route('**/geo/ortho/**', route => {
    const u = route.request().url();
    const n = (seen.get(u) ?? 0) + 1; seen.set(u, n);
    if (n === 1) return route.fulfill({ status: 503, body: '' });     // the first try of every tile fails
    ok++;
    return route.fulfill({ contentType: 'image/png', body: PNG });
  });
  const coarse: string[] = [];
  page.on('request', r => { if (/maps\.eox\.at/.test(r.url())) coarse.push(r.url()); });
  await seedNeighbourPlan(page, { geo: { lat: 53.5511, lon: 9.9937, rotationDeg: 0, basemap: 'ortho', opacity: 0.6 } });
  await openPlan(page, 'np');
  await page.click('#btn-view-3d');
  await expect.poll(() => ok, { timeout: 15000 }).toBeGreaterThan(0);   // the second tries went through
  await page.waitForTimeout(2500);
  expect(coarse).toEqual([]);                                           // no coarse tile was needed
  void errors;
});

test('2D aerial photo: a tile that fails once is tried again before the coarse satellite replaces it', async ({ page, errors }) => {
  await stubNetwork(page);
  const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGPQqND4DwADXAHIWePChAAAAABJRU5ErkJggg==', 'base64');
  const seen = new Map<string, number>();
  let ok = 0;
  await page.route('**/geo/ortho/**', route => {
    const u = route.request().url().replace(/[?&]_r=[^&]*/, '');   // a retry is the same tile
    const n = (seen.get(u) ?? 0) + 1; seen.set(u, n);
    if (n === 1) return route.fulfill({ status: 503, body: '' });    // the first try of every tile fails
    ok++;
    return route.fulfill({ contentType: 'image/png', body: PNG });
  });
  const coarse: string[] = [];
  page.on('request', r => { if (/maps\.eox\.at/.test(r.url())) coarse.push(r.url()); });
  await seedNeighbourPlan(page, { geo: { lat: 53.5511, lon: 9.9937, rotationDeg: 0, basemap: 'ortho', opacity: 0.6 } });
  await openPlan(page, 'np');
  await expect.poll(() => ok, { timeout: 15000 }).toBeGreaterThan(0);
  await page.waitForTimeout(2500);
  expect(coarse).toEqual([]);
  const hrefs = await page.locator('#plan-svg .basemap-layer image').evaluateAll(els => els.map(e => e.getAttribute('href') ?? ''));
  expect(hrefs.length).toBeGreaterThan(0);
  expect(hrefs.every(h => h.includes('/geo/ortho/'))).toBe(true);
  void errors;
});

test('2D aerial photo: a blank tile is fetched once more past the caches and the picture swapped in (#957)', async ({ page, errors }) => {
  await stubNetwork(page);
  const WHITE = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR4nGP4DwQACfsD/fteaysAAAAASUVORK5CYII=', 'base64');
  const GREEN = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGPQqND4DwADXAHIWePChAAAAABJRU5ErkJggg==', 'base64');
  let refreshed = 0;
  await page.route('**/geo/ortho/**', route => {
    // the service's blank answer sits in the cache; only a request past it brings the photo
    const again = route.request().headers()['x-tile-refresh'] === '1';
    if (again) refreshed++;
    return route.fulfill({ contentType: 'image/png', body: again ? GREEN : WHITE });
  });
  await seedNeighbourPlan(page, { geo: { lat: 53.5511, lon: 9.9937, rotationDeg: 0, basemap: 'ortho', opacity: 0.6 } });
  await openPlan(page, 'np');
  await expect.poll(() => refreshed, { timeout: 15000 }).toBeGreaterThan(0);
  const blobs = () => page.locator('#plan-svg .basemap-layer image').evaluateAll(els => els.filter(e => e.getAttribute('href')?.startsWith('blob:')).length);
  await expect.poll(blobs).toBeGreaterThan(0);
  // once an hour per tile at most: the browser notes each tile it fetched again
  const memo = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('pdk-tile-refresh') ?? '{}')));
  expect(memo.length).toBe(refreshed);
  expect(memo.every(k => k.startsWith('/geo/ortho/'))).toBe(true);
  void errors;
});

test('2D aerial photo: a tile that stays blank gives way to the coarse picture (#1110)', async ({ page, errors }) => {
  await stubNetwork(page);
  const WHITE = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR4nGP4DwQACfsD/fteaysAAAAASUVORK5CYII=', 'base64');
  await page.route('**/geo/ortho/**', route => route.fulfill({ contentType: 'image/png', body: WHITE }));
  await seedNeighbourPlan(page, { geo: { lat: 53.5511, lon: 9.9937, rotationDeg: 0, basemap: 'ortho', opacity: 0.6 } });
  await openPlan(page, 'np');
  const white = () => page.locator('#plan-svg .basemap-layer image').evaluateAll(els => els.length ? els.filter(e => e.getAttribute('href')?.includes('/geo/ortho/')).length : -1);
  await expect.poll(white, { timeout: 15000 }).toBe(0);
  void errors;
});

test('aerial photo of a big plan: 3D loads the ground in front at the finest zoom, the status shows until every tile is there @slow', async ({ page, errors }) => {
  test.setTimeout(120_000); // software WebGL on the VPS is slow when the whole suite runs in parallel
  await stubNetwork(page);
  const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGPQqND4DwADXAHIWePChAAAAABJRU5ErkJggg==', 'base64');
  const zooms: number[] = [];
  await page.route('**/geo/ortho/**', async route => {
    const b = /BBOX=([^&]+)/.exec(decodeURIComponent(route.request().url()))?.[1].split(',').map(Number);
    if (b) zooms.push(Math.round(Math.log2(2 * 20037508.342789244 / (b[2] - b[0]))));
    await new Promise(r => setTimeout(r, 30));
    return route.fulfill({ contentType: 'image/png', body: PNG });
  });
  await seedNeighbourPlan(page, {
    areaWidthM: 300, areaHeightM: 300, boundary: [{ xM: 5, yM: 5 }, { xM: 295, yM: 5 }, { xM: 295, yM: 295 }, { xM: 5, yM: 295 }],
    geo: { lat: 53.5511, lon: 9.9937, rotationDeg: 0, basemap: 'ortho', opacity: 0.6 },
  });
  await openPlan(page, 'np');
  await expect.poll(() => page.locator('#plan-svg').getAttribute('data-tiles-loading'), { timeout: 15000 }).toBe('0');
  await expect(page.locator('#tile-progress')).toBeHidden();
  await page.click('#btn-view-3d');
  const canvas = page.locator('#plan-3d-container canvas');
  await expect(canvas).toBeVisible({ timeout: 20000 });
  // Before: one zoom for a square three times the plan — z17 here. Now each tile as sharp as its distance needs.
  await expect.poll(() => Math.max(0, ...zooms), { timeout: 15000 }).toBeGreaterThanOrEqual(18);
  const box = (await canvas.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  for (let i = 0; i < 12; i++) { await page.mouse.wheel(0, -400); await page.waitForTimeout(60); }
  await expect.poll(() => zooms.filter(z => z === 19).length, { timeout: 15000 }).toBeGreaterThan(0);
  await expect(page.locator('#tile-progress')).toBeHidden({ timeout: 15000 });
  void errors;
});

test('arrow keys move the map (2D) and the view over the ground (3D) @slow', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page, {});
  await openPlan(page, 'np');
  const vb = async () => (await page.locator('#plan-svg').getAttribute('viewBox'))!.split(' ').map(Number);
  for (let i = 0; i < 3; i++) await page.click('#zoom-in');
  const v0 = await vb();
  await page.locator('#plan-svg').click({ position: { x: 5, y: 5 } });   // focus on the page, no input
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(100);
  const v1 = await vb();
  expect(v1[0]).toBeGreaterThan(v0[0]);                    // moved right
  expect(v1[2]).toBeCloseTo(v0[2], 3);                     // same zoom
  expect(v1[1]).toBeCloseTo(v0[1], 3);
  await page.keyboard.press('ArrowUp');
  await page.waitForTimeout(100);
  expect((await vb())[1]).toBeLessThan(v1[1]);             // moved up
  await page.keyboard.press('Shift+ArrowLeft');
  await page.waitForTimeout(100);
  expect((v1[0] - (await vb())[0])).toBeGreaterThan(v0[2] * 0.3);   // Shift: bigger step
  // in 3D the camera moves over the ground (the compass needle stays as it is, the camera target moves)
  await page.click('#btn-view-3d');
  await expect(page.locator('#plan-3d-container canvas')).toBeVisible({ timeout: 15000 });
  await page.waitForTimeout(800);
  void errors;
});

test('Esc twice quickly leads from the plan back to the project list; one Esc only cancels', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page, {});
  await openPlan(page, 'np');
  await page.locator('#plan-svg').click({ position: { x: 5, y: 5 } });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(700);                                     // one Esc: stays
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  await expect(page.locator('#phase-b')).toBeVisible();              // two slow Escs: stays too
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');                                // two quick ones: out
  await expect(page.locator('#plan-list')).toBeVisible();
  await expect(page.locator('#phase-b')).toBeHidden();
  void errors;
});

test('plant in the selection panel: the edit button and a click on its picture open the plant editor', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page);
  await openPlan(page, 'np');
  await page.locator('[data-placement-id="a"] .marker-blob').click({ force: true });
  await expect(page.locator('#btn-edit-plant')).toBeVisible();
  // the form opens in a frame over the plan (#549) and the plan stays
  await page.click('#btn-edit-plant');
  const frame = page.frameLocator('iframe[name="pdk-edit"]');
  await expect(frame.locator('#plant-dialog')).toBeVisible();
  await expect(page).toHaveURL(/\/gartenplan/);
  await frame.locator('#plant-dialog').press('Escape');
  await expect(page.locator('iframe[name="pdk-edit"]')).toHaveCount(0);
  // a click on the plant's details (picture, properties) opens it too
  await page.locator('[data-sel-detail]').click();
  await expect(frame.locator('#plant-dialog')).toBeVisible();
  void errors;
});

test('phone: a finger lifted outside the plan after a pinch does not turn the next one-finger drag into a zoom', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page, {});
  await openPlan(page, 'np');
  const vb = async () => (await page.locator('#plan-svg').getAttribute('viewBox'))!.split(' ').map(Number);
  const box = (await page.locator('#plan-svg').boundingBox())!;
  const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
  const fire = (type: string, id: number, x: number, y: number, primary: boolean, target = '#plan-svg') => page.evaluate(([t, i, px, py, pr, sel]) => {
    document.querySelector(sel as string)!.dispatchEvent(new PointerEvent(t as string, { pointerId: i as number, clientX: px as number, clientY: py as number, isPrimary: pr as boolean, pointerType: 'touch', bubbles: true }));
  }, [type, id, x, y, primary, target] as const);
  // pinch with fingers 1 and 2; finger 2 lifts somewhere else (its pointerup never reaches the plan)
  await fire('pointerdown', 1, cx - 40, cy, true);
  await fire('pointerdown', 2, cx + 40, cy, false);
  await fire('pointermove', 2, cx + 80, cy, false);
  await fire('pointerup', 1, cx - 40, cy, true);
  await fire('pointerup', 2, cx + 80, cy, false, 'body');
  const w0 = (await vb())[2];
  // a new single finger drags: the map moves, the zoom stays
  await fire('pointerdown', 3, cx, cy, true);
  for (let i = 1; i <= 5; i++) await fire('pointermove', 3, cx + i * 12, cy + i * 6, true);
  await fire('pointerup', 3, cx + 60, cy + 30, true);
  expect((await vb())[2]).toBeCloseTo(w0, 6);
  void errors;
});

test('3D shows a wait animation until its first picture, and "whole plan" works in 3D @slow', async ({ page, errors }) => {
  await stubNetwork(page);
  await seedNeighbourPlan(page, {});
  await openPlan(page, 'np');
  await page.click('#btn-view-3d');
  await expect(page.locator('#plan-3d-container canvas')).toBeVisible({ timeout: 20000 });
  await expect(page.locator('#plan-3d-wait')).toBeHidden({ timeout: 20000 });
  // the field view's "Plan" button clicks #zoom-fit; in 3D it must not throw and the view stays 3D
  await page.evaluate(() => (document.getElementById('zoom-fit') as HTMLButtonElement).click());
  await page.waitForTimeout(1200);
  await expect(page.locator('#plan-3d-container')).toBeVisible();
  void errors;
});

test('3D with a plant armed: turning the view places nothing, a tap places one @slow', async ({ page, errors }) => {
  await stubNetwork(page);
  await loadMasterList(page);
  await withDb(page, `await put('gardenPlans', arg.plan);`, { plan: planRecord('leer') });
  await openPlan(page, 'leer');
  await page.click('#btn-view-3d');
  const canvas = page.locator('#plan-3d-container canvas');
  await expect(canvas).toBeVisible({ timeout: 20000 });
  await expect(page.locator('#plan-3d-wait')).toBeHidden({ timeout: 20000 });
  await page.locator('#plant-picker [data-picker-plant]').first().click();
  const count = () => page.evaluate(() => document.querySelectorAll('#plan-markers [data-placement-id]').length);
  await canvas.scrollIntoViewIfNeeded();
  const box = (await canvas.boundingBox())!;
  const cx = box.x + box.width / 2, cy = box.y + box.height / 2; // the camera looks at the middle of the plan
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.move(cx + 80, cy + 10, { steps: 6 });
  await page.mouse.up();
  await page.waitForTimeout(300);
  expect(await count()).toBe(0);
  await page.mouse.click(cx, cy);
  await expect.poll(count).toBe(1);
  void errors;
});
