import { test, expect } from '@playwright/test';
import { SignupPage } from '../../pages/SignupPage';


test('TC-002 - Registrar usuario correctamente', async ({ page }) => {

  const signup = new SignupPage(page);

  const timestamp = Date.now();

  const user = {
    phone: '77-fgf4541',
    email: `bryan${timestamp}@gmail.com`,
    username: `bryan${timestamp}`,
    firstName: 'Bryan',
    lastName: 'Guzman',
    password: 'Password123!',
    confirmPassword: 'Password123!',
  };

  console.log('Usuario creado:', user);

  // Abrir página Sign Up
  await signup.goto();

  // Registrar usuario
  await signup.register(user);

  // Validar resultado del registro
  await expect(page).toHaveURL('https://testing.geekqa.net/public_html/public/index.php');
  

});

