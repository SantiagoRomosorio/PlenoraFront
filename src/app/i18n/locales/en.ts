import type { TranslationResource } from './es'

export const enTranslation = {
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
} as const satisfies TranslationResource
