import { test, expect } from '@playwright/test';

test.describe('Conocer el showroom', () => {
  test('el nav lleva al showroom y sus CTAs apuntan a WhatsApp', async ({ page }) => {
    await page.goto('/');
    // El click puede caer durante la hidratación (el router lo traga); toPass reintenta.
    await expect(async () => {
      await page.getByRole('navigation').getByRole('link', { name: 'Showroom' }).first().click();
      await expect(page).toHaveURL(/\/showroom$/, { timeout: 3000 });
    }).toPass({ timeout: 20000 });
    await expect(page.getByRole('heading', { name: 'SHOWROOM', exact: true })).toBeVisible();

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
    // 1) Pausar el auto-advance y confirmar que la pausa tomó efecto (click pre-hidratación se traga).
    const pause = page.getByRole('button', { name: 'Pausar slides' });
    const resumed = page.getByRole('button', { name: 'Reanudar slides' });
    await expect(async () => {
      await pause.click();
      await expect(resumed).toBeVisible({ timeout: 1500 });
    }).toPass({ timeout: 20000 });

    // 2) Con el timer detenido, avanzar de a un slide por intento hasta encontrar el CTA de showroom.
    const next = page.locator('button:has(svg.lucide-chevron-right)');
    const cta = page.getByRole('link', { name: /Ver Showroom/i });
    await expect(async () => {
      await next.click();
      await expect(cta.first()).toHaveAttribute('href', '/showroom', { timeout: 1500 });
    }).toPass({ timeout: 20000 });
  });
});
