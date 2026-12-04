import { test, expect } from '@playwright/test';

const cartSeed = [
  {
    id: 'producto-test',
    variantId: 'variante-test',
    name: 'Máquina de prueba',
    price: 1000,
    image: '/img/justin-fisher-cf_JUo9Ezdw-unsplash.jpg',
    quantity: 1,
    category: 'Test',
    immediatelyAvailable: true,
    delivery_lead_days: null,
  },
];

test.describe('Enviar orden', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript((items) => {
      localStorage.setItem('am-performance-cart', JSON.stringify(items));
    }, cartSeed);
  });

  test('envía la orden y muestra el número real en /gracias', async ({ page }) => {
    await page.route('**/api/orders', async (route) => {
      const body = route.request().postDataJSON();
      expect(body.idempotencyKey).toBeTruthy();
      expect(body.cartItems[0].variant_id).toBe('variante-test');
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          orderId: '22222222-2222-2222-2222-222222222222',
          orderNumber: 'ORD-TEST-0001',
          items: [{ name: 'Máquina de prueba', variantName: '', quantity: 1, unitPrice: 1000, total: 1000 }],
          total: 1000,
        }),
      });
    });

    await page.goto('/carrito');
    // El submit puede caer antes de la hidratación; toPass reintenta el flujo.
    await expect(async () => {
      await page.getByPlaceholder('Juan Pérez').fill('Juan Pérez');
      await page.getByPlaceholder('juan@email.com').fill('juan@example.com');
      await page.getByPlaceholder('+54 11 1234-5678').fill('+5491123456789');
      await page.getByPlaceholder('Calle 123, Ciudad, CP 1234').fill('Av. Siempre Viva 123');
      await page.getByRole('button', { name: /Enviar Orden por WhatsApp/i }).click();
      await expect(page.getByRole('heading', { name: /Pedido Recibido/i })).toBeVisible({ timeout: 3000 });
    }).toPass({ timeout: 20000 });

    await expect(page.getByText('ORD-TEST-0001')).toBeVisible();

    await page.mouse.click(5, 5);
    await expect(page).toHaveURL(/\/gracias$/);
    await expect(page.getByText('#undefined')).toHaveCount(0);
    await expect(page.getByText('$NaN')).toHaveCount(0);
    // Debajo de carga paralela el effect de gracias que lee localStorage puede demorar.
    await expect(page.getByText('$1,000').first()).toBeVisible({ timeout: 15000 });
  });

  test('muestra el error del servidor sin abrir el modal', async ({ page }) => {
    await page.route('**/api/orders', async (route) => {
      await route.fulfill({
        status: 400,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Algunos productos no tienen stock suficiente.' }),
      });
    });

    await page.goto('/carrito');
    await expect(async () => {
      await page.getByPlaceholder('Juan Pérez').fill('Juan Pérez');
      await page.getByPlaceholder('juan@email.com').fill('juan@example.com');
      await page.getByPlaceholder('+54 11 1234-5678').fill('+5491123456789');
      await page.getByPlaceholder('Calle 123, Ciudad, CP 1234').fill('Av. Siempre Viva 123');
      await page.getByRole('button', { name: /Enviar Orden por WhatsApp/i }).click();
      await expect(page.getByText(/tienen stock suficiente/i)).toBeVisible({ timeout: 3000 });
    }).toPass({ timeout: 20000 });

    await expect(page.getByRole('heading', { name: /Pedido Recibido/i })).toHaveCount(0);
  });
});
