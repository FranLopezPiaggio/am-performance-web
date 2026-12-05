import { test, expect } from '@playwright/test';

const PRODUCT_SLUG = 'abductor-aductor-combinado';

async function jsonLd(page: import('@playwright/test').Page) {
  const texts = await page.locator('script[type="application/ld+json"]').allTextContents();
  return texts.map((text) => JSON.parse(text));
}

test.describe('SEO técnico', () => {
  test('robots.txt existe y bloquea rutas privadas', async ({ request }) => {
    const res = await request.get('/robots.txt');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain('Disallow: /admin');
    expect(body).toContain('Disallow: /carrito');
    expect(body).toContain('sitemap.xml');
  });

  test('sitemap.xml incluye home, categorías y productos', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain('<urlset');
    expect(body).toContain('/catalogo?categoria=');
    expect(body).toContain(`/producto/${PRODUCT_SLUG}`);
  });

  test('home tiene title, description, canonical, OG y JSON-LD de negocio', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Equipamiento para gimnasios en Argentina');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Showroom en Banfield/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /amperformance\.vercel\.app\/?$/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /cand-01\.jpg/);

    const data = await jsonLd(page);
    const org = data.find((item) => item['@type'] === 'Organization');
    const local = data.find((item) => item['@type'] === 'LocalBusiness');
    const site = data.find((item) => item['@type'] === 'WebSite');
    expect(org?.address?.streetAddress).toBe('Manuel Baliña 2040');
    expect(local?.openingHoursSpecification?.[0]?.opens).toBe('09:00');
    expect(site?.url).toBeTruthy();
  });

  test('catálogo y categoría tienen metadata propia', async ({ page }) => {
    await page.goto('/catalogo');
    await expect(page).toHaveTitle(/Catálogo de equipamiento para gimnasios \| AM Performance/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/catalogo$/);

    await page.goto('/catalogo?categoria=maquinas-lingoteras');
    await expect(page).toHaveTitle(/Maquinas Lingoteras \| Catálogo \| AM Performance/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /categoria=maquinas-lingoteras/);
  });

  test('producto tiene canonical, OG y JSON-LD Product/Breadcrumb sin precio', async ({ page }) => {
    await page.goto(`/producto/${PRODUCT_SLUG}`);
    await expect(page).toHaveTitle(/ABDUCTOR \/ ADUCTOR COMBINADO \| AM Performance/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`/producto/${PRODUCT_SLUG}$`));

    const data = await jsonLd(page);
    const product = data.find((item) => item['@type'] === 'Product');
    const breadcrumb = data.find((item) => item['@type'] === 'BreadcrumbList');
    expect(product?.name).toBeTruthy();
    expect(product?.sku).toBeTruthy();
    expect(product?.offers).toBeUndefined();
    expect(JSON.stringify(product?.additionalProperty)).toContain('A consultar');
    expect(breadcrumb?.itemListElement?.length).toBe(3);
  });

  test('rutas privadas quedan en noindex', async ({ page }) => {
    for (const path of ['/carrito', '/gracias', '/login']) {
      await page.goto(path);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    }
  });

  test('una sola h1 por página pública', async ({ page }) => {
    for (const path of ['/', '/catalogo', `/producto/${PRODUCT_SLUG}`, '/proyectos', '/showroom']) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    }
  });
});
