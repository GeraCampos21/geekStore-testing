// Se importan las funciones test y expect desde la librería de Playwright para pruebas
import { test, expect } from '@playwright/test';

// Se importa la clase SignupPage que contiene los localizadores y acciones de la página de registro
import { SignupPage } from '../../pages/SignupPage';

// Se importa el objeto validUser desde el archivo de datos de prueba, contiene datos validos para el registro
import { validUser } from '../../test-data/signupInvalidData';

// Se agrupa el siguiente test dentro de un bloque describe llamado TC-003
test.describe('TC-002 - Flujo completo', () => {

  // Se define el caso de prueba que verifica el registro exitoso con datos validos
  test('Debe registrar correctamente cuando todos los campos son válidos', async ({ page }) => {

    // Se crea una nueva instancia de SignupPage, pasandole la page actual
    const signup = new SignupPage(page);

    // Se llama al metodo goto de SignupPage para navegar a la url del formulario de registro
    await signup.goto();

    // Se llena el formulario completo usando los datos del objeto validUser
    await signup.fillForm(validUser);

    // Se hace clic en el boton de enviar el formulario (Sign Up)
    await signup.submit();

    // Se verifica que la url actual YA NO contenga SignUp, lo que indica que el registro fue exitoso
    // y la pagina redirigio a otra vista, con un tiempo de espera maximo de 5000 milisegundos
    await expect(page).not.toHaveURL(/.*SignUp/, { timeout: 5000 });
  });

});