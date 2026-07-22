# GeekStore Testing

Suite de pruebas E2E (end-to-end) con [Playwright](https://playwright.dev/) y TypeScript para la
aplicación web GeekStore. Este repositorio contiene únicamente las pruebas, page objects y datos
de prueba — no incluye el código fuente de la aplicación.

Las pruebas corren contra el ambiente en vivo:
`https://testing.geekqa.net/public_html/public/index.php`

## Requisitos

- Node.js (versión LTS)
- npm

## Instalación

```bash
npm ci
npx playwright install --with-deps
``` 

## Uso

```bash
npx playwright test                                        # correr toda la suite
npx playwright test tests/login                            # correr un directorio
npx playwright test tests/signup/signup-success.spec.ts     # correr un archivo
npx playwright test -g "TC-002"                             # correr por título/ID de test
npx playwright test --headed                                # correr con navegador visible
npx playwright test --debug                                  # depurar paso a paso
npx playwright show-report --port 9324                                  # ver el reporte HTML de la última corrida
npx playwright show-report
npx playwright codegen https://testing.geekqa.net/public_html/public/index.php/SignUp      #Para hacerle pruebas a la tienda, ver los componentes que estos poseen
```

## Estructura del proyecto

```
pages/       Page Objects (LoginPage, SignupPage) con los locators y acciones de cada formulario
test-data/   Datos de prueba (fixtures) reutilizados por los tests
tests/
  login/     Casos de prueba del formulario de Login
  signup/    Casos de prueba del formulario de Sign Up
```

Los tests siguen el patrón **Page Object Model**: cada página/formulario tiene una clase en
`pages/` que expone Locators y métodos de acción (`goto()`, `login()`, `fillForm()`, `submit()`,
`register()`). Los specs instancian estas clases en vez de consultar el DOM directamente.

Los casos de prueba se identifican con `TC-XXX` (por ejemplo `TC-001` carga del formulario,
`TC-002` flujo exitoso, `TC-003` validación) — se recomienda mantener esta numeración al agregar
nuevos casos.

## Notas importantes

- Las pruebas corren contra un backend remoto compartido y real, no un mock. Los tests de
  registro (signup) crean usuarios reales usando timestamps en el email/username para evitar
  colisiones; correr `signup-success.spec.ts` repetidamente seguirá creando usuarios nuevos.
- Los archivos `pages/ LoginPage.ts` y `test-data/ users.ts` tienen un espacio al inicio del
  nombre de archivo (es intencional/existente en el repo) y así se importan en los specs.

## CI

El workflow de GitHub Actions (`.github/workflows/playwright.yml`) corre `npm ci`,
instala los navegadores y ejecuta `npx playwright test` en cada push/PR a `main`/`master`,
publicando el reporte HTML (`playwright-report/`) como artefacto.
