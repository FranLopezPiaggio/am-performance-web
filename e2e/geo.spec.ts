import { test, expect } from '@playwright/test';
import { CONTACT } from '@/lib/config/contact';

const PRODUCT_SLUG = 'abductor-aductor-combinado';

async function jsonLd(page: import('@playwright/test').Page) {
  const texts = await page.locator('script[type="application/ld+json"]').allTextContents();
  return texts.map((text) => JSON.parse(text));
}

test.describe('GEO (AI search)', () => {
  test('llms.txt existe y tiene hechos del negocio y enlaces', async ({ request }) => {
    const res = await request.get('/llms.txt');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain('AM Performance');
    expect(body).toContain(CONTACT.address);
    expect(body).toContain(CONTACT.phone);
    expect(body).toContain('/catalogo');
    expect(body).toContain('/showroom');
    expect(body).toContain('precios');
    expect(body).toContain('sitemap.xml');
  });

  test('showroom tiene FAQ visible y FAQPage JSON-LD consistente', async ({ page }) => {
    await page.goto('/showroom');
    await expect(page.getByRole('heading', { name: 'Preguntas frecuentes' })).toBeVisible();

    const data = await jsonLd(page);
    const faq = data.find((item) => item['@type'] === 'FAQPage');
    expect(faq).toBeTruthy();
    expect(faq.mainEntity.length).toBeGreaterThanOrEqual(4);
    expect(faq.mainEntity[0].acceptedAnswer.text).toContain(CONTACT.address);

    for (const item of faq.mainEntity) {
      await expect(page.getByText(item.name, { exact: true })).toBeVisible();
    }
  });

  test('producto expone datos completos en JSON-LD sin precios', async ({ page }) => {
    await page.goto(`/producto/${PRODUCT_SLUG}`);
    const data = await jsonLd(page);
    const product = data.find((item) => item['@type'] === 'Product');
    expect(product?.name).toBeTruthy();
    expect(product?.image?.length).toBeGreaterThan(0);
    expect(product?.sku).toBeTruthy();
    expect(product?.category).toBeTruthy();
    expect(product?.offers).toBeUndefined();
    const props = JSON.stringify(product?.additionalProperty);
    expect(props).toContain('A consultar');
    expect(props).toContain('Pedido por WhatsApp');
  });

  test('NAP consistente entre llms.txt, JSON-LD y footer', async ({ page, request }) => {
    const llms = await (await request.get('/llms.txt')).text();
    await page.goto('/');
    const data = await jsonLd(page);
    const org = data.find((item) => item['@type'] === 'Organization');
    expect(llms).toContain(CONTACT.address);
    expect(llms).toContain(CONTACT.phone);
    expect(org?.address?.streetAddress).toBe('Manuel Baliña 2040');
    expect(org?.telephone).toBe(CONTACT.phone);
    await expect(page.locator('footer')).toContainText(CONTACT.address);
    await expect(page.locator('footer')).toContainText(CONTACT.phone);
  });

  test('el contenido del producto llega en HTML SSR sin ejecutar JS', async ({ request }) => {
    const res = await request.get(`/producto/${PRODUCT_SLUG}`);
    expect(res.status()).toBe(200);
    const html = await res.text();
    expect(html).toContain('ABDUCTOR / ADUCTOR COMBINADO');
    expect(html).toContain('application/ld+json');
    expect(html).toContain('A consultar');
  });
});
