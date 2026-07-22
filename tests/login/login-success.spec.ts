import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/ LoginPage';

test('TC-002 - Iniciar sesión con credenciales válidas', async ({ page }) => {

    const login = new LoginPage(page);

    const user = {

        email: 'pable2524@gmail.com',

        password: 'amanecer000#'

    };

    console.log('Usuario utilizado:', user);

    // Abrir Login
    await login.goto();

    // Iniciar sesión
    await login.login(user.email, user.password);


    // Validar que ya no estamos en la página de Login
    await expect(page).not.toHaveURL(/SignUp/);

});