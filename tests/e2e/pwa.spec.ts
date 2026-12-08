import { test, expect } from '@playwright/test';

test.describe('dukungan offline / PWA', () => {
  test('halaman utama, bacaan, dan tentang tetap terbuka saat offline', async ({
    page,
    context,
  }) => {
    await page.goto('/');
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.reload();

    await context.setOffline(true);

    const cases: Array<[string, RegExp]> = [
      ['/', /Makna Sholat/],
      ['/bacaan/al-fatihah', /Al-Fatihah/i],
      ['/tentang', /Tentang/i],
    ];

    for (const [url, pattern] of cases) {
      await page.goto(url);
      await expect(page).toHaveTitle(pattern);
      await expect(page.locator('main')).toBeVisible();
    }
  });

  test('menyediakan manifest dan tautan ikon PWA', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute(
      'href',
      '/manifest.webmanifest',
    );

    const manifest = await page.request.get('/manifest.webmanifest');
    expect(manifest.ok()).toBe(true);
    const data = await manifest.json();
    expect(data.name).toBe('Makna Sholat');
    expect(data.icons.length).toBeGreaterThan(0);
  });
});
