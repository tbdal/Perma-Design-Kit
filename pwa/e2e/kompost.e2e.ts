// /kompost/: graphic with clickable areas; every detail sends feedback with its name already filled in.
import { test, expect, stubNetwork } from './helpers';

test('kompost: area in the graphic opens its detail, the feedback link names it', async ({ page, errors }) => {
  await stubNetwork(page);
  await page.goto('/Kompost');
  await expect(page).toHaveURL(/\/kompost\/$/);
  await expect(page.locator('#welcome-modal')).not.toBeVisible();
  await page.click('#bild-2-huehner');
  await expect(page).toHaveURL(/#detail-huehner$/);
  await page.click('#bild-nr-3');
  await expect(page).toHaveURL(/#aenderung-3$/);
  await page.locator('#detail-huehner').getByRole('link', { name: 'Feedback zu diesem Detail' }).click();
  await expect(page.locator('#rp-page')).toHaveValue('/kompost/');
  await expect(page.locator('#rp-what')).toHaveValue('Stelle: Kompost › Hühner');
  void errors;
});

test('kompost: "Stelle markieren" on an area of the graphic names that area', async ({ page, errors }) => {
  await stubNetwork(page);
  await page.goto('/kompost/');
  await page.locator('#feedback-fab summary').click();
  await page.click('#feedback-pick');
  await page.click('#bild-3-wurmkompost');
  await page.locator('dialog textarea').fill('Kaffeesatz?');
  await page.getByRole('button', { name: 'Weiter zu den Details' }).click();
  await expect(page.locator('#rp-what')).toHaveValue(/^Kaffeesatz\?\n\nStelle: a#bild-3-wurmkompost.* „Wurmkompost“$/);
  void errors;
});
