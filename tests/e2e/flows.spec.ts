import { expect, test } from '@playwright/test';

const PREFS_KEY = 'ms:prefs:v1';

test.describe('alur pengguna utama', () => {
  test('beranda desktop: memilih langkah memperbarui stage lalu membuka bacaan', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');

    const stage = page.locator('.stage');
    await expect(stage).toBeVisible();

    await page.locator('.alur a[data-index="1"]').click();
    await expect(stage.locator('h3')).toHaveText('Al-Fatihah');

    await stage.getByRole('link', { name: /buka bacaan/i }).click();
    await expect(page).toHaveURL(/\/bacaan\/al-fatihah$/);
    await expect(page.locator('h1')).toHaveText('Al-Fatihah');
  });

  test('halaman bacaan: navigasi Berikutnya dan Sebelumnya', async ({ page }) => {
    await page.goto('/bacaan/al-fatihah');

    await page.locator('.pn a.nx').click();
    await expect(page).toHaveURL(/\/bacaan\/surat-pendek$/);
    await expect(page.locator('h1')).toHaveText('Surat pendek');

    await page.locator('.pn a').first().click();
    await expect(page).toHaveURL(/\/bacaan\/al-fatihah$/);
    await expect(page.locator('h1')).toHaveText('Al-Fatihah');
  });

  test('halaman bacaan: memilih ayat dari chip', async ({ page }) => {
    await page.goto('/bacaan/al-fatihah');

    const chips = page.locator('.chips button');
    await expect(chips.first()).toHaveAttribute('aria-pressed', 'true');

    await chips.nth(1).click();
    await expect(chips.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await expect(chips.first()).toHaveAttribute('aria-pressed', 'false');
  });

  test('halaman bacaan: memilih varian menyimpan pilihan di hash saat reload', async ({ page }) => {
    await page.goto('/bacaan/iftitah');

    const variants = page.locator('.variant');
    await expect(variants.first()).toHaveAttribute('aria-pressed', 'true');

    await variants.nth(1).click();
    await expect(page).toHaveURL(/#allahumma-baid-baini$/);
    await expect(variants.nth(1)).toHaveAttribute('aria-pressed', 'true');

    await page.reload();
    await expect(page).toHaveURL(/#allahumma-baid-baini$/);
    await expect(page.locator('.variant').nth(1)).toHaveAttribute('aria-pressed', 'true');
  });

  test('halaman bacaan: mode latihan bertahan setelah reload', async ({ page }) => {
    await page.goto('/bacaan/al-fatihah');

    const hideLatin = page.getByRole('checkbox', { name: 'Sembunyikan latin' });
    await expect(hideLatin).not.toBeChecked();

    await hideLatin.check();
    await expect(page.getByRole('button', { name: 'Tampilkan latin' })).toBeVisible();

    await page.reload();
    await expect(page.getByRole('checkbox', { name: 'Sembunyikan latin' })).toBeChecked();
    await expect(page.getByRole('button', { name: 'Tampilkan latin' })).toBeVisible();
  });

  test('halaman bacaan: tema dan ukuran Arab bertahan setelah reload tanpa error', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));

    await page.goto('/bacaan/al-fatihah');

    const html = page.locator('html');
    const themeButton = page.getByRole('button', { name: 'Ganti tema' });
    const sizeButton = page.getByRole('button', { name: 'Ukuran teks Arab' });

    await themeButton.click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await themeButton.click();
    await expect(html).toHaveAttribute('data-theme', 'dark');

    await sizeButton.click();
    const sizeAfter = await html.getAttribute('data-size');
    expect(sizeAfter).not.toBeNull();

    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(html).toHaveAttribute('data-size', sizeAfter ?? '');

    expect(pageErrors).toEqual([]);
  });

  test('halaman bacaan: tombol salin menampilkan centang', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], {
      origin: 'http://localhost:4173',
    });
    await page.goto('/bacaan/al-fatihah');

    await page.getByRole('button', { name: 'Salin teks' }).click();
    await expect(page.getByRole('button', { name: 'Tersalin' })).toBeVisible();
  });
});

test.describe('tanpa JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('beranda tetap menampilkan konten utama', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('main h1')).toContainText(/setiap bacaan sholat/i);
  });

  test('halaman bacaan tetap menampilkan teks Arab, latin, dan arti', async ({ page }) => {
    await page.goto('/bacaan/al-fatihah');

    await expect(page.locator('main h1')).toHaveText('Al-Fatihah');
    await expect(page.locator('.ar').first()).toContainText(/[\u0600-\u06FF]/);
    await expect(page.locator('.lat').first()).not.toBeEmpty();
    await expect(page.locator('.arti').first()).toContainText(/Arti/);
    await expect(page.locator('.pn a').first()).toBeVisible();
  });

  test('halaman tentang tetap menampilkan konten utama', async ({ page }) => {
    await page.goto('/tentang');
    await expect(page.locator('main h1')).toContainText(/Tentang Makna Sholat/i);
  });
});

test('preferensi awal tersimpan di localStorage setelah interaksi', async ({ page }) => {
  await page.goto('/bacaan/al-fatihah');

  await page.getByRole('button', { name: 'Ganti tema' }).click();
  await expect
    .poll(() => page.evaluate((key) => localStorage.getItem(key), PREFS_KEY))
    .not.toBeNull();
});
