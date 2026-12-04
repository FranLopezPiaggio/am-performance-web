import { test, expect } from '@playwright/test';

test.describe('Ficha de producto', () => {
  test('card del catálogo abre /producto/[slug] y agrega al carrito', async ({ page }) => {
    await page.goto('/catalogo');
    const card = page.locator('a[href^="/producto/"]').first();
    await expect(card).toBeVisible();

    // Click en la ventana de hidratación es tragado por el router; toPass reintenta.
    await expect(async () => {
      await card.click();
      await expect(page).toHaveURL(/\/producto\//, { timeout: 3000 });
    }).toPass({ timeout: 20000 });

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // El PDP muestra el bloque "A consultar" exacto; las cards de relacionados dicen "Precio a consultar".
    await expect(page.getByText('A consultar', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: /Consultar por WhatsApp/i })).toBeVisible();

    const add = page.getByRole('button', { name: /Agregar al carrito/i }).first();
    await expect(add).toBeEnabled();
    await expect(async () => {
      await add.click();
      await expect(page.getByRole('link', { name: 'Ver carrito' })).toContainText('1', { timeout: 3000 });
    }).toPass({ timeout: 20000 });

    await page.getByRole('link', { name: 'Ver carrito' }).click();
    await expect(page).toHaveURL(/\/carrito$/);
    await expect(page.getByRole('heading', { name: /Tu Carrito/i })).toBeVisible();
  });
});
