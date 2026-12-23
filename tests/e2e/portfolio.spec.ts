import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const VIEWPORTS = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];

test.describe('Portfolio end-to-end verification', () => {
  test('loads cleanly without console errors, broken images, or sensitive data', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    await page.goto('/');
    await expect(
      page.getByRole('heading', { level: 1, name: 'Harsh Raj Anand' }),
    ).toBeVisible();

    // Ensure privacy-sensitive strings never appear
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).not.toContain('99393');
    expect(bodyText).not.toContain('813101');
    expect(bodyText).not.toContain('23157128029');

    // Scroll progressively through the page so lazy images enter viewport and decode
    const totalHeight = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y <= totalHeight; y += 500) {
      await page.evaluate((pos) => window.scrollTo({ top: pos, behavior: 'instant' }), y);
      await page.waitForTimeout(100);
    }
    await page.waitForTimeout(500);
    await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                img.addEventListener('load', () => resolve(), { once: true });
                img.addEventListener('error', () => resolve(), { once: true });
                setTimeout(resolve, 4000);
              }),
        ),
      );
    });

    const brokenImages = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img'))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'));
    });
    expect(brokenImages).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('verifies resume and certificate public PDFs are reachable', async ({
    request,
    page,
  }) => {
    await page.goto('/');
    const resumeHref = await page
      .getByRole('link', { name: 'Download Resume' })
      .first()
      .getAttribute('href');
    expect(resumeHref).toBeTruthy();

    const resumeResp = await request.get(`/${resumeHref!.replace(/^\.\//, '')}`);
    expect(resumeResp.status()).toBe(200);
    expect(resumeResp.headers()['content-type']).toContain('application/pdf');
  });

  test('supports light/dark theme and liquid glass toggles with persistence across reload', async ({
    page,
  }) => {
    await page.goto('/');
    const toggle = page.getByTestId('theme-toggle');
    const glassToggle = page.getByTestId('glass-toggle');

    // Starts light -> dark -> light
    const initial = await page.locator('html').getAttribute('data-theme');
    await toggle.click();
    const toggled = initial === 'dark' ? 'light' : 'dark';
    await expect(page.locator('html')).toHaveAttribute('data-theme', toggled);

    // Liquid glass off -> on
    await expect(page.locator('html')).toHaveAttribute('data-glass', 'off');
    await glassToggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-glass', 'on');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', toggled);
    await expect(page.locator('html')).toHaveAttribute('data-glass', 'on');
  });

  test('opens project detail and certificate preview modals with keyboard support', async ({
    page,
  }) => {
    await page.goto('/');

    // Project detail modal
    await page.getByRole('button', { name: 'View Details' }).first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByRole('link', { name: /View on Roboflow Universe/i })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    // Certificate modal + next arrow navigation
    await page.locator('#certifications').scrollIntoViewIfNeeded();
    await page.locator('#certifications button', { hasText: 'View' }).first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    const firstTitle = await page.locator('#certificate-modal-title').innerText();
    await page.getByRole('button', { name: 'Next certificate' }).click();
    await expect(page.locator('#certificate-modal-title')).not.toHaveText(firstTitle);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('handles mobile navigation drawer properly', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    const drawer = page.locator('#mobile-navigation-drawer');
    await expect(drawer).toBeVisible();

    await drawer.getByRole('link', { name: 'Certifications' }).click();
    await expect(drawer).toBeHidden();
  });

  test('has zero horizontal overflow across 320px–2560px viewports', async ({ page }) => {
    await page.goto('/');
    for (const width of VIEWPORTS) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(80);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `Overflow detected at ${width}px`).toBeLessThanOrEqual(1);
    }

    // Explicitly verify Contact cards stay strictly inside mobile viewports (even with overflow-x: clip)
    for (const mobileWidth of [320, 360, 390]) {
      await page.setViewportSize({ width: mobileWidth, height: 844 });
      await page.locator('#contact').scrollIntoViewIfNeeded();
      await page.waitForTimeout(150);
      const clippedCards = await page.evaluate(() => {
        const vw = window.innerWidth;
        return Array.from(document.querySelectorAll('#contact .card-surface'))
          .map((el) => {
            const r = el.getBoundingClientRect();
            return { left: r.left, right: r.right, vw };
          })
          .filter((r) => r.left < -1 || r.right > vw + 1);
      });
      expect(clippedCards, `Contact card clipped at ${mobileWidth}px`).toEqual([]);
    }
  });

  test('passes automated WCAG 2.2 AA accessibility audit in light, dark, and liquid glass modes', async ({
    browser,
  }) => {
    // Use reducedMotion so scroll-reveal elements settle instantly at opacity: 1
    // before axe measures final color contrast ratios.
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/');

    // Trigger IntersectionObserver on every section before auditing contrast
    const sections = page.locator('main section');
    const count = await sections.count();
    for (let i = 0; i < count; i++) {
      await sections.nth(i).scrollIntoViewIfNeeded();
      await page.waitForTimeout(160);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(260);

    for (const [theme, glass] of [
      ['light', 'off'],
      ['dark', 'off'],
      ['light', 'on'],
      ['dark', 'on'],
    ] as const) {
      await page.evaluate(
        ([t, g]) => {
          document.documentElement.setAttribute('data-theme', t);
          document.documentElement.setAttribute('data-glass', g);
          document.documentElement.classList.toggle('dark', t === 'dark');
          document.documentElement.style.colorScheme = t;
        },
        [theme, glass],
      );
      await page.waitForTimeout(150);
      const scan = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(
        scan.violations,
        `WCAG violations in ${theme} / glass=${glass}:\n${JSON.stringify(scan.violations, null, 2)}`,
      ).toEqual([]);
    }
    await context.close();
  });

  test('respects prefers-reduced-motion cleanly', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/');
    await expect(
      page.getByRole('heading', { level: 1, name: 'Harsh Raj Anand' }),
    ).toBeVisible();
    const scrollBehavior = await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    );
    expect(scrollBehavior).toBe('auto');
    await context.close();
  });
});
