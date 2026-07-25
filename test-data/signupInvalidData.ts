
export type Field = 'phone' | 'email' | 'username' | 'firstName' | 'lastName' | 'password';

// ============================================================
// REGLAS DE NEGOCIO POR CAMPO 
// Ajusta estos regex según las reglas reales confirmadas con tu equipo.
// ============================================================
export const fieldRules: Record<Field, { regex: RegExp; rule: string }> = {
  phone:      { regex: /^\d{8}$/, rule: 'Debe contener exactamente 8 dígitos numéricos' },
  email:      { regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, rule: 'Debe tener estructura usuario@dominio.tld, sin espacios' },
  username:   { regex: /^[a-zA-Z0-9_]{4,20}$/, rule: 'Solo letras, números y guion bajo, entre 4 y 20 caracteres' },
  firstName:  { regex: /^[a-zA-ZÁÉÍÓÚáéíóúñÑ\s]{2,30}$/, rule: 'Solo letras y espacios, entre 2 y 30 caracteres' },
  lastName:   { regex: /^[a-zA-ZÁÉÍÓÚáéíóúñÑ\s]{2,30}$/, rule: 'Solo letras y espacios, entre 2 y 30 caracteres' },
  password:   { regex: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[\W_]).{8,}$/, rule: 'Mínimo 8 caracteres, con letras, números y símbolo' },
};

// ============================================================
// VALORES INVÁLIDOS POR CAMPO, para probar uno a la vez
// ============================================================
export const invalidValuesByField: { field: Field; cases: { value: string; description: string }[] }[] = [
  {
    field: 'phone',
    cases: [
      { value: '!@#$%^&*', description: 'contiene símbolos' },
      { value: 'telefono-no-numero', description: 'contiene letras (debería aceptar solo números)' },
      { value: '79456235', description: 'contiene guiones' },
      
    ],
  },
  {
    field: 'email',
    cases: [
      { value: 'correo-sin-arroba', description: 'no tiene @' },
      { value: 'correo con espacios@dominio.com', description: 'contiene espacios' },
      { value: 'correo@gmail.com', description: 'no tiene dominio válido (falta .com/.net/etc)' },
      
    ],
  },
  {
    field: 'username',
    cases: [
      { value: 'el barbarro54 _ #S', description: 'contiene espacios' },
      { value: '!!!usuario!!!', description: 'contiene símbolos no alfanuméricos' },
      { value: 'Elexandre02', description: 'contiene espacios' },
      
    ],
  },
  {
    field: 'firstName',
    cases: [
      { value: 'Juan123', description: 'contiene números (debería aceptar solo letras)' },
      { value: 'fdsfdsf577d4fds', description: 'contiene símbolos' },
      { value: 'Aguilar', description: 'contiene símbolos' },
    ],
  },
  {
    field: 'lastName',
    cases: [
      { value: 'Vazsdfds4e4fe#}-{{.', description: 'contiene símbolos' },
      { value: 'Perez456', description: 'contiene números (debería aceptar solo letras)' },
      { value: 'Vazquez', description: 'contiene símbolos' },
    ],
  },
  {
    field: 'password',
    cases: [
      { value: '123', description: 'muy corta / sin complejidad' },
      { value: 'sololetras', description: 'sin números ni símbolos' },
    ],
  },
];

// ============================================================
// Datos base 100% válidos, usados como plantilla
// ============================================================
 const uniqueId = Date.now();

   export  const validUser = {
      phone: '76444578',
      email: `usuariodgq${uniqueId}@correo.com`,
      username: `usuarioValido${uniqueId}`,
      firstName: 'Amilcar',
      lastName: 'Campos',
      password: 'Password123!',
      confirmPassword: 'Password123!',
    };