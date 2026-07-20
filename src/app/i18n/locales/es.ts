export const esTranslation = {
  common: {
    brand: 'Ecommerce',
    language: 'Idioma',
    spanish: 'Español',
    english: 'Inglés',
  },
  preferences: {
    switchToLight: 'Cambiar a tema claro',
    switchToDark: 'Cambiar a tema oscuro',
  },
  brandPanel: {
    eyebrow: 'Compra a tu ritmo',
    title: 'Todo lo que buscas, en un solo lugar.',
    description:
      'Descubre productos, organiza tu carrito y sigue cada pedido desde una experiencia simple.',
    secure: 'Compra protegida',
    tracking: 'Pedidos siempre a la vista',
    cardTitle: 'Tu pedido, sin sorpresas',
    cardStatus: 'Listo para continuar',
  },
  login: {
    eyebrow: 'Tu cuenta',
    title: 'Bienvenido de nuevo',
    subtitle: 'Ingresa para continuar con tus compras.',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'nombre@correo.com',
    passwordLabel: 'Contraseña',
    passwordPlaceholder: 'Ingresa tu contraseña',
    showPassword: 'Mostrar contraseña',
    hidePassword: 'Ocultar contraseña',
    submit: 'Iniciar sesión',
    submitting: 'Ingresando…',
    noAccount: '¿Aún no tienes cuenta?',
    createAccount: 'Crear cuenta',
    accountPending: 'El registro estará disponible próximamente.',
    secureNote: 'Tu acceso viaja de forma segura hasta el servidor.',
    errors: {
      emailRequired: 'Escribe tu correo electrónico.',
      emailInvalid: 'Escribe un correo electrónico válido.',
      passwordRequired: 'Escribe tu contraseña.',
      invalidCredentials: 'El correo o la contraseña no son correctos.',
      connection:
        'No pudimos conectar con el servidor. Revisa que el backend esté activo.',
      generic: 'No pudimos iniciar sesión. Inténtalo nuevamente.',
    },
  },
  session: {
    loading: 'Comprobando tu sesión…',
    unavailableTitle: 'No pudimos comprobar tu sesión',
    unavailableDescription:
      'El servidor no respondió. Puedes volver a intentarlo sin iniciar sesión de nuevo.',
    retry: 'Volver a intentar',
    retrying: 'Comprobando…',
    signInAgain: 'Iniciar con otra cuenta',
    title: 'Inicio de sesión correcto',
    greeting: 'Hola, {{name}}',
    description:
      'La autenticación ya está conectada. El catálogo será el siguiente módulo.',
    role: 'Rol',
    signOut: 'Cerrar sesión',
  },
} as const

type TranslationShape<T> = {
  [Key in keyof T]: T[Key] extends string
    ? string
    : TranslationShape<T[Key]>
}

export type TranslationResource = TranslationShape<typeof esTranslation>
