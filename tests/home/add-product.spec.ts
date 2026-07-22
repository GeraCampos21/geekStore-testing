import { test, expect } from '@playwright/test';

test('Agregar un producto al carrito', async ({ page }) => {
  await page.goto('https://testing.geekqa.net/public_html/public/index.php');

  // Abrir el producto
  await page.getByText('Lenovo IdeaCentre 6000 All-in-One PC').click();

  // Verificar que el modal apareció
  await expect(
    page.getByRole('button', { name: 'Add to cart' })
  ).toBeVisible();

  // Agregar al carrito
  await page.getByRole('button', { name: 'Add to cart' }).click();
});