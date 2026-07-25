export type LoginField = 'email';

// Solo el email tiene una regla de FORMATO validable en frontend.
// El password de login no tiene "regla de complejidad" que probar aquí:
// solo nos interesa si el sistema lo rechaza cuando no coincide con el real.
export const loginFieldRules: Record<LoginField, { regex: RegExp; rule: string }> = {
  email: { regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, rule: 'Debe tener estructura usuario@dominio.tld, sin espacios' },
};

export const invalidEmailFormats: { value: string; description: string }[] = [
  { value: 'correo-sin-arroba', description: 'no tiene @' },
  { value: 'correo@sindominiovalido', description: 'no tiene dominio válido (.com/.net/etc)' },
  { value: 'correo con espacios@dominio.com', description: 'contiene espacios' },
];

// Reemplaza esto con credenciales reales que SÍ existen en el sistema
export const validCredentials = {
  email: 'pable2524@gmail.com',
  password: 'amanecer000#'
};


 export const invalidLoginCases = [
    { email: validCredentials.email, password: 'passwordIncorrecta999', description: 'email correcto, password incorrecto' },
    { email: 'noexiste@correo.com', password: validCredentials.password, description: 'email incorrecto, password correcto' },
    { email: 'noexiste@correo.com', password: 'passwordIncorrecta999', description: 'ambos incorrectos' },
  ];