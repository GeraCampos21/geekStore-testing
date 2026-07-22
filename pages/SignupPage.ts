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

  async fillForm(user: {
  phone?: string;
  email?: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  password?: string;
  confirmPassword?: string;
}) {

  if (user.phone !== undefined)
    await this.phone.fill(user.phone);

  if (user.email !== undefined)
    await this.email.fill(user.email);

  if (user.username !== undefined)
    await this.username.fill(user.username);

  if (user.firstName !== undefined)
    await this.firstName.fill(user.firstName);

  if (user.lastName !== undefined)
    await this.lastName.fill(user.lastName);

  if (user.password !== undefined)
    await this.password.fill(user.password);

  if (user.confirmPassword !== undefined)
    await this.confirmPassword.fill(user.confirmPassword);

}


  async submit() {
  await this.signUpButton.click();
}


  async register(user: {
  phone: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  password: string;
  confirmPassword: string;
}) {

  await this.fillForm({
    phone: user.phone,
    email: user.email,
    username: user.username,
    firstName: user.firstName,
    lastName: user.lastName,
    password: user.password,
    confirmPassword: user.confirmPassword
});

  await this.submit();

}


  }

