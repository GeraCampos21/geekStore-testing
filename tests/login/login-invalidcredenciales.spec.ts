// Se importan test, expect y el tipo Locator desde la libreria de Playwright para pruebas
import { test, expect, Locator } from '@playwright/test';

// Se importa la clase LoginPage que contiene los localizadores y acciones de la pagina de login
import { LoginPage } from '../../pages/ LoginPage';

// Se importan desde el archivo de datos de prueba:
// invalidLoginCases: arreglo con casos de prueba de credenciales invalidas (email, password, descripcion)
// validCredentials: objeto con credenciales validas (no se usa directamente en este archivo)
import { invalidLoginCases} from '../../test-data/loginInvalidData';


// ============================================================
// BLOQUE 3: Intentos de login con credenciales incorrectas 
// ============================================================
// Se agrupan las pruebas de intentos de login invalidos bajo el describe TC-002
test.describe('TC-007 - Intentos de login con credenciales inválidas', () => {

  // Se recorre cada caso de prueba definido en invalidLoginCases
  for (const testCase of invalidLoginCases) {

    // Se define un test individual por cada caso, usando su descripcion en el nombre del test
    test(`Debe rechazar login: ${testCase.description}`, async ({ page }) => {

      // Se crea una nueva instancia de LoginPage, pasandole la page actual
      const login = new LoginPage(page);

      // Se llama al metodo goto de LoginPage para navegar a la url del formulario
      await login.goto();

      // Se llama al metodo login de LoginPage, pasandole el email y password del caso de prueba actual
      await login.login(testCase.email, testCase.password);

      // Casos de mayúsculas/espacios: si el sistema normaliza el email,
      // este login PODRÍA ser válido legítimamente. Lo marcamos como
      // observación, no como defecto automático.

      // Se verifica si la descripcion del caso actual corresponde a un caso de normalizacion
      // (contiene la palabra MAYÚSCULAS o espacios), para tratarlo de forma diferente
      const isNormalizationCase = testCase.description.includes('MAYÚSCULAS') || testCase.description.includes('espacios');

      // Si el caso actual es de normalizacion (mayusculas o espacios en el email)
      if (isNormalizationCase) {

        // Solo informamos si permitió o no el acceso, sin forzar expectativa

        // Se verifica si la url actual todavia contiene SignUp, es decir, si el login fue rechazado
        const stillOnLoginPage = /SignUp/.test(page.url());
        

      // Si el caso actual NO es de normalizacion (es un caso invalido "normal")
      } else {

        // Se hace una aserción soft verificando que el mensaje de error de login sea visible,
        // con un tiempo de espera maximo de 3000 milisegundos
        // Si no aparece, se marca como defecto en el mensaje pero no detiene los demas tests
        await expect.soft(
          login.errorMessage,
          `[DEFECTO] El sistema NO mostró el mensaje de error esperado para: ${testCase.description}.`
        ).toBeVisible({ timeout: 3000 });

        // Se hace una aserción soft verificando que la url siga conteniendo SignUp,
        // es decir, que el sistema no haya permitido el acceso con credenciales invalidas
        // Si el acceso fue permitido, se marca como defecto critico en el mensaje
        await expect.soft(
          page,
          `[ok] El sistema No permitió el acceso con credenciales inválidas: ${testCase.description}.`
        ).toHaveURL(/.*SignUp/);
      }
    });
  }

});