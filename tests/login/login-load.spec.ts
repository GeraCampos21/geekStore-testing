import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/ LoginPage';

test('TC-001 - Verificar que el formulario Login cargue correctamente', async ({ page }) => {

    const login = new LoginPage(page);

    await login.goto();

    await expect(login.form).toBeVisible();

    await expect(login.email).toBeVisible();

    await expect(login.password).toBeVisible();

    await expect(login.loginButton).toBeVisible();

});