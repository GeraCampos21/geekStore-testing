import { Page, Locator } from '@playwright/test';

export class SignupPage {

  readonly page: Page;

  readonly form: Locator;
  readonly phone: Locator;
  readonly email: Locator;
  readonly username: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly signUpButton: Locator;


  constructor(page: Page) {

    this.page = page;

    this.form = page.locator('form')
      .filter({
        has: page.getByRole('button', { name: 'Sign Up' })
      });

    this.phone = this.form.getByPlaceholder('Phone Number');

    this.email = this.form.locator(
      'input[name="newemail"]'
    );

    this.username = this.form.getByRole(
      'textbox',
      { name: 'Username' }
    );

    this.firstName = this.form.getByPlaceholder(
      'First Name'
    );

    this.lastName = this.form.getByPlaceholder(
      'Last Name'
    );

    this.password = this.form.getByPlaceholder(
      'Password',
      { exact: true }
    );

    this.confirmPassword = this.form.getByRole(
      'textbox',
      { name: 'Confirm Password' }
    );

    this.signUpButton = this.form.getByRole(
      'button',
      { name: 'Sign Up' }
    );

  }


  async goto() {

    await this.page.goto(
      '/public_html/public/index.php/SignUp'
    );

  }


  async register(user: {
    phone: string;
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    password: string;
  }) {


    await this.phone.fill(user.phone);

    await this.email.fill(user.email);

    await this.username.fill(user.username);

    await this.firstName.fill(user.firstName);

    await this.lastName.fill(user.lastName);

    await this.password.fill(user.password);

    await this.confirmPassword.fill(user.password);


    await Promise.all([
      this.page.waitForLoadState('networkidle'),
      this.signUpButton.click()
    ]);

  }

}