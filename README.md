# 🏢 Intranet Corporativa OBP

Plataforma de intranet corporativa moderna construida con **Next.js 14**, **TypeScript**, **TailwindCSS** y **shadcn/ui**. Centraliza la comunicación interna, gestión documental, soporte técnico mediante tickets e información del empleado.

## ⚡ Inicio rápido

```bash
# Arrancar el servidor de desarrollo
npm.cmd run dev

# El servidor estará disponible en http://localhost:3000
# Para detenerlo, pulsa Ctrl+C en la terminal
```

> **Nota Windows / PowerShell**: Si `npm run dev` da error de política de ejecución, usa `npm.cmd run dev` en su lugar.
> Para solucionarlo permanentemente, ejecuta como administrador:
>
> ```powershell
> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```

## 🚀 Puesta en marcha

### Requisitos previos

- **Node.js** 18 o superior
- **npm** (incluido con Node.js)

### Instalación

```bash
# 1. Instalar las dependencias
npm install

# 2. El archivo .env.local ya está configurado con modo mock activado.
#    Si necesitas recrearlo, copia el ejemplo:
cp .env.example .env.local

# 3. Arrancar el servidor de desarrollo
npm run dev
```

### Acceder a la aplicación

Abre tu navegador en **[http://localhost:3000](http://localhost:3000)**

Se mostrará la pantalla de login. Selecciona un usuario mock para iniciar sesión con diferentes roles:

| Usuario         | Rol           | Departamento |
| --------------- | ------------- | ------------ |
| Carlos García   | Administrador | Tecnología   |
| María Fernández | Responsable   | RRHH         |
| Javier Martínez | Empleado      | Tecnología   |

## 📁 Estructura del proyecto

```
src/
├── app/                        # Rutas de Next.js (App Router)
│   ├── login/                  # Página de inicio de sesión
│   ├── dashboard/              # Panel principal con widgets
│   ├── perfil/                 # Perfil del usuario
│   ├── tickets/                # Sistema de tickets de soporte
│   ├── chat/                   # Chat interno
│   ├── directorio/             # Directorio de empleados
│   ├── documentos/             # Gestión documental
│   ├── calendario/             # Calendario corporativo
│   ├── nominas/                # Consulta de nóminas
│   ├── horarios/               # Horarios laborales
│   ├── vacaciones/             # Solicitud de vacaciones
│   └── configuracion/          # Panel de administración
├── components/
│   ├── ui/                     # Componentes primitivos (botones, inputs, etc.)
│   ├── shared/                 # Componentes reutilizables de negocio
│   └── layout/                 # Sidebar, TopBar, AppShell
├── hooks/                      # Custom hooks (useAuth, usePermission, etc.)
├── services/
│   ├── interfaces/             # Contratos de servicio (interfaces TypeScript)
│   └── mock/                   # Implementaciones con datos ficticios
├── stores/                     # Stores de Zustand (estado global)
├── types/                      # Tipos de dominio TypeScript
├── lib/                        # Utilidades, constantes, fábrica de servicios
└── config/
    └── mock-data/              # Datos de prueba organizados por entidad
```

## 🏗️ Arquitectura

### Patrón Repositorio (Servicios)

La aplicación usa un **patrón repositorio** que separa la lógica de datos de la interfaz de usuario:

1. **Interfaces** (`services/interfaces/`) — Definen el contrato de cada servicio
2. **Implementación mock** (`services/mock/`) — Datos ficticios para desarrollo
3. **Fábrica** (`lib/serviceFactory.ts`) — Devuelve la implementación según la variable de entorno

Para migrar a Supabase en el futuro, solo necesitas crear las implementaciones en `services/supabase/` y cambiar `NEXT_PUBLIC_USE_MOCK=false`.

### Stack tecnológico

| Capa           | Tecnología                 |
| -------------- | -------------------------- |
| Framework      | Next.js 14 (App Router)    |
| Lenguaje       | TypeScript (modo estricto) |
| Estilos        | TailwindCSS 3              |
| Componentes    | shadcn/ui (Radix UI)       |
| Estado global  | Zustand                    |
| Formularios    | React Hook Form + Zod      |
| Animaciones    | Framer Motion              |
| Iconos         | Lucide React               |
| Notificaciones | Sonner (toasts)            |
| Modo oscuro    | next-themes                |

## 📝 Scripts disponibles

| Comando         | Descripción                                                |
| --------------- | ---------------------------------------------------------- |
| `npm run dev`   | Arranca el servidor de desarrollo en http://localhost:3000 |
| `npm run build` | Genera la build de producción                              |
| `npm run start` | Arranca el servidor de producción                          |
| `npm run lint`  | Ejecuta el linter (ESLint)                                 |

## 🔐 Variables de entorno

Ver `.env.example` para la referencia completa.

| Variable               | Descripción                             | Valor por defecto       |
| ---------------------- | --------------------------------------- | ----------------------- |
| `NEXT_PUBLIC_USE_MOCK` | Activa el modo mock con datos ficticios | `true`                  |
| `NEXT_PUBLIC_APP_URL`  | URL base de la aplicación               | `http://localhost:3000` |

## 📄 Licencia

Uso interno — Confidencial.
