import { test, expect, type Page } from '@playwright/test';

// Authors write locale-neutral internal links in posts (e.g. `/contact`).
// On German posts they must be rendered with the `/de` prefix, see
// localizeInternalLinks() in src/lib/markdown.ts and docs/04-adding-blog-post.md.

async function articleBody(page: Page, url: string) {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await expect(page.locator('main')).toBeVisible();
  return page.locator('main .prose').first();
}

test.describe('Internal links in blog posts', () => {
  test('German post links to German pages', async ({ page }) => {
    const body = await articleBody(
      page,
      '/de/posts/2025/12/15/cyber-resilience-act-übersicht-und-auswirkungen',
    );

    await expect(body.locator('a[href="/de/contact"]').first()).toBeVisible();
    await expect(body.locator('a[href="/de/newsletter"]').first()).toBeVisible();
    await expect(body.locator('a[href="/contact"]')).toHaveCount(0);
    await expect(body.locator('a[href="/newsletter"]')).toHaveCount(0);
  });

  test('German post keeps asset paths unprefixed', async ({ page }) => {
    const body = await articleBody(
      page,
      '/de/posts/2025/12/15/cyber-resilience-act-übersicht-und-auswirkungen',
    );

    await expect(
      body.locator('img[src^="/posts/2025-12-15-cra/"]').first(),
    ).toBeVisible();
    await expect(body.locator('img[src^="/de/"]')).toHaveCount(0);
  });

  test('German post links to the German version of another post', async ({
    page,
  }) => {
    const body = await articleBody(
      page,
      '/de/posts/2026/09/06/cra-clock-is-ticking',
    );

    await expect(
      body
        .locator('a[href^="/de/posts/2025/12/15/cyber-resilience-act-"]')
        .first(),
    ).toBeVisible();
  });

  test('German post keeps links to English-only posts unprefixed', async ({
    page,
  }) => {
    // reproducible-builds has no German version; a /de link would 404.
    const body = await articleBody(
      page,
      '/de/posts/2026/02/10/jahresrückblick-2025',
    );

    await expect(
      body.locator('a[href^="/posts/2025/09/12/reproducible-builds"]').first(),
    ).toBeVisible();
    await expect(
      body.locator('a[href^="/de/posts/2025/09/12/reproducible-builds"]'),
    ).toHaveCount(0);
  });

  test('English post links stay unprefixed', async ({ page }) => {
    const body = await articleBody(
      page,
      '/posts/2025/09/12/reproducible-builds',
    );

    await expect(
      body.locator('a[href="/support-care-maven"]').first(),
    ).toBeVisible();
    await expect(body.locator('a[href^="/de/"]')).toHaveCount(0);
  });
});
