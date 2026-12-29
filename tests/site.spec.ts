import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { tapeRows } from '../src/graphics/tape';

test('the repository root routes to the English default', async ({ page }) => {
  await page.goto('');

  await expect(page).toHaveURL('/en/');
  await expect(page).toHaveTitle('Orpheonami · Soulseek client');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('localized navigation and assets resolve inside the site', async ({ page }) => {
  await page.goto('en/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Find files on\s*Soulseek\./);
  const targets = await page.evaluate(() => {
    const links = [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href'));
    const images = [...document.querySelectorAll('img, svg image')].map(
      (image) => image.getAttribute('src') ?? image.getAttribute('href'),
    );
    return [...new Set([...links, ...images])].map((target) => target ?? '');
  });
  expect(targets).toEqual(
    expect.arrayContaining(['/en/', '/es/', '/en/faq/', '/en/downloads/', '/brand/wordmark.svg']),
  );
  for (const target of targets) {
    expect((await page.request.get(target)).status(), target).toBe(200);
  }

  await page.getByRole('link', { name: 'ES', exact: true }).click();
  await expect(page).toHaveURL('/es/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Busca en\s*Soulseek\./);
});

for (const locale of ['en', 'es'] as const) {
  test(`${locale} links reach the client and architecture sections`, async ({ page }) => {
    await page.goto(`${locale}/`);
    const client = locale === 'en' ? 'View client features' : 'Ver funciones del cliente';
    const architecture = locale === 'en' ? 'How it connects' : 'Cómo se conecta';

    await page.getByRole('link', { name: client }).click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/#features$`));
    await expect(page.locator('#features')).toBeVisible();

    await page.getByRole('link', { name: architecture }).click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/#architecture$`));
    await expect(page.locator('#architecture')).toBeVisible();
    await expect(page.locator('.connection-path li')).toHaveCount(3);
  });
}

test('the questions page is reachable and keeps its place between languages', async ({ page }) => {
  await page.goto('en/');
  await page.getByRole('link', { name: 'Questions', exact: true }).click();
  await expect(page).toHaveURL('/en/faq/');
  await expect(page).toHaveTitle('Questions · Orpheonami');
  await expect(page.getByRole('link', { name: 'Overview' })).not.toHaveAttribute('aria-current');

  const ids = () =>
    page.locator('.faq-list section').evaluateAll((items) => items.map((item) => item.id));
  const english = await ids();
  expect(english).toHaveLength(11);

  await page.getByRole('link', { name: 'ES', exact: true }).click();
  await expect(page).toHaveURL('/es/faq/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Preguntas frecuentes');
  expect(await ids()).toEqual(english);

  await page.getByRole('link', { name: 'Inicio' }).click();
  await expect(page).toHaveURL('/es/');
});

test('the downloads page says nothing is available yet and links no files', async ({ page }) => {
  await page.goto('en/');
  await page.getByRole('link', { name: 'Downloads', exact: true }).click();
  await expect(page).toHaveURL('/en/downloads/');
  await expect(page.locator('main')).toContainText('Coming soon');
  await expect(page.locator('main a')).toHaveCount(0);

  await page.getByRole('link', { name: 'ES', exact: true }).click();
  await expect(page).toHaveURL('/es/downloads/');
  await expect(page.locator('main')).toContainText('Próximamente');
});

test('the privacy page is linked from the footer in both languages', async ({ page }) => {
  await page.goto('en/');
  await page.getByRole('link', { name: 'Privacy', exact: true }).click();
  await expect(page).toHaveURL('/en/privacy/');
  const ids = () =>
    page.locator('main section[id]').evaluateAll((items) => items.map((item) => item.id));
  const english = await ids();

  await page.getByRole('link', { name: 'ES', exact: true }).click();
  await expect(page).toHaveURL('/es/privacy/');
  expect(await ids()).toEqual(english);
});

for (const page_ of ['features', 'architecture', 'contribute']) {
  test(`${page_} is linked from the footer and keeps its place between languages`, async ({
    page,
  }) => {
    await page.goto('en/');
    await page.locator(`.site-footer a[href="/en/${page_}/"]`).click();
    await expect(page).toHaveURL(`/en/${page_}/`);
    const ids = () =>
      page.locator('main section[id]').evaluateAll((items) => items.map((item) => item.id));
    const english = await ids();
    expect(english.length).toBeGreaterThan(0);

    await page.getByRole('link', { name: 'ES', exact: true }).click();
    await expect(page).toHaveURL(`/es/${page_}/`);
    expect(await ids()).toEqual(english);
  });
}

test('the roadmap is in the menu and lists the same plans in both languages', async ({ page }) => {
  await page.goto('en/');
  await page.getByRole('link', { name: 'Roadmap', exact: true }).click();
  await expect(page).toHaveURL('/en/roadmap/');
  const counts = () =>
    page
      .locator('main section[id]')
      .evaluateAll((items) => items.map((item) => [item.id, item.querySelectorAll('li').length]));
  const english = await counts();
  expect(english.map(([id]) => id)).toEqual(expect.arrayContaining(['now', 'next', 'later']));

  await page.getByRole('link', { name: 'ES', exact: true }).click();
  await expect(page).toHaveURL('/es/roadmap/');
  expect(await counts()).toEqual(english);
});

test('the roadmap tape has a place for any number of plans', () => {
  expect(tapeRows(15)).toEqual([2, 2, 3, 4, 4]);
  for (let count = 1; count <= 40; count += 1) {
    const rows = tapeRows(count);
    expect(rows.reduce((sum, size) => sum + size)).toBe(count);
    expect(rows.length % 2).toBe(1);
    expect(Math.min(...rows)).toBeGreaterThan(0);
    expect(Math.max(...rows)).toBeLessThanOrEqual(4);
  }
});

test('the guides are listed and keep their place between languages', async ({ page }) => {
  await page.goto('en/docs/');
  const paths = () =>
    page
      .locator('main .guide-list a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')!.slice(3)));
  const english = await paths();
  expect(english).toHaveLength(6);

  // Every guide loads, and the links written inside it lead to real pages.
  for (const path of english) {
    await page.goto(`en${path}`);
    for (const href of await page
      .locator('.doc-body a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')!))) {
      expect((await page.request.get(href)).status()).toBe(200);
    }
  }

  await page.getByRole('link', { name: 'ES', exact: true }).click();
  await expect(page).toHaveURL(`/es${english.at(-1)}`);
  await page.goto('es/docs/');
  expect(await paths()).toEqual(english);
});

test('each command of a guide can be copied with the keyboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('es/docs/install-daemon/');
  const commands = page.locator('.doc-body pre');
  await expect(page.getByRole('button', { name: 'Copiar' })).toHaveCount(await commands.count());

  await page.getByRole('button', { name: 'Copiar' }).nth(1).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Copiado');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'cp credentials.example credentials.env\nchmod 600 credentials.env',
  );
  await expect(page.getByRole('button', { name: 'Copiado' })).toHaveCount(0);
});

