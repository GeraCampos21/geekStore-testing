// Se importan las funciones test y expect desde la libreria de Playwright para pruebas
import { test, expect } from '@playwright/test';

// Se importa la clase LoginPage que contiene los localizadores y acciones de la pagina de login
import { LoginPage } from '../../pages/ LoginPage';

// Se importa el objeto validCredentials desde el archivo de datos de prueba
// Contiene un email y password validos para iniciar sesion correctamente
import { validCredentials } from '../../test-data/loginInvalidData';

// ============================================================
// BLOQUE 4: Login exitoso con credenciales reales
// ============================================================
// Se agrupa el siguiente test dentro de un bloque describe llamado TC-002
test.describe('TC-005 - Login exitoso', () => {

  // Se define el caso de prueba que verifica el inicio de sesion exitoso con credenciales validas
  test('Debe permitir el acceso con credenciales válidas', async ({ page }) => {

    // Se crea una nueva instancia de LoginPage, pasandole la page actual
    const login = new LoginPage(page);

    // Se llama al metodo goto de LoginPage para navegar a la url del formulario
    await login.goto();

    // Se llama al metodo login de LoginPage, pasandole el email y password validos
    // Este metodo llena ambos campos y hace clic en el boton de Login
    await login.login(validCredentials.email, validCredentials.password);

    // Se verifica que la url actual YA NO contenga SignUp, lo que indica que el login fue exitoso
    // y la pagina redirigio a otra vista, con un tiempo de espera maximo de 5000 milisegundos
    await expect(page).not.toHaveURL(/.*SignUp/, { timeout: 5000 });
  });

});