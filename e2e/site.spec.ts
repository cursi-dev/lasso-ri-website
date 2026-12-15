import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const path of [
  '/',
  '/en/',
  '/support/',
  '/en/support/',
  '/contact/',
  '/en/contact/',
  '/en/privacy/',
  '/marca/',
  '/en/brand/',
]) {
  test(`${path} is accessible, responsive and free of browser errors`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    expect(response?.headers()['content-security-policy']).toContain(
      "script-src 'self'",
    );
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('img:visible').first()).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze()
      ).violations,
    ).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('language navigation preserves the page, query and fragment', async ({
  page,
}) => {
  await page.goto('/?source=check#app');
  await page.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/\?source=check#app$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.goto('/privacy/?source=check');
  await page.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/privacy\/\?source=check$/);
});

test('FAQ and skip link work with the keyboard', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Ir para o conteúdo' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  const question = page.locator('.faq-list summary').first();
  await question.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.faq-list details').first()).toHaveAttribute(
    'open',
    '',
  );
  await page.keyboard.press('Enter');
  await expect(page.locator('.faq-list details').first()).not.toHaveAttribute(
    'open',
    '',
  );
});

test('navigation, reading and FAQ remain available without JavaScript', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:8787/');
  await page.locator('.faq-list summary').first().click();
  await expect(page.locator('.faq-list details').first()).toHaveAttribute(
    'open',
    '',
  );
  await page.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await context.close();
});

test('missing pages return 404 and slash normalization preserves queries', async ({
  request,
}) => {
  const missing = await request.get('/does-not-exist/');
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain('noindex, nofollow');
  const redirect = await request.get('/privacy?source=check', {
    maxRedirects: 0,
  });
  expect([301, 307, 308]).toContain(redirect.status());
  expect(redirect.headers().location).toContain('/privacy/?source=check');
});

for (const path of ['/', '/en/']) {
  test(`${path} appearance menu keeps every option inside a compact row`, async ({
    page,
  }, testInfo) => {
    await page.goto(path);
    await page.locator('.theme-picker summary').click();
    for (const width of [testInfo.project.use.viewport!.width, 320]) {
      await page.setViewportSize({ width, height: 900 });
      const geometry = await page
        .locator('.theme-picker fieldset')
        .evaluate((panel) => {
          const box = panel.getBoundingClientRect();
          const legend = panel.querySelector('legend')!.getBoundingClientRect();
          return {
            left: box.left,
            right: box.right,
            legendBottom: legend.bottom,
            rows: [...panel.querySelectorAll('label')].map((row) => {
              const bounds = row.getBoundingClientRect();
              const radio = row.querySelector('input')!.getBoundingClientRect();
              return {
                top: bounds.top,
                bottom: bounds.bottom,
                height: bounds.height,
                left: bounds.left,
                right: bounds.right,
                radioWidth: radio.width,
              };
            }),
          };
        });
      expect(geometry.left).toBeGreaterThanOrEqual(0);
      expect(geometry.right).toBeLessThanOrEqual(width);
      expect(geometry.rows).toHaveLength(3);
      let previousBottom = geometry.legendBottom;
      for (const row of geometry.rows) {
        expect(row.top).toBeGreaterThanOrEqual(previousBottom);
        expect(row.height).toBeGreaterThanOrEqual(44);
        expect(row.height).toBeLessThanOrEqual(56);
        expect(row.left).toBeGreaterThan(geometry.left);
        expect(row.right).toBeLessThan(geometry.right);
        expect(row.radioWidth).toBeGreaterThanOrEqual(18);
        previousBottom = row.bottom;
      }
    }
    await page.screenshot({ path: testInfo.outputPath('appearance-menu.png') });
  });

  test(`${path} theme choices, architecture and sample dates work without JavaScript`, async ({
    browser,
  }, testInfo) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 393, height: 852 },
      colorScheme: 'dark',
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:8787${path}`);
    await page.locator('.theme-picker summary').click();
    await page.locator('#theme-light').check();
    await expect(page.locator('body')).toHaveCSS(
      'background-color',
      'rgb(255, 255, 255)',
    );
    await page.locator('#theme-dark').check();
    await expect(page.locator('body')).toHaveCSS(
      'background-color',
      'rgb(16, 17, 20)',
    );
    await page.locator('#theme-system').check();
    await expect(page.locator('body')).toHaveCSS(
      'background-color',
      'rgb(16, 17, 20)',
    );
    await page.emulateMedia({ colorScheme: 'light' });
    await expect(page.locator('body')).toHaveCSS(
      'background-color',
      'rgb(255, 255, 255)',
    );
    await page.locator('.theme-picker summary').click();
    await page.locator('.mobile-menu summary').click();
    await expect(page.locator('.mobile-menu nav')).toBeVisible();
    await page.locator('.mobile-menu summary').click();
    await page.locator('.core-layer summary').click();
    await expect(page.locator('.core-layer')).toHaveAttribute('open', '');
    await expect(page.locator('.core-layer > p')).toBeVisible();
    await page.locator('.api-layer summary').click();
    await expect(page.locator('.api-layer > p')).toBeVisible();
    await page.locator('.payment-dates summary').click();
    await expect(page.locator('.payment-dates dl')).toBeVisible();
    await page.screenshot({
      path: testInfo.outputPath('no-js-expanded.png'),
      fullPage: true,
    });
    await context.close();
  });

  test(`${path} mobile menu supports keyboard, destination and Escape`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto(path);
    const toggle = page.locator('.mobile-menu summary');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.mobile-menu nav')).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(page.locator('.mobile-menu a').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.locator('.mobile-menu')).not.toHaveAttribute('open', '');
    await expect(toggle).toBeFocused();
    await toggle.click();
    await page.locator('.mobile-menu a[href$="#platform"]').click();
    await expect(page).toHaveURL(new RegExp(`${path}#platform$`));
    await expect(page.locator('.mobile-menu')).not.toHaveAttribute('open', '');
    await expect(page.locator('#platform-title')).toBeInViewport();
  });

  test(`${path} reflows at 320, 768 and ultrawide with reduced motion`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    for (const width of [320, 393, 768, 1920, 2560]) {
      await page.setViewportSize({ width, height: 1000 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await expect(page.locator('.hero-copy')).toHaveCSS(
        'animation-name',
        'none',
      );
    }
    await page.setViewportSize({ width: 320, height: 812 });
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    const copy = await page.locator('.hero-copy').boundingBox();
    const preview = await page.locator('.compact').boundingBox();
    const status = await page.locator('.availability-bar').boundingBox();
    expect(preview!.y).toBeGreaterThanOrEqual(copy!.y + copy!.height);
    expect(status!.y).toBeGreaterThanOrEqual(preview!.y + preview!.height);
  });

  test(`${path} has stable layout, local-only resources and QA screenshots`, async ({
    page,
  }, testInfo) => {
    await page.addInitScript(() => {
      const state = window as Window & { qaShift?: number };
      state.qaShift = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const shift = entry as PerformanceEntry & {
            hadRecentInput: boolean;
            value: number;
          };
          if (!shift.hadRecentInput)
            state.qaShift = (state.qaShift ?? 0) + shift.value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: testInfo.outputPath('homepage.png'),
      fullPage: true,
      animations: 'disabled',
    });
    await testInfo.attach('Homepage', {
      path: testInfo.outputPath('homepage.png'),
      contentType: 'image/png',
    });
    const metrics = await page.evaluate(() => ({
      cls: (window as Window & { qaShift?: number }).qaShift ?? 0,
      remote: performance
        .getEntriesByType('resource')
        .map((e) => e.name)
        .filter((url) => new URL(url).origin !== location.origin),
    }));
    expect(metrics.cls).toBeLessThan(0.1);
    expect(metrics.remote).toEqual([]);
    // Inline screenshot styles are blocked by the site's CSP. Hide the page chrome
    // with native attributes only while capturing the isolated component.
    await page.locator('.site-header, .skip-link').evaluateAll((elements) => {
      elements.forEach((element) => element.setAttribute('hidden', ''));
    });
    const screenshot = await page.locator('.signature-stage').screenshot({
      path: testInfo.outputPath('signature.png'),
      animations: 'disabled',
    });
    await page.locator('.site-header, .skip-link').evaluateAll((elements) => {
      elements.forEach((element) => element.removeAttribute('hidden'));
    });
    expect(screenshot.byteLength).toBeGreaterThan(1000);
    await testInfo.attach('Layout metrics', {
      body: JSON.stringify(metrics),
      contentType: 'application/json',
    });
  });
}

