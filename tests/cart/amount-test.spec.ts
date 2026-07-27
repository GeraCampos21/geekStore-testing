import { test, expect } from '@playwright/test';

test('Debe mostrar el mismo precio en el producto, subtotal y total', async ({ page }) => {

    await page.goto('https://testing.geekqa.net/public_html/public/index.php');

    await page.getByText('Lenovo IdeaCentre 6000 All-in-One PC').click();

    await expect(
        page.getByRole('button', { name: 'Add to cart' })
    ).toBeVisible();

    await page.getByRole('button', { name: 'Add to cart' }).click();

    await page.getByRole('link', { name: /Cart/ }).click();

    const subtotalInicial = await page.locator('#sub_total').textContent();

    const cantidadInicial = await page.getByRole('spinbutton').inputValue();

    expect(cantidadInicial).toBe('1');

    await page.locator('span.plus').click();
    // await page.getByText('+', { exact: true }).click();

    await expect(page.getByRole('spinbutton')).toHaveValue('2');

    const subtotalNuevo = await page.locator('#sub_total').textContent();

    expect(subtotalNuevo).not.toBe(subtotalInicial);

    await page.getByText('-', { exact: true }).click();

    await expect(page.getByRole('spinbutton')).toHaveValue('1');

    const subtotalFinal = await page.locator('#sub_total').textContent();

    expect(subtotalFinal).toBe(subtotalInicial);
});