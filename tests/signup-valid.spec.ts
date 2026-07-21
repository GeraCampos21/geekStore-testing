import { test, expect } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';

test('TC-002 - Registrar usuario correctamente', async ({ page }) => {

  const signup = new SignupPage(page);

  const timestamp = Date.now();

  const user = {
    phone: '77778888',
    email: `gera${timestamp}@gmail.com`,
    username: `gera${timestamp}`,
    firstName: 'Gerardo',
    lastName: 'Campos',
    password: 'Password123!'
  };

  console.log('Usuario creado:', user);

  // Abrir página Sign Up
  await signup.goto();

  // Registrar usuario
  await signup.register(user);

  // Validar resultado del registro
  await expect(page).toHaveURL('https://testing.geekqa.net/public_html/public/index.php');

});

// Aquí validaremos el resultado esperado