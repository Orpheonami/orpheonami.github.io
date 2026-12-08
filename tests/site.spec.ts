import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('localized routes keep the GitHub Pages base path', async ({ page }) => {
  await page.goto('en/');

  await expect(page).toHaveTitle('Orpheonami · Web foundation');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('link', { name: 'Español' })).toHaveAttribute(
    'href',
    '/Orpheonami-Web/es/',
  );
  const internalLinks = await page
    .locator('a[href^="/"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
  expect(internalLinks.length).toBeGreaterThan(0);
  expect(internalLinks.every((href) => href.startsWith('/Orpheonami-Web/'))).toBe(true);

  await page.getByRole('link', { name: 'Español' }).click();
  await expect(page).toHaveURL(/\/Orpheonami-Web\/es\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fundamentos web');
});

test('the repository root routes to the English default', async ({ page }) => {
  await page.goto('');

  await expect(page).toHaveURL(/\/Orpheonami-Web\/en\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('theme selection is applied and saved across reloads', async ({ page }) => {
  await page.goto('en/');

  const themeSelect = page.getByLabel('Theme');
  await themeSelect.selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(24, 30, 31)');
  expect(await page.evaluate(() => localStorage.getItem('orpheonami-theme'))).toBe('dark');

  await page.reload();
  await expect(themeSelect).toHaveValue('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('system theme follows the browser preference until changed', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('en/');

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'system');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(24, 30, 31)');

  await page.getByLabel('Theme').selectOption('light');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(241, 240, 235)');
});

test('localized navigation works when JavaScript is disabled', async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: 'http://127.0.0.1:4321/Orpheonami-Web/',
    javaScriptEnabled: false,
  });
  const page = await context.newPage();

  await page.goto('en/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Web foundation');
  await page.getByRole('link', { name: 'Español' }).click();
  await expect(page).toHaveURL(/\/Orpheonami-Web\/es\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fundamentos web');

  await context.close();
});

test('keyboard focus is visible and narrow layouts do not scroll horizontally', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('en/');
  await page.keyboard.press('Tab');

  const skipLink = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skipLink).toBeFocused();
  expect(await skipLink.evaluate((element) => getComputedStyle(element).outlineWidth)).toBe('3px');

  for (const width of [320, 160]) {
    await page.setViewportSize({ width, height: 568 });
    const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(documentWidth).toBeLessThanOrEqual(width);
  }
});

for (const localePath of ['en/', 'es/']) {
  test(`${localePath} has no WCAG 2.2 AA axe violations`, async ({ page }) => {
    await page.goto(localePath);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    expect(results.violations).toEqual([]);
  });
}
