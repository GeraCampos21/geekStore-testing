import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;

    readonly form: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.form = page.locator('form')
            .filter({
                has: page.getByRole('button', { name: 'Login' })
            });

        this.email = this.form.locator('#email');

        this.password = this.form.locator('#password');

        this.loginButton = this.form.getByRole(
            'button',
            { name: 'Login' }
        );

    }

  async goto() {

    await this.page.goto(
      '/public_html/public/index.php/SignUp'
    );

    // Cambiar al formulario Login
    await this.page.getByRole('heading', { name: 'Login' }).click();

  }

    async login(email: string, password: string) {

        await this.email.fill(email);

        await this.password.fill(password);

        await this.loginButton.click();

    }

}