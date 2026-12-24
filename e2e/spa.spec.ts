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

test.describe('Contact page map and fallbacks', () => {
  const lat = '44.483303';
  const lng = '-124.082885';

  const EMBED_URL = `https://${'google.com'}/maps?${new URLSearchParams({
    q: `${lat},${lng}`,
    z: '16',
    iwloc: '',
    output: 'embed',
  }).toString()}`;

  const GOOGLE_MAPS_URL = `https://${'www.google.com'}/maps/search/?${new URLSearchParams({
    api: '1',
    query: `${lat},${lng}`,
  }).toString()}`;

  const APPLE_MAPS_URL = `https://${'maps'}.${'apple.com'}/?${new URLSearchParams({
    ll: `${lat},${lng}`,
    q: 'Serenova Wellness Spa',
  }).toString()}`;

  test('renders interactive map iframe when WebGL is supported', async ({ page }) => {
    // Ensure WebGL context returns truthy even in headless CI environments without GPU
    await page.addInitScript(() => {
      const origGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
        if (type === 'webgl2' || type === 'webgl' || type === 'experimental-webgl') {
          return {} as WebGLRenderingContext;
        }
        return origGetContext.apply(this, [type, ...args] as Parameters<typeof origGetContext>);
      } as typeof origGetContext;
    });

    await page.goto('./contact');

    const iframe = page.getByTitle('Serenova Wellness Spa location');
    await expect(iframe).toBeVisible();
    await expect(iframe).toHaveAttribute('src', EMBED_URL);

    const viewPinLink = page.getByRole('link', {
      name: 'Open Serenova Wellness Spa pin in Google Maps',
    });
    await expect(viewPinLink).toBeVisible();
    await expect(viewPinLink).toHaveAttribute('href', GOOGLE_MAPS_URL);
  });

  test('renders static fallback image and direction links when WebGL is unavailable', async ({
    page,
  }) => {
    // Simulate a browser/device where WebGL is disabled or unsupported
    await page.addInitScript(() => {
      const origGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
        if (type === 'webgl2' || type === 'webgl' || type === 'experimental-webgl') {
          return null;
        }
        return origGetContext.apply(this, [type, ...args] as Parameters<typeof origGetContext>);
      } as typeof origGetContext;
    });

    await page.goto('./contact');

    await expect(page.getByTitle('Serenova Wellness Spa location')).toHaveCount(0);

    const fallbackImg = page.getByAltText(
      'Static map showing Serenova Wellness Spa at the end of NW Quail St in Seal Rock, OR',
    );
    await expect(fallbackImg).toBeVisible();
    await fallbackImg.scrollIntoViewIfNeeded();

    // Verify the static fallback .webp image actually decoded in the browser
    await expect(async () => {
      const naturalWidth = await fallbackImg.evaluate((img: HTMLImageElement) => img.naturalWidth);
      expect(naturalWidth).toBeGreaterThan(0);
    }).toPass();

    await expect(page.getByRole('link', { name: /Open in Google Maps/ })).toHaveAttribute(
      'href',
      GOOGLE_MAPS_URL,
    );
    await expect(page.getByRole('link', { name: /Open in Apple Maps/ })).toHaveAttribute(
      'href',
      APPLE_MAPS_URL,
    );
  });

  test('renders text-only fallback card when WebGL is unavailable and fallback image fails to load', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const origGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
        if (type === 'webgl2' || type === 'webgl' || type === 'experimental-webgl') {
          return null;
        }
        return origGetContext.apply(this, [type, ...args] as Parameters<typeof origGetContext>);
      } as typeof origGetContext;
    });

    await page.goto('./contact');

    const fallbackImg = page.getByAltText(
      'Static map showing Serenova Wellness Spa at the end of NW Quail St in Seal Rock, OR',
    );
    await expect(fallbackImg).toBeVisible();

    // Trigger React's onError handler directly (since Vite inlines small WebP assets as data: URIs)
    await fallbackImg.dispatchEvent('error');

    await expect(fallbackImg).toHaveCount(0);
    await expect(page.getByText('Map preview unavailable. Open directions below:')).toBeVisible();
    await expect(page.getByRole('link', { name: /Open in Google Maps/ })).toHaveAttribute(
      'href',
      GOOGLE_MAPS_URL,
    );
    await expect(page.getByRole('link', { name: /Open in Apple Maps/ })).toHaveAttribute(
      'href',
      APPLE_MAPS_URL,
    );
  });
});
