import { test, expect } from '@playwright/test';

test.describe('Spa Web App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('./');
  });

  test('renders brand identity and primary heading', async ({ page }) => {
    // Verify the page loaded with a non-empty title and main h1 heading
    await expect(page).toHaveTitle(/.+/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    // Verify any primary hero image finishes loading and decoding
    const heroImage = page.locator('img').first();
    if (await heroImage.isVisible()) {
      await expect(async () => {
        const naturalWidth = await heroImage.evaluate((img: HTMLImageElement) => img.naturalWidth);
        expect(naturalWidth).toBeGreaterThan(0);
      }).toPass();
    }
  });

  test('navigates cleanly on desktop and mobile viewports', async ({ page, isMobile }) => {
    if (isMobile) {
      const menuButton = page.getByRole('button', { name: /menu|open/i }).first();
      if (await menuButton.isVisible()) {
        await menuButton.click();
        await expect(page.getByRole('navigation').first()).toBeVisible();
      }
    } else {
      await expect(page.getByRole('navigation').first()).toBeVisible();
    }
  });

  test('opens booking or service inquiry flow', async ({ page }) => {
    // Match common spa CTA buttons or links (e.g., "Book", "Reserve", "Treatments", "Services")
    const bookingCta = page
      .getByRole('button', { name: /book|reserve|schedule|appointment/i })
      .or(page.getByRole('link', { name: /book|reserve|schedule|appointment/i }))
      .first();

    await expect(bookingCta).toBeVisible();
    await bookingCta.click();

    // Verify either a modal/dialog opens or the page navigates/scrolls to a booking section
    const dialog = page.getByRole('dialog');
    const bookingHeading = page
      .getByRole('heading', {
        name: /book|reserve|appointment|treatment|service/i,
      })
      .first();

    await expect(dialog.or(bookingHeading)).toBeVisible();
  });
});
