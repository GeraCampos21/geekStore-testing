// Se importan test, expect y el tipo Locator desde la libreria de Playwright para pruebas
import { test, expect, Locator } from '@playwright/test';

// Se importa la clase LoginPage que contiene los localizadores y acciones de la pagina de login
import { LoginPage } from '../../pages/ LoginPage';

// Se importan desde el archivo de datos de prueba:
// loginFieldRules: objeto con las reglas de validacion (regex y descripcion) de los campos de login
// invalidEmailFormats: arreglo con valores de email invalidos para probar el formato
// validCredentials: objeto con credenciales validas (email y password)
import { loginFieldRules, invalidEmailFormats, validCredentials } from '../../test-data/loginInvalidData';

// ============================================================
// BLOQUE 1: Validación de FORMATO del campo email
// ============================================================
// Se agrupan las pruebas de validacion de formato del email bajo el describe TC-002
test.describe('TC-006 - Validación de formato del campo email', () => {

  // Se recorre cada caso de prueba (valor de email invalido) del arreglo invalidEmailFormats
  for (const testCase of invalidEmailFormats) {

    // Se define un test individual, cuyo nombre es el valor de prueba que se esta evaluando
    test(` "${testCase.value}"`, async ({ page }) => {

      // Se obtiene la regla de negocio (regex y descripcion) correspondiente al campo email
      const rule = loginFieldRules.email;

      // Se evalua si el valor de prueba cumple (hace match) con la regla regex del email
      const valueMatchesRule = rule.regex.test(testCase.value);

      // Sanity check: si el valor en realidad SÍ cumple la regla, omitimos (no es un defecto)

      // Si el valor SI cumple la regla (es decir, en realidad es un valor valido),
      // se omite el test con test.skip, mostrando un mensaje que indica
      // que el dato de prueba esta mal definido y debe corregirse
      test.skip(
        valueMatchesRule,
        `[ERROR EN DATO DE PRUEBA] El valor "${testCase.value}" en realidad SÍ cumple la regla (${rule.rule}).`
      );

      // Se crea una nueva instancia de LoginPage, pasandole la page actual
      const login = new LoginPage(page);

      // Se navega hacia la url del formulario
      await login.goto();

      // Se llena el campo email con el valor de prueba invalido
      await login.email.fill(testCase.value);

        await login.loginButton.click();

      // Se saca el foco del campo (blur), lo cual suele disparar la validacion del navegador
      await login.email.blur();

      // Se verifica si el campo email es considerado valido por el navegador, usando isFieldValid de LoginPage
      const isNativeValid = await login.isFieldValid(login.email);

      // Se obtiene el mensaje de validacion nativo del navegador para el campo email (si existe)
      const nativeMessage = await login.email.evaluate((el: HTMLInputElement) => el.validationMessage);

      // Se arma el mensaje de resultado dependiendo de si el campo fue aceptado o rechazado
      const resultMessage = isNativeValid
        // Si el campo fue considerado valido, mensaje indicando que es un DEFECTO,
        // ya que deberia haber sido rechazado por violar la regla de negocio
        ? `[DEFECTO CONFIRMADO] El campo "email" PERMITE "${testCase.value}" (${testCase.description}), violando: "${rule.rule}". ` +
          (nativeMessage ? `Mensaje nativo: "${nativeMessage}"` : 'Sin mensaje de validación nativo.')
        // Si el campo fue considerado invalido, mensaje indicando que el comportamiento es correcto
        : `[OK] El campo "email" rechaza correctamente "${testCase.value}" según la regla: "${rule.rule}".`;

      // Se hace una aserción soft verificando que el campo NO haya sido considerado valido,
      // mostrando el mensaje armado arriba
      expect.soft(isNativeValid, resultMessage).toBe(false);
    });
  }

});

// ============================================================
// BLOQUE 2: Campos vacíos 
// ============================================================
// Se agrupan las pruebas de campos vacios bajo el describe TC-002
test.describe('TC-006 - Validar campo email si deja pasar campo vacio', () => {

  // Se define el test que verifica que no se pueda enviar el formulario con el email vacio
  test('No debe permitir enviar con el campo email vacío', async ({ page }) => {

    // Se crea una nueva instancia de LoginPage, pasandole la page actual
    const login = new LoginPage(page);

    // Se navega hacia la url del formulario
    await login.goto();

    // Se llena el campo password con un valor cualquiera, dejando el email vacio a proposito
    await login.password.fill('cualquierPassword123');

    // Se hace clic en el boton de login para intentar enviar el formulario
    await login.loginButton.click();

    // Se hace una aserción soft verificando que aparezca el mensaje de error de login,
    // con un tiempo de espera maximo de 3000 milisegundos
    await expect.soft(
      login.errorMessage,
      '[DEFECTO] Se salto el campo correo y permitio escribir la password y enviar el form'
    ).toBeVisible({ timeout: 1000 }).catch(() => {
      // Si no aparece el mensaje de texto, revisamos si al menos el campo quedó marcado como inválido
      // Este catch evita que el test se detenga por completo si la promesa de arriba lanza un error,
      // permitiendo continuar con la siguiente verificacion (validacion nativa del campo)
    });

    // Se verifica si el campo email (vacio) es considerado valido por el navegador
    const isEmailValid = await login.isFieldValid(login.email);

    // Se hace una aserción soft verificando que el campo email NO haya sido considerado valido,
    // es decir, que el navegador lo marque como requerido/invalido al estar vacio
    expect.soft(
      isEmailValid,
      '[Ok] El campo email emitio un mensaje luego de eviar el formulario de login.'
    ).toBe(false);
  });

  // Se define el test que verifica que no se pueda enviar el formulario con el password vacio
  test('No debe permitir enviar con el campo password vacío', async ({ page }) => {

    // Se crea una nueva instancia de LoginPage, pasandole la page actual
    const login = new LoginPage(page);

    // Se navega hacia la url del formulario
    await login.goto();

    // Se llena el campo email con las credenciales validas, dejando el password vacio a proposito
    await login.email.fill(validCredentials.email);

    // Se hace clic en el boton de login para intentar enviar el formulario
    await login.loginButton.click();

    // Se verifica si el campo password (vacio) es considerado valido por el navegador
    const isPasswordValid = await login.isFieldValid(login.password);

    // Se hace una aserción soft verificando que el campo password NO haya sido considerado valido,
    // es decir, que el navegador lo marque como requerido/invalido al estar vacio
    expect.soft(
      isPasswordValid,
      '[DEFECTO] El campo password vacío fue aceptado como válido por el navegador (debería ser requerido).'
    ).toBe(false);
  });

});

