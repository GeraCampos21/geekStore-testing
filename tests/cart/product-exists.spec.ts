import { test, expect } from '@playwright/test';

test('Comprobar si el producto se agrega al carrito correctamente', async ({ page }) => {
  // Ir a la pagina home para agregar el producto
  await page.goto('https://testing.geekqa.net/public_html/public/index.php');

  // Abrir el producto
  await page.getByText('Lenovo IdeaCentre 6000 All-in-One PC').click();

  // Verificar que el modal apareció
  await expect(
    page.getByRole('button', { name: 'Add to cart' })
  ).toBeVisible();

  // Agregar al carrito
  await page.getByRole('button', { name: 'Add to cart' }).click();

  // Ir a la pagina cart para comprobar si se ha agregado el producto
  await page.getByRole('link', { name: /Cart/ }).click();

  await expect(page.getByRole('heading', { name: 'Cart' })).toBeVisible();

  await expect(page.getByText('Lenovo IdeaCentre 6000 All-in-One PC')).toBeVisible();

  await expect(page.getByText('$510.00')).toBeVisible();

  await expect(page.getByText('Subtotal')).toBeVisible();

  await expect(page.locator('h5').filter({hasText: 'Total'})).toBeVisible();

  await expect(page.locator('#gift-wrapping')).toBeVisible();
});