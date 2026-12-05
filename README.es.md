# Adogtame Care Frontend

[English](README.md) | **Español**

Adogtame Care es una aplicación de gestión del cuidado de mascotas que ayuda a sus
dueños y colaboradores de confianza a administrar los cuidados diarios, la
información de salud y las rutinas de sus mascotas.

Este repositorio contiene el frontend web. Consume la API REST del
[Adogtame Care Backend](https://github.com/Erick-Hernandez-Ortega/adogtame-care-backend)
(NestJS), responsable de las reglas de negocio, la persistencia, la autenticación
y la autorización.

También es un proyecto de aprendizaje de ingeniería de software: la arquitectura,
la mantenibilidad, las pruebas y la accesibilidad importan tanto como las
funcionalidades.

## Funcionalidades

| Área               | Qué se puede hacer                                                                              |
| ------------------ | ----------------------------------------------------------------------------------------------- |
| Sitio público      | Portada con metadatos para buscadores y redes sociales                                          |
| Cuenta             | Registrarse, iniciar y cerrar sesión, con un área privada protegida                             |
| Panel principal    | Resumen de tus mascotas, los cuidados pendientes de hoy y las próximas vacunas                  |
| Mascotas           | Registrarlas, editarlas, archivarlas, restaurarlas y buscarlas                                  |
| Colaboración       | Invitar colaboradores con un enlace, hacerlos dueños, quitarlos o salir de una mascota          |
| Salud              | Peso (con gráfica), vacunas, medicamentos, alergias, condiciones médicas y visitas veterinarias |
| Cuidados           | Rutinas, marcarlas como hechas, historial y cumplimiento en un periodo                          |
| Todas las mascotas | Secciones de salud y cuidados, y un calendario de los próximos días                             |

La interfaz está disponible en inglés y español.

## Lo que sigue

El proyecto sigue evolucionando y todo lo anterior se puede mejorar. Algunas
ideas, no compromisos:

- Fotos de las mascotas.
- Recordatorios y notificaciones.
- Recuperación de contraseña y nombre de usuario en la cuenta.
- Enviar las invitaciones por correo y listar las pendientes.
- Borrar rutinas y corregir lo marcado como hecho.
- Una demo pública y capturas de pantalla.

La mayoría requiere que antes crezca el backend.

## Stack tecnológico

- [TanStack Start](https://tanstack.com/start) (SSR) con TanStack Router, TanStack Query y React 19
- TypeScript en modo estricto
- Tailwind CSS 4 y primitivos de shadcn/ui (Base UI)
- Zod para validación y Varlock para variables de entorno
- Paraglide JS para internacionalización
- Vitest y Testing Library para pruebas
- Biome para lint y formato
- Bun como gestor de paquetes

## Primeros pasos

Requisitos: Bun 1.4 o superior y una instancia del backend en ejecución (consulta
su README; por defecto escucha en `http://localhost:3000`).

```bash
bun install
echo "API_URL=http://localhost:3000" > .env   # solo la primera vez
bun run dev
```

La aplicación corre en [http://localhost:3001](http://localhost:3001).

## Scripts

| Comando                | Descripción                                             |
| ---------------------- | ------------------------------------------------------- |
| `bun run dev`          | Inicia el servidor de desarrollo.                       |
| `bun run build`        | Genera el build de producción.                          |
| `bun run serve`        | Previsualiza el build de producción.                    |
| `bun run check-types`  | Construye la app y ejecuta el compilador de TypeScript. |
| `bun run test`         | Ejecuta las pruebas una vez con Vitest.                 |
| `bun run test:watch`   | Ejecuta las pruebas en modo observación.                |
| `bun run test:e2e`     | Ejecuta las pruebas de navegador con Playwright.        |
| `bun run lint`         | Ejecuta Biome sin modificar archivos.                   |
| `bun run check`        | Ejecuta Biome y aplica correcciones seguras y formato.  |
| `bun run env:generate` | Regenera `src/env.ts` a partir de `.env.schema`.        |

## Pruebas de navegador

Playwright recorre los flujos principales en el Chrome instalado en el sistema,
contra un backend local real. Levantan su propia copia de la app en el puerto 3101.

El backend limita las peticiones y las pruebas superan sus valores por defecto.
Levanta para ellas una instancia aparte, con límites más altos:

```bash
# en el backend, después de compilarlo
PORT=3100 THROTTLE_LIMIT=100000 AUTH_THROTTLE_LIMIT=10000 \
    LOGIN_ACCOUNT_THROTTLE_LIMIT=10000 pnpm start:prod

# aquí
API_URL=http://localhost:3100 bun run test:e2e
```

Dejan cuentas `e2e-…@example.test` y sus datos en la base de ese backend, y se
niegan a correr contra uno que no sea local.

## Integración continua

GitHub Actions ejecuta dos trabajos en cada push a `main`
([workflow](.github/workflows/ci.yml)): `lint`, `check-types` y `test`; y las
pruebas de navegador, contra el `main` más reciente del backend con un PostgreSQL
desechable. Ambos usan máquinas estándar sin cachés ni artefactos, gratuitas en
repositorios públicos.

## Estructura del proyecto

```text
src/
├── app/          # Composición: router, rutas, layouts, providers
├── features/     # Capacidades de negocio
└── shared/       # Primitivos de UI, utilidades, estilos e infraestructura reutilizables
```

## Variables de entorno

Las variables se declaran en `.env.schema` y se definen en `.env`, que nunca se
versiona. Varlock las valida al iniciar o construir la aplicación y se detiene con
un mensaje que nombra cada variable faltante o inválida. También genera
`src/env.ts`. `SITE_URL` vale `http://localhost:3001` por defecto. Se usa en las
URL canónicas, las vistas previas en redes, `robots.txt` y el sitemap, así que
fija el dominio real al construir y ejecutar en producción.

| Variable   | Regla                                       |
| ---------- | ------------------------------------------- |
| `NODE_ENV` | `development`, `test` o `production`        |
| `API_URL`  | URL `http` o `https` de la API, obligatoria |
| `SITE_URL` | URL pública de la app; fíjala en prod       |

## Idiomas

Inglés (por defecto) y español. Los mensajes viven en `messages/en.json` y
`messages/es.json`. En la primera visita se usa el idioma del navegador y la
elección se guarda en una cookie. El build requiere acceso a la red, porque
Paraglide descarga su plugin de formato de mensajes.

## Componentes de UI

Los primitivos de shadcn/ui viven sin modificaciones en `src/shared/ui`. La
aplicación usa los wrappers de `src/shared/adogtame-care-ui`, donde va toda la
personalización. Consulta [Componentes de UI](docs/ui-components.md).

## Documentación

La documentación técnica está en inglés.

- [Arquitectura](docs/architecture.md)
- [Componentes de UI](docs/ui-components.md)
- [Diseño](docs/design/README.md)
- [Estándares de código y commits](docs/coding-standards.md)
- [Integración con el backend](docs/api-integration.md)
- [Lo que el frontend necesita del backend](docs/backend-gaps.md)
- [Documentación por módulo](docs/modules/README.md)
- [Instrucciones para agentes de IA](AGENTS.md)