test('pages carry sharing data and are listed in the sitemap', async ({ page }) => {
  const site = 'https://orpheonami.github.io';
  await page.goto('es/docs/api/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `${site}/es/docs/api/`,
  );
  await expect(page.locator('link[hreflang="en"][rel="alternate"]')).toHaveAttribute(
    'href',
    `${site}/en/docs/api/`,
  );
  const image = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect((await page.request.get(new URL(image!).pathname)).status()).toBe(200);

  const sitemap = await (await page.request.get('sitemap.xml')).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]!);
  expect(urls).toHaveLength(34);
  for (const url of urls) {
    expect((await page.request.get(new URL(url).pathname)).status(), url).toBe(200);
  }
  const robots = await (await page.request.get('robots.txt')).text();
  expect(robots).toContain(`Sitemap: ${site}/sitemap.xml`);
});

test('an unknown address shows the error page in both languages', async ({ page }) => {
  const response = await page.goto('no-such-page/');
  expect(response!.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
  await expect(page.locator('section[lang="es"]')).toContainText('No hay nada');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await page.getByRole('link', { name: 'Descargas' }).click();
  await expect(page).toHaveURL('/es/downloads/');
});

test('the blog is in the menu and its posts lead to real pages', async ({ page }) => {
  await page.goto('en/');
  await page.getByRole('link', { name: 'Blog', exact: true }).click();
  await expect(page).toHaveURL('/en/blog/');
  await page.getByRole('link', { name: 'A website before the beta' }).click();
  await expect(page.locator('time')).toHaveText('December 29, 2026');
  for (const href of await page
    .locator('.doc-body a')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')!))) {
    expect((await page.request.get(href)).status()).toBe(200);
  }

  await page.getByRole('link', { name: 'ES', exact: true }).click();
  await expect(page).toHaveURL('/es/blog/a-website-before-the-beta/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Una web antes de la beta');
});

test('no page links to the private repositories and the guides say why', async ({ page }) => {
  const sitemap = await (await page.request.get('sitemap.xml')).text();
  for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const html = await (await page.request.get(new URL(url!).pathname)).text();
    expect(html, url).not.toMatch(/Orpheonami\/Orpheonami-(Client|Demon)/);
  }

  await page.goto('en/docs/install-daemon/');
  await expect(page.locator('.guide-head')).toContainText('is not public yet');
});

test('the support link opens the provided Ko-fi page', async ({ page }) => {
  await page.route('https://ko-fi.com/spicymip17', (route) =>
    route.fulfill({ status: 200, contentType: 'text/html', body: 'Ko-fi' }),
  );
  await page.goto('es/');
  const support = page.getByRole('link', { name: 'Apoyar en Ko-fi' });
  await expect(support).toHaveAttribute('href', 'https://ko-fi.com/spicymip17');
  await support.click();
  await expect(page).toHaveURL('https://ko-fi.com/spicymip17');
});

