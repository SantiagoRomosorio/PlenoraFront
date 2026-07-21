export const esTranslation = {
  common: {
    brand: 'Plenora',
    language: 'Idioma',
    spanish: 'Español',
    english: 'Inglés',
    signOut: 'Cerrar sesión',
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
  catalog: {
    eyebrow: 'Catálogo',
    title: 'Encuentra algo para ti',
    subtitle:
      'Explora los productos disponibles y descubre tu próximo favorito.',
    greeting: 'Hola, {{name}}',
    accountFallback: 'Mi cuenta',
    accountMenuLabel: 'Abrir menú de {{name}}',
    accountActions: 'Acciones de la cuenta',
    settings: 'Configuración',
    settingsPending: 'Próximamente',
    searchLabel: 'Buscar productos',
    searchPlaceholder: 'Buscar por nombre, marca o categoría',
    sortLabel: 'Ordenar productos',
    sortName: 'Nombre',
    sortPriceAsc: 'Precio: menor a mayor',
    sortPriceDesc: 'Precio: mayor a menor',
    results_one: '{{count}} producto',
    results_other: '{{count}} productos',
    loading: 'Cargando catálogo…',
    errorTitle: 'No pudimos cargar el catálogo',
    errorDescription:
      'Revisa la conexión con el servidor y vuelve a intentarlo.',
    forbiddenTitle: 'Tu cuenta no tiene acceso al catálogo',
    forbiddenDescription:
      'La sesión es válida, pero no incluye el permiso de lectura del catálogo.',
    retry: 'Volver a intentar',
    emptyTitle: 'El catálogo está vacío',
    emptyDescription: 'Los productos aparecerán aquí cuando estén disponibles.',
    noResultsTitle: 'No encontramos coincidencias',
    noResultsDescription: 'Prueba con otro nombre, marca o categoría.',
    clearSearch: 'Limpiar búsqueda',
    noDescription: 'Sin descripción disponible.',
    inStock_one: '{{count}} disponible',
    inStock_other: '{{count}} disponibles',
    outOfStock: 'Agotado',
  },
  cart: {
    add: 'Agregar al carrito',
    adding: 'Agregando…',
    addAnother: 'Agregar otro',
    inCart_one: '{{count}} en tu carrito',
    inCart_other: '{{count}} en tu carrito',
    addError: 'No pudimos agregar este producto.',
  },
  session: {
    loading: 'Comprobando tu sesión…',
    unavailableTitle: 'No pudimos comprobar tu sesión',
    unavailableDescription:
      'El servidor no respondió. Puedes volver a intentarlo sin iniciar sesión de nuevo.',
    retry: 'Volver a intentar',
    retrying: 'Comprobando…',
    signInAgain: 'Iniciar con otra cuenta',
  },
} as const

type TranslationShape<T> = {
  [Key in keyof T]: T[Key] extends string
    ? string
    : TranslationShape<T[Key]>
}

export type TranslationResource = TranslationShape<typeof esTranslation>
