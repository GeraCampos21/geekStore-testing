import { test, expect } from '@playwright/test';

test('Debe mostrar el mismo precio en el producto, subtotal y total', async ({ page }) => {

    // Arrange
    await page.goto('https://testing.geekqa.net/public_html/public/index.php');

    await page.getByText('Lenovo IdeaCentre 6000 All-in-One PC').click();

    await expect(
        page.getByRole('button', { name: 'Add to cart' })
    ).toBeVisible();

    await page.getByRole('button', { name: 'Add to cart' }).click();

    await page.getByRole('link', { name: /Cart/ }).click();

    // Assert
    const productPrice = await page.getByRole('heading', { name: '$510.00' }).textContent();

    const subtotal = await page.locator('#sub_total').textContent();

    const total = await page.locator('#grand_total').textContent();

    expect(productPrice).toBe(subtotal);

    expect(subtotal).toBe(total);

});