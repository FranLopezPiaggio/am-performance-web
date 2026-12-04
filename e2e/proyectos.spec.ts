import { test, expect } from '@playwright/test';

async function fillProjectForm(page: import('@playwright/test').Page) {
  await page.getByPlaceholder('Tu nombre').fill('Juan Pérez');
  await page.getByPlaceholder('Teléfono').fill('+5491123456789');
  await page.getByPlaceholder('tu@email.com').fill('juan@example.com');
  await page.getByPlaceholder('Calle, número, ciudad, provincia').fill('Av. Siempre Viva 123, Lomas de Zamora');
  await page.getByPlaceholder('ej. 100').fill('100');
  await page.locator('select[name="gymStyle"]').selectOption('crossfit');
}

test.describe('Consulta por proyecto', () => {
  test('envía la consulta y muestra el modal de éxito', async ({ page }) => {
    await page.route('**/api/projects', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, recordId: '11111111-1111-1111-1111-111111111111' }),
      });
    });

    await page.goto('/proyectos');
    // El submit puede caer antes de la hidratación; toPass reintenta el flujo.
    await expect(async () => {
      await fillProjectForm(page);
      await page.getByRole('button', { name: /Enviar Consulta/i }).click();
      await expect(page.getByRole('heading', { name: /Consulta Enviada/i })).toBeVisible({ timeout: 3000 });
    }).toPass({ timeout: 20000 });

    await expect(page.getByRole('link', { name: /Volver al Inicio/i })).toBeVisible();
  });

  test('muestra el error devuelto por la API', async ({ page }) => {
    await page.route('**/api/projects', async (route) => {
      await route.fulfill({
        status: 400,
        contentType: 'application/json',
        body: JSON.stringify({ success: false, error: 'Ingresa un email válido.' }),
      });
    });

    await page.goto('/proyectos');
    await expect(async () => {
      await fillProjectForm(page);
      await page.getByRole('button', { name: /Enviar Consulta/i }).click();
      await expect(page.getByRole('alert').filter({ hasText: 'Ingresa un email válido.' })).toBeVisible({ timeout: 3000 });
    }).toPass({ timeout: 20000 });

    await expect(page.getByRole('heading', { name: /Consulta Enviada/i })).toHaveCount(0);
  });
});
