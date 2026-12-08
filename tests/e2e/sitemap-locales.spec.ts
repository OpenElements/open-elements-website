import { test, expect, type APIRequestContext } from '@playwright/test';

// Pages that only exist in German must only be listed in the German sitemap,
// otherwise search engines get pointed at English URLs that return 404.

async function sitemapPaths(request: APIRequestContext, url: string) {
  const response = await request.get(url);
  expect(response.status()).toBe(200);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    ([, loc]) => new URL(loc).pathname,
  );
}

test.describe('Sitemap locales', () => {
  // /sitemap.xml is only an index pointing to the per-locale sitemaps.
  test('/en/sitemap.xml does not list German-only newsletter pages', async ({
    request,
  }) => {
    const paths = await sitemapPaths(request, '/en/sitemap.xml');

    expect(paths.length).toBeGreaterThan(0);
    expect(paths.filter(p => /\/newsletter(-archive)?\/?$/.test(p))).toEqual(
      [],
    );
  });

  test('/de/sitemap.xml lists the newsletter pages', async ({ request }) => {
    const paths = await sitemapPaths(request, '/de/sitemap.xml');

    expect(paths).toContain('/de/newsletter');
    expect(paths).toContain('/de/newsletter-archive');
  });

  test('English newsletter URL is not available', async ({ request }) => {
    // Guards the assumption above: if an English newsletter page is added,
    // it should be added to the English sitemap again.
    const response = await request.get('/newsletter', { maxRedirects: 0 });
    expect(response.status()).toBe(404);
  });
});