test('theme selection is applied and saved across reloads', async ({ page }) => {
  await page.goto('en/');
  const theme = page.getByLabel('Theme');
  await theme.selectOption('dark');

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(15, 31, 36)');
  expect(await page.evaluate(() => localStorage.getItem('orpheonami-theme'))).toBe('dark');

  await page.reload();
  await expect(theme).toHaveValue('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('system theme follows the browser preference until changed', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('en/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'system');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(15, 31, 36)');

  await page.getByLabel('Theme').selectOption('light');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 247, 225)');
});

test('localized navigation works without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: 'http://127.0.0.1:4321/',
    javaScriptEnabled: false,
  });
  const page = await context.newPage();
  await page.goto('en/');
  await page.getByRole('link', { name: 'ES', exact: true }).click();
  await expect(page).toHaveURL('/es/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Busca en/);
  await context.close();
});

test('the content security policy allows the pages and nothing else', async ({ page }) => {
  const problems: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text());
  });
  await page.goto('');
  await page.waitForURL('**/en/');
  for (const path of [
    'en/',
    'es/',
    'en/faq/',
    'es/faq/',
    'en/downloads/',
    'es/downloads/',
    'en/privacy/',
    'es/privacy/',
    'en/docs/',
    'es/docs/install-daemon/',
    'en/contribute/',
    'en/roadmap/',
    'en/features/',
    'en/architecture/',
    'en/blog/',
    'en/blog/a-website-before-the-beta/',
    '404.html',
  ]) {
    await page.goto(path);
    const missing = await page.evaluate(async () => {
      const policy =
        document
          .querySelector('meta[http-equiv="content-security-policy" i]')
          ?.getAttribute('content') ?? '';
      const absent: string[] = [];
      for (const script of document.querySelectorAll('script:not([src])')) {
        const digest = await crypto.subtle.digest(
          'SHA-256',
          new TextEncoder().encode(script.textContent),
        );
        const hash = btoa(String.fromCharCode(...new Uint8Array(digest)));
        if (!policy.includes(`'sha256-${hash}'`)) absent.push(script.textContent.slice(0, 60));
      }
      return absent;
    });
    expect(missing).toEqual([]);
  }
  await page.getByRole('combobox').selectOption('dark');
  await page.reload();
  expect(problems).toEqual([]);
});

test('the content security policy blocks injected code', async ({ page }) => {
  await page.route('**/en/', async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace(
      '<main',
      '<script>window.injected = true;</script><img src="x" onerror="window.injected = true"><main',
    );
    await route.fulfill({ response, body });
  });
  const blocked = page.waitForEvent('console', (message) =>
    message.text().includes('Content Security Policy'),
  );
  await page.goto('en/');
  await blocked;
  expect(await page.evaluate(() => 'injected' in window)).toBe(false);
});

test('the page is still when reduced motion is requested', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('en/');
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test('keyboard focus and responsive layouts remain usable', async ({ page }) => {
  await page.goto('es/');
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'Saltar al contenido principal' });
  await expect(skipLink).toBeFocused();
  expect(await skipLink.evaluate((element) => getComputedStyle(element).outlineWidth)).toBe('3px');

  for (const path of [
    'es/',
    'es/faq/',
    'es/downloads/',
    'es/privacy/',
    'es/docs/',
    'es/docs/administration/',
    'es/contribute/',
    'es/roadmap/',
    'es/features/',
    'es/architecture/',
    'es/blog/',
    'es/blog/a-website-before-the-beta/',
    '404.html',
  ]) {
    await page.goto(path);
    for (const width of [3840, 1920, 1161, 1101, 1051, 1001, 900, 761, 320, 160]) {
      await page.setViewportSize({ width, height: width >= 1920 ? 1080 : 600 });
      const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(documentWidth).toBeLessThanOrEqual(width);
    }
  }
});

for (const locale of ['en', 'es'] as const) {
  for (const theme of ['light', 'dark'] as const) {
    for (const width of [320, 1920]) {
      test(`${locale} in ${theme} at ${width}px has no automated WCAG 2.2 AA violations`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 900 });
        const pages = [
          '',
          'faq/',
          'downloads/',
          'privacy/',
          'docs/',
          'docs/api/',
          'contribute/',
          'roadmap/',
          'features/',
          'architecture/',
          'blog/',
          'blog/a-website-before-the-beta/',
        ];
        for (const path of [...pages.map((page) => `${locale}/${page}`), '404.html']) {
          await page.goto(path);
          await page.getByRole('combobox').selectOption(theme);
          const results = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            .analyze();
          expect(results.violations).toEqual([]);
        }
      });
    }
  }
}
