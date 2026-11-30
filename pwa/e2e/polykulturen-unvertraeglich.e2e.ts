// Polyculture editor: a juglone-sensitive member under a walnut anchor is marked, and sensitive suggestions sort last (#174).
import { test, expect, stubNetwork, withDb, loadSamples } from './helpers';

test('polycultures: incompatible members and suggestions get a warning', async ({ page, errors }) => {
  await page.addInitScript(() => { try { localStorage.setItem('pdk-feature-config', JSON.stringify({ unvertraeglich: ['classic', 'expert', 'team'] })); } catch { /* ignore */ } }); // beta feature
  await stubNetwork(page);
  await loadSamples(page);
  await withDb(page, `const p = (await all('plants'))[0];
    await put('plants', { ...p, id: 'walnuss', latinName: 'Juglans nigra', commonName: 'Schwarznuss' });
    await put('plants', { ...p, id: 'apfel', latinName: 'Malus domestica', commonName: 'Apfel' });
    await put('plants', { ...p, id: 'heidel', latinName: 'Vaccinium corymbosum', commonName: 'Heidelbeere' });`);
  const now = '2026-01-01T00:00:00Z';
  await withDb(page, `await put('polycultures', arg);`, {
    id: 'pc', name: 'Nuss', description: '', anchorPlantId: 'walnuss', members: [{ plantId: 'apfel', role: 'companion', notes: '' }], notes: '', createdAt: now, updatedAt: now });
  await page.goto('/polykulturen/');
  await page.click('[data-polyculture-id="pc"]');
  await expect(page.locator('#member-list', { hasText: 'Apfel' })).toContainText('⚠ unverträglich');
  const heidel = page.locator('#suggestions div', { has: page.locator('[data-add-plant="heidel"]') }).last();
  await expect(heidel).toContainText('⚠');
  await expect(heidel).toHaveAttribute('class', /justify-between/);
  void errors;
});