for (const path of ['/', '/en/']) {
  test(`${path} expanded controls meet automated accessibility checks`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    await page.locator('.core-layer summary').click();
    await page.locator('.api-layer summary').click();
    await page.locator('.payment-dates summary').click();
    await page.locator('.theme-picker summary').click();
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze()
      ).violations,
    ).toEqual([]);
  });
}

test('brand files and studio credit follow explicit appearance across languages', async ({
  page,
}) => {
  await page.goto('/marca/');
  await page.locator('.theme-picker summary').click();
  await page.locator('#theme-dark').check();
  await page.locator('.theme-picker summary').click();
  const signature = page.getByRole('link', { name: 'Made by cursi.' });
  await expect(signature).toHaveAttribute('href', 'https://cursi.dev/');
  await expect(signature.locator('img:visible')).toHaveAttribute(
    'src',
    '/studio/cursi-wordmark-dark.svg',
  );
  await expect(page.locator('.applications img:visible')).toHaveCount(3);
  await page.locator('[data-language]').click();
  await expect(page).toHaveURL(/\/en\/brand\/\?theme=dark/);
  await expect(page.locator('#theme-dark')).toBeChecked();
  await expect(page.locator('.identity a[download]')).toHaveCount(11);
});

test('support and contact pages copy each address without sending a message', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  for (const path of ['/support/', '/en/contact/']) {
    await page.goto(path);
    for (const email of ['support@lassori.app', 'team@lassori.app']) {
      const button = page.locator(`button[data-copy-email="${email}"]`);
      await button.focus();
      await page.keyboard.press('Enter');
      await expect(button).toHaveText(/E-mail copiado|Email copied/);
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
        email,
      );
    }
  }
});

test('without scripts the support page exposes working links and FAQ', async ({
  browser,
}) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 812 },
  });
  await page.goto('http://127.0.0.1:8787/support/');
  await expect(page.locator('[data-copy-email]:visible')).toHaveCount(0);
  await expect(page.locator('main a.button')).toHaveAttribute(
    'href',
    'mailto:support@lassori.app',
  );
  await expect(
    page.locator('main a[href="mailto:team@lassori.app"]'),
  ).toBeVisible();
  await page.locator('.faq-list summary').first().click();
  await expect(page.locator('.faq-list p').first()).toBeVisible();
  await page.close();
});
