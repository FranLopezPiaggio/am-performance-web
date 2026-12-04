import { test, expect } from '@playwright/test';

test.describe('Conocer el showroom', () => {
  test('el nav lleva al showroom y sus CTAs apuntan a WhatsApp', async ({ page }) => {
    await page.goto('/');
    // El click puede caer durante la hidratación (el router lo traga); toPass reintenta.
    await expect(async () => {
      await page.getByRole('navigation').getByRole('link', { name: 'Showroom' }).first().click();
      await expect(page).toHaveURL(/\/showroom$/, { timeout: 3000 });
    }).toPass({ timeout: 20000 });
    await expect(page.getByRole('heading', { name: 'SHOWROOM' })).toBeVisible();

    const visitLinks = page.getByRole('link', { name: /Agendar visita/i });
    expect(await visitLinks.count()).toBeGreaterThan(0);
    for (const link of await visitLinks.all()) {
      await expect(link).toHaveAttribute('href', /wa\.me\/.+text=/);
    }
  });

  test('el video tiene control visible de pausa', async ({ page }) => {
    await page.goto('/showroom');
    await expect(page.getByRole('button', { name: /Reproducir|Pausar/i })).toBeVisible();
  });

  test('el CTA del hero del home para conocer el showroom apunta a /showroom', async ({ page }) => {
    await page.goto('/');
    const next = page.locator('button:has(svg.lucide-chevron-right)');
    await next.click();
    await next.click();
    const cta = page.getByRole('link', { name: /Ver Showroom/i });
    await expect(cta.first()).toHaveAttribute('href', '/showroom');
  });
});
