import { test, expect } from '@playwright/test';
import { SignupPage } from '../../pages/SignupPage';

test('TC-001 - Verificar que la página Sign Up cargue correctamente', async ({ page }) => {

  const signup = new SignupPage(page);

  await signup.goto();

  await expect(page).toHaveURL(/SignUp/);

  await expect(
    page.getByRole('heading', { name: 'Sign Up' })
  ).toBeVisible();

  await expect(signup.form).toBeVisible();
  await expect(signup.phone).toBeVisible();
  await expect(signup.email).toBeVisible();
  await expect(signup.username).toBeVisible();
  await expect(signup.firstName).toBeVisible();
  await expect(signup.lastName).toBeVisible();
  await expect(signup.password).toBeVisible();
  await expect(signup.confirmPassword).toBeVisible();
  await expect(signup.signUpButton).toBeVisible();
});