// Se importan los tipos Page y Locator desde la libreria de Playwright para pruebas
import { Page, Locator } from '@playwright/test';

// Se define la clase LoginPage que representa la pagina de inicio de sesion del sitio
// Esta clase agrupa todos los elementos y acciones relacionados con el formulario de Login
export class LoginPage {

    // Guarda la referencia a la pagina de Playwright con la que se va a interactuar
    readonly page: Page;

    // Declaracion del localizador que representa el formulario completo de login
    readonly form: Locator;

    // Declaracion del localizador para el campo de email
    readonly email: Locator;

    // Declaracion del localizador para el campo de password
    readonly password: Locator;

    // Declaracion del localizador para el boton de enviar el formulario (Login)
    readonly loginButton: Locator;

    // Declaracion del localizador para el mensaje de error de credenciales invalidas
    // Se aclara que es un mensaje de texto real, no una alerta generica de estilo alert-danger
    readonly errorMessage: Locator; // mensaje de texto real, no alerta

    // Constructor de la clase, recibe la instancia de la pagina de Playwright
    constructor(page: Page) {

        // Asigna la pagina recibida a la propiedad interna this.page
        this.page = page;

        // Busca un elemento form en la pagina que contenga un boton con el texto Login
        // Esto permite identificar especificamente el formulario de inicio de sesion
        this.form = page.locator('form')
            .filter({ has: page.getByRole('button', { name: 'Login' }) });

        // Busca dentro del formulario el elemento cuyo id sea email
        this.email = this.form.locator('#email');

        // Busca dentro del formulario el elemento cuyo id sea password
        this.password = this.form.locator('#password');

        // Busca dentro del formulario el boton con el rol button y nombre Login
        this.loginButton = this.form.getByRole('button', { name: 'Login' });

        // Busca en toda la pagina un texto que coincida con la frase de error de credenciales
        // La expresion regular usa la bandera i para ignorar mayusculas y minusculas
        this.errorMessage = page.getByText(/These credentials do not match our records/i);
    }

    // Metodo que navega hacia la url de la pagina
    async goto() {

    // Le indica a Playwright que navegue a la ruta especifica del formulario de Sign Up
    await this.page.goto('/public_html/public/index.php/SignUp');
  }
    // Metodo que realiza el inicio de sesion completo
    // Recibe el email y el password como parametros de tipo string
    async login(email: string, password: string) {

        // Llena el campo email con el valor recibido
        await this.email.fill(email);

        // Llena el campo password con el valor recibido
        await this.password.fill(password);

        // Hace clic en el boton de login para enviar el formulario
        await this.loginButton.click();
    }

    // Metodo que verifica si un campo del formulario es valido segun las reglas del navegador
    // Recibe un Locator del campo que se quiere validar
    // Retorna una Promise booleana, true si es valido y false si no lo es
    async isFieldValid(locator: Locator): Promise<boolean> {

        // Ejecuta codigo dentro del navegador para leer la propiedad validity.valid del elemento
        return locator.evaluate((el: HTMLInputElement) => el.validity.valid);
    }
}