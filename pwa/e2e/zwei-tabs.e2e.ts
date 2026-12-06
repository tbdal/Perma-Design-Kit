import { test, expect, stubNetwork, withDb, planRecord, openPlan } from './helpers';

// Two tabs, one plan: the tab that is behind must not write its old copy over the newer save of the other tab.
const years = (page: import('@playwright/test').Page, n: number) => page.evaluate(v => {
  const i = document.getElementById('g-years') as HTMLInputElement;
  i.value = String(v);
  i.dispatchEvent(new Event('input', { bubbles: true }));
  i.dispatchEvent(new Event('change', { bubbles: true }));
}, n);
const stored = (page: import('@playwright/test').Page) => withDb<number>(page, `return (await all('gardenPlans')).find(p => p.id === 'zwei').yearsSincePlanting;`);

test('two tabs: the older one does not overwrite the newer save and says so in red', async ({ page, context, errors }) => {
  await stubNetwork(page);
  await page.goto('/');
  await withDb(page, `await put('gardenPlans', arg.p);`, { p: planRecord('zwei', { name: 'Zwei', yearsSincePlanting: 5 }) });
  await openPlan(page, 'zwei');
  const other = await context.newPage();
  await stubNetwork(other);
  // the second tab may reopen the last plan by itself (same localStorage)
  await other.goto('/gartenplan');
  const card = other.locator('[data-plan-id="zwei"]');
  await other.waitForFunction(() => !document.getElementById('phase-b')!.classList.contains('hidden') || !!document.querySelector<HTMLElement>('[data-plan-id="zwei"]')?.checkVisibility());
  if (await card.isVisible()) await card.click();
  await expect(other.locator('#phase-b')).not.toHaveClass(/hidden/);
  await years(other, 12);
  await expect.poll(() => stored(page)).toBe(12);
  await years(page, 30);
  await expect(page.locator('#stale-banner')).toBeVisible();
  await expect(page.locator('#stale-banner')).toContainText('anderen Tab');
  await expect(page.locator('#stale-banner')).toHaveClass(/bg-red-600/);
  await page.waitForTimeout(800);
  expect(await stored(page)).toBe(12);
  // the newer tab goes on saving
  await years(other, 14);
  await expect.poll(() => stored(page)).toBe(14);
  void errors;
});
