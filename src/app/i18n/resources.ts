export const resources = {
  es: {
    translation: {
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
    },
  },
  en: {
    translation: {
      common: {
        brand: 'Ecommerce',
        language: 'Language',
        spanish: 'Spanish',
        english: 'English',
      },
      preferences: {
        switchToLight: 'Switch to light theme',
        switchToDark: 'Switch to dark theme',
      },
      brandPanel: {
        eyebrow: 'Shop at your own pace',
        title: 'Everything you need, all in one place.',
        description:
          'Discover products, organize your cart, and follow every order through a simple experience.',
        secure: 'Protected shopping',
        tracking: 'Orders always in view',
        cardTitle: 'Your order, no surprises',
        cardStatus: 'Ready to continue',
      },
      login: {
        eyebrow: 'Your account',
        title: 'Welcome back',
        subtitle: 'Sign in to continue shopping.',
        emailLabel: 'Email address',
        emailPlaceholder: 'name@example.com',
        passwordLabel: 'Password',
        passwordPlaceholder: 'Enter your password',
        showPassword: 'Show password',
        hidePassword: 'Hide password',
        submit: 'Sign in',
        submitting: 'Signing in…',
        noAccount: 'New to Ecommerce?',
        createAccount: 'Create account',
        accountPending: 'Registration will be available soon.',
        secureNote: 'Your sign-in is sent securely to the server.',
        errors: {
          emailRequired: 'Enter your email address.',
          emailInvalid: 'Enter a valid email address.',
          passwordRequired: 'Enter your password.',
          invalidCredentials: 'The email or password is incorrect.',
          connection:
            'We could not reach the server. Make sure the backend is running.',
          generic: 'We could not sign you in. Please try again.',
        },
      },
      session: {
        loading: 'Checking your session…',
        unavailableTitle: 'We could not verify your session',
        unavailableDescription:
          'The server did not respond. You can retry without signing in again.',
        retry: 'Try again',
        retrying: 'Checking…',
        signInAgain: 'Use another account',
        title: 'You are signed in',
        greeting: 'Hello, {{name}}',
        description:
          'Authentication is now connected. The catalog will be the next module.',
        role: 'Role',
        signOut: 'Sign out',
      },
    },
  },
} as const

export type SupportedLanguage = keyof typeof resources
