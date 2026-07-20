# Ecommerce Simulation Front

Frontend modular para Ecommerce Simulation, construido con React, TypeScript y
Vite.

## Requisitos

- Node.js 24 LTS
- pnpm 11
- API Gateway del backend disponible en `http://localhost:8080`

## Desarrollo local

```bash
pnpm install
pnpm dev
```

La aplicación queda disponible en `http://localhost:5173`. Vite redirige las
peticiones `/api` hacia el Gateway para evitar acoplar el frontend a los puertos
internos de cada microservicio.

Para cambiar la ruta base de la API, copia `.env.example` a `.env.local` y
ajusta `VITE_API_BASE_URL`.

## Comandos

```bash
pnpm lint       # análisis estático
pnpm test       # pruebas automatizadas
pnpm build      # compilación de producción
pnpm check      # lint + tests + build
pnpm audit      # vulnerabilidades conocidas
```

## Organización

```text
src/
├── app/       # providers, router, tema, traducciones y estilos globales
├── features/  # módulos funcionales independientes
└── shared/    # API base y componentes realmente reutilizables
```

El primer corte vertical está en `features/auth` e incluye:

- Login conectado a `POST /api/auth/login`.
- Carga del usuario mediante `GET /api/users/me`.
- Sesión temporal en `sessionStorage`.
- Ruta protegida y cierre de sesión local.
- Tema claro y oscuro.
- Traducciones en español e inglés, preparadas para agregar más idiomas.

