import { test, expect } from '@playwright/test';
import { SignupPage } from '../../pages/SignupPage';

test('TC-003 - Validar registro con correo inválido', async ({ page }) => {

  const signup = new SignupPage(page);

  const user = {
    phone: '77778888',
    email: 'correo_invalido',
    username: `user${Date.now()}`,
    firstName: 'Gerardo',
    lastName: 'Campos',
    password: 'Password123!',
    confirmPassword: 'Password123!'
  };


  await signup.goto();

  await signup.fillForm(user);

  const emailValid = await signup.email.evaluate(
    (element: HTMLInputElement) => element.validity.valid
  );

  expect(emailValid).toBe(false);


  await signup.submit();


  await expect(page).toHaveURL(/SignUp/);

});