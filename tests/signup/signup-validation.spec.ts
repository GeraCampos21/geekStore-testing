// Se importan test, expect y el tipo Locator desde la libreria de Playwright
import { test, expect, Locator } from '@playwright/test';

// Se importa la clase SignupPage que contiene los localizadores y acciones de la pagina de registro
import { SignupPage } from '../../pages/SignupPage';

// Se importan desde el archivo de datos de prueba:
// fieldRules: objeto con las reglas de validacion (regex y descripcion) de cada campo
// invalidValuesByField: arreglo con valores invalidos organizados por campo
// validUser: objeto con datos validos de un usuario
// Field: tipo que representa los nombres posibles de los campos del formulario
import { fieldRules, invalidValuesByField, validUser, Field } from '../../test-data/signupInvalidData';

// Se agrupan las pruebas de validacion por tipo de campo bajo el describe TC-003
test.describe('TC-003 - Validación de datos por tipo de campo', () => {

  // Se recorre cada grupo de valores invalidos, uno por cada campo del formulario
  for (const fieldGroup of invalidValuesByField) {

    // Se crea un sub grupo de pruebas con el nombre del campo actual
    test.describe(`Campo: ${fieldGroup.field} `, () => {

      // Se recorre cada caso de prueba (valor invalido) dentro del campo actual
      for (const testCase of fieldGroup.cases) {

        // Se define un test individual, cuyo nombre es el valor de prueba que se esta evaluando
        test(`"${testCase.value}"`, async ({ page }) => {

          // Se obtiene la regla de negocio (regex y descripcion) correspondiente al campo actual
          const rule = fieldRules[fieldGroup.field];

          // PASO 1: SANITY CHECK — confirma que el dato de prueba
          // realmente viola la regla de negocio, ANTES de abrir el navegador.
          // Si NO la viola (o sea, es válido), OMITIMOS el test en vez
          // de fallarlo, para distinguirlo visualmente de un defecto real.

          // Se evalua si el valor de prueba cumple (hace match) con la regla regex del campo
          const valueMatchesRule = rule.regex.test(testCase.value);

          // Si el valor SI cumple la regla (es decir, en realidad es un valor valido),
          // se omite el test con test.skip, mostrando un mensaje que indica
          // que el dato de prueba esta mal definido y debe corregirse
          test.skip(
            valueMatchesRule,
            `[ERROR EN DATO DE PRUEBA] El valor "${testCase.value}" para "${fieldGroup.field}" ` +
            `en realidad SÍ cumple la regla de negocio (${rule.rule}). ` +
            `Este NO es un valor inválido, corrige el caso de prueba.`
          );

          // PASO 2: Verificación REAL contra la aplicación

          // Se crea una nueva instancia de SignupPage, pasandole la page actual
          const signup = new SignupPage(page);

          // Se navega hacia la url del formulario de registro
          await signup.goto();

          // Se obtiene dinamicamente el Locator correspondiente al campo actual
          // usando el nombre del campo (fieldGroup.field) para acceder a la propiedad de signup
          const fieldLocator = signup[fieldGroup.field as keyof SignupPage] as Locator;

          // Se llena el campo con el valor de prueba invalido
          await fieldLocator.fill(testCase.value);

           // Se hace clic en el boton de login para intentar enviar el formulario
          await signup.signUpButton.click();

          // Se saca el foco del campo (blur), lo cual suele disparar la validacion del navegador
          await fieldLocator.blur();

          // Se verifica si el campo es considerado valido por el navegador, usando el metodo isFieldValid de SignupPage
          const isNativeValid = await signup.isFieldValid(fieldLocator);

          // Se obtiene el mensaje de validacion nativo del navegador para ese campo (si existe)
          const nativeMessage = await fieldLocator.evaluate(
            (el: HTMLInputElement) => el.validationMessage
          );

          // Se arma el mensaje de resultado dependiendo de si el campo fue aceptado o rechazado
          const resultMessage = isNativeValid
            // Si el campo fue considerado valido, mensaje indicando que es un DEFECTO,
            // ya que deberia haber sido rechazado por violar la regla de negocio
            ? `[DEFECTO CONFIRMADO] El campo "${fieldGroup.field}" PERMITE "${testCase.value}" ` +
              `(${testCase.description}), violando la regla: "${rule.rule}". ` +
              (nativeMessage ? `Mensaje nativo del navegador: "${nativeMessage}"` : 'Sin mensaje de validación nativo.')
            // Si el campo fue considerado invalido, mensaje indicando que el comportamiento es correcto
            : `[Defecto] El campo "${fieldGroup.field}" Permite escribir el correo "${testCase.value}" sin validar según la regla: "${rule.rule}".`;

          // Se hace una aserción soft (no detiene el test si falla, solo lo marca como fallido)
          // verificando que el campo NO haya sido considerado valido, mostrando el mensaje armado arriba
          expect.soft(isNativeValid, resultMessage).toBe(false);
        });
      }

    });
  }

});

// ============================================================
// AL FINAL: se intenta enviar el formulario COMPLETO usando
// los datos inválidos ya probados campo por campo, combinados
// en un solo intento de registro. Confirma que el sistema
// bloquea el registro completo, no solo el campo individual.
// ============================================================
// Se agrupan las pruebas del intento final de registro con datos invalidos combinados
test.describe('TC-003 - Intento final de registro con datos inválidos combinados', () => {

  // Se define el test que verifica que el registro no se complete con datos totalmente invalidos
  test('No debe permitir registrar cuando TODOS los campos tienen datos inválidos', async ({ page }) => {

    // Se crea una nueva instancia de SignupPage, pasandole la page actual
    const signup = new SignupPage(page);

    // Se navega hacia la url del formulario de registro
    await signup.goto();

    // Tomamos el PRIMER valor inválido de cada campo (ya validado arriba
    // como genuinamente incorrecto) y armamos un usuario 100% inválido.

    // Se crea un objeto vacio tipado como Record<Field, string>, que contendra
    // el usuario completamente invalido, campo por campo
    const fullyInvalidUser: Record<Field, string> = {} as Record<Field, string>;

    // Se recorre cada grupo de valores invalidos por campo
    for (const fieldGroup of invalidValuesByField) {

      // Se asigna al campo correspondiente el primer valor invalido de su lista de casos
      fullyInvalidUser[fieldGroup.field] = fieldGroup.cases[0].value;
    }

    // Linea comentada, no se ejecuta: llenado alternativo usando datos validos (no se usa)
    //await signup.fillForm(validUser)

    // Se llena el formulario usando el objeto fullyInvalidUser,
    // pero sobreescribiendo el campo confirmPassword para que
    // coincida con el valor invalido de password, manteniendo coherencia
    await signup.fillForm({
      ...fullyInvalidUser,
      confirmPassword: fullyInvalidUser.password, // mantiene coherencia con el password inválido
    });

    // Se hace clic en el boton de enviar el formulario (Sign Up)
    await signup.submit();

    // El sistema NO debe avanzar de SignUp con datos totalmente inválidos

    // Se hace una aserción soft verificando que la url SIGA conteniendo SignUp,
    // es decir, que el sistema no haya permitido el registro con datos invalidos,
    // con un tiempo de espera maximo de 5000 milisegundos
    await expect.soft(
      page,
      '[DEFECTO No encontrado] El sistema no permitió registrarse al usuario.'
    ).toHaveURL(/.*SignUp/, { timeout: 5000 });
  });

});