// Se importan los tipos Page y Locator desde la librería de Playwright para pruebas
import { Page, Locator } from '@playwright/test';

// Se define la clase SignupPage que representa la página de registro del sitio
// Esta clase agrupa todos los elementos y acciones relacionados con el formulario de Sign Up
export class SignupPage {

  // Guarda la referencia a la página de Playwright con la que se va a interactuar
  readonly page: Page;

  // Declaración del localizador que representa el formulario completo de registro
  readonly form: Locator;

  // Declaración del localizador para el campo de número de teléfono
  readonly phone: Locator;

  // Declaración del localizador para el campo de correo electrónico
  readonly email: Locator;

  // Declaración del localizador para el campo de nombre de usuario
  readonly username: Locator;

  // Declaración del localizador para el campo de nombre (First Name)
  readonly firstName: Locator;

  // Declaración del localizador para el campo de apellido (Last Name)
  readonly lastName: Locator;

  // Declaración del localizador para el campo de contraseña
  readonly password: Locator;

  // Declaración del localizador para el campo de confirmación de contraseña
  readonly confirmPassword: Locator;

  // Declaración del localizador para el botón de enviar el formulario (Sign Up)
  readonly signUpButton: Locator;

  // Declaración del localizador para el mensaje de alerta de error (clase alert-danger)
  readonly alertDanger: Locator;

  // Constructor de la clase, recibe la instancia de la página de Playwright
  constructor(page: Page) {

    // Asigna la página recibida a la propiedad interna this.page
    this.page = page;

    // Busca un elemento form en la página que contenga un botón con el texto Sign Up
    // Esto permite identificar específicamente el formulario de registro
    this.form = page.locator('form').filter({
      has: page.getByRole('button', { name: 'Sign Up' })
    });

    // Busca dentro del formulario el input que tenga el placeholder Phone Number
    this.phone = this.form.getByPlaceholder('Phone Number');

    // Busca dentro del formulario el input cuyo atributo name sea newemail
    this.email = this.form.locator('input[name="newemail"]');

    // Busca dentro del formulario el campo de texto con el rol textbox y nombre Username
    this.username = this.form.getByRole('textbox', { name: 'Username' });

    // Busca dentro del formulario el input que tenga el placeholder First Name
    this.firstName = this.form.getByPlaceholder('First Name');

    // Busca dentro del formulario el input que tenga el placeholder Last Name
    this.lastName = this.form.getByPlaceholder('Last Name');

    // Busca dentro del formulario el input con placeholder Password de forma exacta
    // exact true evita que se confunda con el campo Confirm Password
    this.password = this.form.getByPlaceholder('Password', { exact: true });

    // Busca dentro del formulario el campo de texto con el rol textbox y nombre Confirm Password
    this.confirmPassword = this.form.getByRole('textbox', { name: 'Confirm Password' });

    // Busca dentro del formulario el botón con el rol button y nombre Sign Up
    this.signUpButton = this.form.getByRole('button', { name: 'Sign Up' });

    // Busca en toda la página el elemento con la clase alert-danger, usado para mostrar errores
    this.alertDanger = this.page.locator('.alert-danger');
  }

  // Metodo que navega hacia la url de la pagina de registro
  async goto() {

    // Le indica a Playwright que navegue a la ruta especifica del formulario de Sign Up
    await this.page.goto('/public_html/public/index.php/SignUp');
  }

  // Metodo que llena el formulario con los datos recibidos
  // Recibe un objeto user con campos opcionales de tipo string
  async fillForm(user: {
    phone?: string;
    email?: string;
    username?: string;
    firstName?: string;
    lastName?: string;
    password?: string;
    confirmPassword?: string;
  }) {

    // Si se recibio un telefono, se llena el campo phone con ese valor
    if (user.phone) await this.phone.fill(user.phone);

    // Si se recibio un email, se llena el campo email con ese valor
    if (user.email) await this.email.fill(user.email);

    // Si se recibio un username, se llena el campo username con ese valor
    if (user.username) await this.username.fill(user.username);

    // Si se recibio un firstName, se llena el campo firstName con ese valor
    if (user.firstName) await this.firstName.fill(user.firstName);

    // Si se recibio un lastName, se llena el campo lastName con ese valor
    if (user.lastName) await this.lastName.fill(user.lastName);

    // Si se recibio un password, se llena el campo password con ese valor
    if (user.password) await this.password.fill(user.password);

    // Si se recibio un confirmPassword, se llena el campo confirmPassword con ese valor
    if (user.confirmPassword) await this.confirmPassword.fill(user.confirmPassword);
  }

  // Metodo que envia el formulario haciendo clic en el boton de Sign Up
  async submit() {

    // Hace clic sobre el boton signUpButton
    await this.signUpButton.click();
  }

  // Metodo que verifica si un campo del formulario es valido segun las reglas del navegador
  // Recibe un Locator del campo que se quiere validar
  // Retorna una Promise booleana, true si es valido y false si no lo es
  async isFieldValid(locator: Locator): Promise<boolean> {

    // Ejecuta codigo dentro del navegador para leer la propiedad validity.valid del elemento
    return locator.evaluate((el: HTMLInputElement) => el.validity.valid);
  }
}