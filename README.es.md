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

## Estado

Configuración inicial. Existen la aplicación base y la documentación del proyecto;
todavía no se ha implementado ningún área funcional.

## Funcionalidad planeada

| Área                | Capacidades                                                                      |
| ------------------- | -------------------------------------------------------------------------------- |
| Identidad           | Registro, inicio de sesión, manejo de sesión, áreas protegidas                   |
| Gestión de mascotas | Mascotas, perfiles, dueños y colaboradores, invitaciones, mascotas archivadas    |
| Salud               | Peso, vacunas, alergias, condiciones médicas, medicamentos, visitas veterinarias |
| Cuidados            | Rutinas, actividades, registro de cumplimiento, historial, resúmenes             |

## Stack tecnológico

- [TanStack Start](https://tanstack.com/start) (SSR) con TanStack Router y React 19
- TypeScript en modo estricto
- Tailwind CSS 4 y primitivos de shadcn/ui (Base UI)
- Zod para validación y Varlock para variables de entorno
- Biome para lint y formato
- Bun como gestor de paquetes

## Primeros pasos

Requisitos: Bun 1.4 o superior y una instancia del backend en ejecución (consulta
su README; por defecto escucha en `http://localhost:3000`).

```bash
bun install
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
| `bun run lint`         | Ejecuta Biome sin modificar archivos.                   |
| `bun run check`        | Ejecuta Biome y aplica correcciones seguras y formato.  |
| `bun run env:generate` | Regenera `src/env.ts` a partir de `.env.schema`.        |

## Estructura del proyecto

```text
src/
├── app/          # Composición: router, rutas, layouts, providers
├── features/     # Capacidades de negocio (se crean conforme se implementan)
└── shared/       # Primitivos de UI, utilidades, estilos e infraestructura reutilizables
```

## Variables de entorno

Las variables se declaran en `.env.schema`. Varlock las valida y genera
`src/env.ts` durante la instalación. El esquema se versiona; los archivos `.env`
nunca.

## Primitivos de UI

Los componentes de shadcn/ui viven en `src/shared/ui`. Para agregar más:

```bash
bunx shadcn@latest add dialog table
```

## Documentación

La documentación técnica está en inglés.

- [Arquitectura](docs/architecture.md)
- [Estándares de código y commits](docs/coding-standards.md)
- [Integración con el backend](docs/api-integration.md)
- [Documentación por módulo](docs/modules/README.md)
- [Instrucciones para agentes de IA](AGENTS.md)
