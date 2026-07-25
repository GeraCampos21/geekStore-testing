// Se importan las funciones test y expect desde la libreria de Playwright para pruebas
import { test, expect } from '@playwright/test';

// Se importa la clase LoginPage que contiene los localizadores y acciones de la pagina de login
import { LoginPage } from '../../pages/ LoginPage';

// Se define el caso de prueba TC-001, que verifica que el formulario de Login cargue correctamente
test('TC-004 - Verificar que el formulario Login cargue correctamente', async ({ page }) => {

    // Se crea una nueva instancia de LoginPage, pasandole la page actual
    const login = new LoginPage(page);

    // Se llama al metodo goto de LoginPage para navegar a la url del formulario de login
    await login.goto();

    // Se verifica que el formulario completo de login sea visible en la pagina
    await expect(login.form).toBeVisible();

    // Se verifica que el campo de email sea visible
    await expect(login.email).toBeVisible();

    // Se verifica que el campo de email este habilitado (se pueda interactuar con el)
    await expect(login.email).toBeEnabled();

    // Se verifica que el campo de password sea visible
    await expect(login.password).toBeVisible();

    // Se verifica que el campo de password este habilitado
    await expect(login.password).toBeEnabled();

    // Se verifica que el boton de login sea visible
    await expect(login.loginButton).toBeVisible();

    // Se verifica que el boton de login este habilitado
    await expect(login.loginButton).toBeEnabled();
});