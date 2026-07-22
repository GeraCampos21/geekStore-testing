import { test, expect } from '@playwright/test';

test('Todos los componentes de Home se cargan correctamente', async ({ page }) => {
  await page.goto('https://testing.geekqa.net/public_html/public/index.php');

  // Ir a Home
  await page.getByRole('link', { name: 'Home' }).click();

  // Banner principal
  await expect(
    page.locator('section').filter({ hasText: 'Find your favourite product' })
  ).toBeVisible();

  // Titulos de la seccion
await expect(page.locator('h4').filter({hasText: 'Computer'})).toBeVisible();
// await expect(page.locator('h4').filter({hasText: 'Phones'})).toBeVisible();
// await expect(page.locator('h4').filter({hasText: 'Cameras'})).toBeVisible();
// await expect(page.locator('h4').filter({hasText: 'Digital Downloads'})).toBeVisible();


  // Productos
  await expect(page.getByText('Build Your Own Computer')).toBeVisible();
  await expect(page.getByText('Lenovo IdeaCentre 6000 All-in-One PC')).toBeVisible();
  await expect(page.getByText('Apple MacBook Pro 13-inch')).toBeVisible();
  await expect(page.locator('h5').filter({hasText: 'HP Spectre XT Pro UltraBook'})).toBeVisible();  
  await expect(page.getByText('GGPC RTX 3070 Gaming PC')).toBeVisible();
  await expect(page.getByText('GGPC GTX 1650')).toBeVisible();
});