// Se importan las funciones test y expect desde la librería de Playwright para pruebas
import { test, expect } from '@playwright/test';

// Se importa la clase SignupPage que contiene los localizadores y acciones de la página de registro
import { SignupPage } from '../../pages/SignupPage';

// Se define un caso de prueba llamado TC-001, que recibe la instancia page de Playwright
test('TC-001 - Verificar que la página Sign Up cargue correctamente', async ({ page }) => {

  // Se crea una nueva instancia de SignupPage, pasandole la page actual
  const signup = new SignupPage(page);

  // Se llama al metodo goto de SignupPage para navegar a la url del formulario de registro
  await signup.goto();

  // Se verifica que la url actual de la pagina contenga la palabra SignUp
  await expect(page).toHaveURL(/SignUp/);

  // Se verifica que exista y sea visible un encabezado (heading) con el texto Sign Up
  await expect(
    page.getByRole('heading', { name: 'Sign Up' })
  ).toBeVisible();

  // Se verifica que el formulario completo sea visible en la pagina
  await expect(signup.form).toBeVisible();

  // Se verifica que el campo de telefono sea visible
  await expect(signup.phone).toBeVisible();

  // Se verifica que el campo de correo electronico sea visible
  await expect(signup.email).toBeVisible();

  // Se verifica que el campo de nombre de usuario sea visible
  await expect(signup.username).toBeVisible();

  // Se verifica que el campo de nombre (First Name) sea visible
  await expect(signup.firstName).toBeVisible();

  // Se verifica que el campo de apellido (Last Name) sea visible
  await expect(signup.lastName).toBeVisible();

  // Se verifica que el campo de contraseña sea visible
  await expect(signup.password).toBeVisible();

  // Se verifica que el campo de confirmacion de contraseña sea visible
  await expect(signup.confirmPassword).toBeVisible();

  // Se verifica que el boton de enviar el formulario (Sign Up) sea visible
  await expect(signup.signUpButton).toBeVisible();
});