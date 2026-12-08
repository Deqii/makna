import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const PREFS_KEY = 'ms:prefs:v1';
const THEMES = ['light', 'dark', 'sepia'] as const;
const ROUTES = ['/', '/bacaan/al-fatihah', '/tentang'] as const;

async function seedPrefs(page: Page, overrides: Record<string, unknown>) {
  await page.addInitScript(
    ({ key, value }) => {
      window.localStorage.setItem(key, JSON.stringify(value));
    },
    { key: PREFS_KEY, value: { size: 2, hideLatin: false, hideArti: false, ...overrides } },
  );
}

test.describe('aksesibilitas axe WCAG 2.2 AA', () => {
  for (const theme of THEMES) {
    for (const route of ROUTES) {
      test(`${route} pada tema ${theme} tanpa pelanggaran serious/critical`, async ({ page }) => {
        await seedPrefs(page, { theme });
        await page.goto(route);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();

        const blocking = results.violations.filter(
          (violation) => violation.impact === 'serious' || violation.impact === 'critical',
        );

        expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
      });
    }
  }
});

test.describe('tanpa overflow horizontal', () => {
  test('320px dengan ukuran Arab terbesar', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await seedPrefs(page, { theme: 'light', size: 4 });

    for (const route of ROUTES) {
      await page.goto(route);
      await expect(page.locator('html')).toHaveAttribute('data-size', '4');

      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        return Math.max(doc.scrollWidth, document.body.scrollWidth) - window.innerWidth;
      });

      expect(overflow, `overflow horizontal pada ${route}`).toBeLessThanOrEqual(0);
    }
  });
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('tidak ada animasi yang berjalan', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('main')).toBeVisible();

    const running = await page.evaluate(
      () =>
        document
          .getAnimations()
          .filter((animation) => animation.playState === 'running').length,
    );

    expect(running).toBe(0);
  });
});
