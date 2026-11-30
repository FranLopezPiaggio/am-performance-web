import { test, expect } from '@playwright/test';

async function fillProjectForm(page: import('@playwright/test').Page) {
  await page.getByPlaceholder('Tu nombre').fill('Juan Pérez');
  await page.getByPlaceholder('Tu teléfono').fill('+5491123456789');
  await page.getByPlaceholder('tu@email.com').fill('juan@example.com');
  await page.getByPlaceholder('Calle y número').fill('Av. Siempre Viva 123');
  await page.getByPlaceholder('Tu ciudad/provincia').fill('Banfield');
  await page.getByPlaceholder('ej. 100').fill('100m²');
  await page.locator('select[name="gymStyle"]').selectOption('crossfit');
  await page.locator('select[name="budget"]').selectOption('150k-500k');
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
    await fillProjectForm(page);
    await page.getByRole('button', { name: /Enviar Consulta/i }).click();

    await expect(page.getByRole('heading', { name: /Consulta Enviada/i })).toBeVisible();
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
    await fillProjectForm(page);
    await page.getByRole('button', { name: /Enviar Consulta/i }).click();

    await expect(page.getByRole('alert')).toContainText('Ingresa un email válido.');
    await expect(page.getByRole('heading', { name: /Consulta Enviada/i })).toHaveCount(0);
  });
});
