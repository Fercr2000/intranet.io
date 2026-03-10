# Intranet Corporativa — Documento de Requerimientos Técnicos v1.0

> **Clasificación:** Confidencial | Uso interno  
> **Stack:** React · Next.js · TypeScript · TailwindCSS · Supabase  
> **Versión:** 1.0 — 2025

---

## Índice

1. [Resumen Ejecutivo](#1-resumen-ejecutivo)
2. [Stack Tecnológico](#2-stack-tecnológico)
3. [Arquitectura de la Aplicación](#3-arquitectura-de-la-aplicación)
4. [Módulos de la Aplicación](#4-módulos-de-la-aplicación)
5. [Modelo de Datos](#5-modelo-de-datos)
6. [Diseño UI/UX](#6-diseño-uiux)
7. [Sistema de Notificaciones](#7-sistema-de-notificaciones)
8. [Buenas Prácticas de Desarrollo](#8-buenas-prácticas-de-desarrollo)
9. [Guía de Migración: Mock → Supabase](#9-guía-de-migración-mock--supabase)
10. [Estimación y Fases de Entrega](#10-estimación-y-fases-de-entrega)

---

## 1. Resumen Ejecutivo

Este documento define de manera completa y técnica los requerimientos para el diseño, desarrollo y despliegue de una **Intranet Corporativa Moderna**. La plataforma centraliza la comunicación interna, la gestión documental, el soporte técnico mediante tickets y la información del empleado, dentro de una arquitectura segura, escalable y fácil de mantener.

### Filosofía de desarrollo

| Principio                            | Descripción                                                                  |
| ------------------------------------ | ---------------------------------------------------------------------------- |
| **Versión 1.0 — Modo Mock**          | Completamente funcional con datos de prueba, desconectada del backend real.  |
| **Capa de abstracción de servicios** | Cambiar de mock a Supabase real tocando únicamente los archivos de servicio. |
| **Primero el contrato**              | Los tipos TypeScript se definen antes de implementar cualquier pantalla.     |
| **Mobile-first**                     | Diseño responsive, accesible (WCAG AA) y con soporte nativo de modo oscuro.  |

### Objetivos principales

1. Centralizar la comunicación y la información de los empleados.
2. Gestionar incidencias internas mediante un sistema de tickets.
3. Ofrecer un repositorio documental corporativo con control de acceso.
4. Permitir la consulta de horarios, nóminas y vacaciones de forma segura.
5. Escalar sin fricción hacia una arquitectura en producción con Supabase.

---

## 2. Stack Tecnológico

| Capa             | Tecnología                                         |
| ---------------- | -------------------------------------------------- |
| Frontend         | React 18 + Next.js 14 (App Router)                 |
| Lenguaje         | TypeScript 5 — tipado estricto en todo el proyecto |
| Estilos          | TailwindCSS 3 + CSS Variables para theming         |
| Componentes UI   | shadcn/ui (Radix UI + Tailwind)                    |
| Estado global    | Zustand (ligero, sin boilerplate)                  |
| Formularios      | React Hook Form + Zod (validación con schemas)     |
| Peticiones async | TanStack Query v5 (caché, loading, error states)   |
| Backend (futuro) | Supabase (Auth, DB, Storage, Realtime)             |
| Base de datos    | PostgreSQL gestionado por Supabase                 |
| Linting          | ESLint + Prettier + Husky (pre-commit hooks)       |
| Testing          | Vitest + Testing Library + Playwright (e2e)        |
| CI/CD            | GitHub Actions → Vercel o self-hosted              |

> **✅ Buena práctica — Tipado estricto**
>
> - Activar `strict: true` en `tsconfig.json` desde el primer día.
> - Ninguna variable puede ser `any`. Usar `unknown` cuando el tipo sea incierto y narrowear explícitamente.
> - Generar tipos automáticamente desde el schema de Supabase con: `supabase gen types typescript`.
> - Los tipos de dominio van en `/src/types/*.ts` y se exportan desde un barrel `/src/types/index.ts`.

---

## 3. Arquitectura de la Aplicación

### Estructura de directorios

```
src/
├── app/                        # Rutas de Next.js App Router
├── components/
│   ├── ui/                     # Componentes primitivos (shadcn/ui)
│   ├── shared/                 # Componentes reutilizables de negocio
│   └── [feature]/              # Componentes específicos de cada módulo
├── hooks/                      # Custom hooks globales y por feature
├── services/
│   ├── mock/                   # Implementaciones con datos de prueba
│   ├── supabase/               # Implementaciones reales (futuro)
│   └── interfaces/             # Contratos (interfaces TypeScript)
├── stores/                     # Stores de Zustand
├── types/                      # Tipos globales de dominio
├── lib/
│   ├── supabase.ts             # Cliente Supabase (mock o real según ENV)
│   ├── constants.ts            # Constantes globales
│   └── utils.ts                # Funciones utilitarias puras
└── config/
    └── mock-data/              # Datos de prueba organizados por entidad
```

### Capa de servicios — Patrón Repositorio

La clave para desconectar mock de producción es definir una **interfaz de servicio** e implementarla dos veces: una con datos estáticos (mock) y otra con Supabase. La aplicación solo depende de la interfaz.

```typescript
// src/services/interfaces/IUserService.ts
export interface IUserService {
  getAll(): Promise<User[]>;
  getById(id: string): Promise<User | null>;
  update(id: string, data: Partial<User>): Promise<User>;
}

// src/services/mock/UserServiceMock.ts
export class UserServiceMock implements IUserService {
  async getAll(): Promise<User[]> {
    return mockUsers; // datos de /config/mock-data/users.ts
  }
  // ...
}

// src/services/supabase/UserServiceSupabase.ts  (para v2)
export class UserServiceSupabase implements IUserService {
  async getAll(): Promise<User[]> {
    const { data } = await supabase.from("usuarios").select("*");
    return data ?? [];
  }
}

// src/lib/serviceFactory.ts — el único cambio necesario al migrar
const isMock = process.env.NEXT_PUBLIC_USE_MOCK === "true";
export const userService: IUserService = isMock
  ? new UserServiceMock()
  : new UserServiceSupabase();
```

> **⚠️ Buena práctica — Variables de entorno**
>
> - Usar `NEXT_PUBLIC_USE_MOCK=true` en `.env.local` durante desarrollo.
> - Cambiar a `NEXT_PUBLIC_USE_MOCK=false` en producción para activar Supabase.
> - Nunca hardcodear la URL ni la anon key de Supabase en el código.
> - Incluir `.env.example` con todas las variables (sin valores reales) como referencia.

---

## 4. Módulos de la Aplicación

### Módulo 1 — Autenticación y Sesión

| Campo             | Detalle                                                                              |
| ----------------- | ------------------------------------------------------------------------------------ |
| Rutas             | `/login`, `/logout`                                                                  |
| Descripción       | Control de acceso. En mock usa un store local. En producción: Supabase Auth con JWT. |
| Roles             | `empleado` · `responsable` · `administrador`                                         |
| Protección        | Middleware de Next.js verifica sesión en todas las rutas privadas.                   |
| Sesión persistida | En mock: `localStorage`. En prod: cookies `httpOnly` gestionadas por Supabase Auth.  |

> **✅ Buena práctica — Middleware de rutas**
>
> - Crear `src/middleware.ts` con el `matcher` para todas las rutas privadas.
> - Redirigir a `/login` si no hay sesión válida.
> - Implementar RBAC como hook reutilizable: `usePermission(role)`.
> - Nunca confiar solo en la UI para ocultar funcionalidades: validar permisos también en el servicio.

---

### Módulo 2 — Dashboard Principal

| Campo            | Detalle                                                                               |
| ---------------- | ------------------------------------------------------------------------------------- |
| Ruta             | `/dashboard`                                                                          |
| Widgets          | Anuncios · Tickets recientes · Eventos próximos · Accesos rápidos · Tareas pendientes |
| Configurabilidad | El usuario puede reordenar y mostrar/ocultar widgets (persistido en perfil).          |
| Datos mock       | Generados en `/config/mock-data/dashboard.ts` con fechas relativas (`date-fns`).      |

---

### Módulo 3 — Perfil de Usuario

| Campo   | Detalle                                                                             |
| ------- | ----------------------------------------------------------------------------------- |
| Ruta    | `/perfil`                                                                           |
| Campos  | nombre · apellidos · email · foto · departamento · rol · puesto · teléfono · estado |
| Estado  | `activo` · `vacaciones` · `fuera_de_oficina`                                        |
| Foto    | En mock: avatar URL de `ui-avatars.com`. En prod: Supabase Storage.                 |
| Edición | Formulario validado con Zod. Feedback optimista con TanStack Query.                 |

---

### Módulo 4 — Sistema de Tickets

| Campo          | Detalle                                                                    |
| -------------- | -------------------------------------------------------------------------- |
| Rutas          | `/tickets` · `/tickets/[id]` · `/tickets/nuevo`                            |
| Estados        | `abierto` · `en_progreso` · `esperando_respuesta` · `resuelto` · `cerrado` |
| Prioridades    | `baja` · `media` · `alta` · `urgente`                                      |
| Conversación   | Hilo de mensajes dentro del ticket con soporte de adjuntos.                |
| Notificaciones | En mock: toast simulado. En prod: Supabase Realtime.                       |
| Asignación     | Los responsables pueden asignar tickets a miembros de su departamento.     |
| Adjuntos       | En mock: simulados con File API. En prod: Supabase Storage.                |

**Máquina de estados del ticket:**

```
abierto            →  en_progreso          (cuando un agente lo toma)
en_progreso        →  esperando_respuesta  (cuando se pide info al solicitante)
esperando_resp.    →  en_progreso          (cuando el solicitante responde)
en_progreso        →  resuelto             (cuando se completa la solución)
resuelto           →  cerrado              (automático tras 5 días o manual)
cualquier estado   →  cancelado            (solo el creador o administrador)
```

---

### Módulo 5 — Chat Interno

| Campo       | Detalle                                                                             |
| ----------- | ----------------------------------------------------------------------------------- |
| Rutas       | `/chat` · `/chat/[conversationId]`                                                  |
| Tipos       | Chat individual y canales por departamento.                                         |
| Tiempo real | En mock: simular mensajes con `setTimeout`. En prod: Supabase Realtime.             |
| Presencia   | Indicador online/offline. En mock: estado del store. En prod: Presence de Supabase. |
| Adjuntos    | Imágenes y documentos. En mock: preview local con `URL.createObjectURL`.            |
| UX          | Scroll infinito hacia arriba, scroll-to-bottom en nuevo mensaje propio.             |

---

### Módulo 6 — Gestión Documental

| Campo        | Detalle                                                                   |
| ------------ | ------------------------------------------------------------------------- |
| Ruta         | `/documentos`                                                             |
| Organización | Árbol de carpetas con breadcrumb de navegación.                           |
| Permisos     | Visibilidad por rol: algunos docs solo visibles para RRHH o Dirección.    |
| Versiones    | Cada documento puede tener múltiples versiones con fecha y autor.         |
| Tipos        | `manuales` · `políticas` · `formularios` · `contratos` · `procedimientos` |
| Mock         | Array de documentos en `mock-data` con URL de descarga ficticia.          |

---

### Módulo 7 — Nóminas

| Campo     | Detalle                                                                             |
| --------- | ----------------------------------------------------------------------------------- |
| Ruta      | `/nominas`                                                                          |
| Acceso    | Solo el propio empleado y usuarios con rol `RRHH`.                                  |
| Descarga  | En mock: PDF de muestra. En prod: URL firmada de Supabase Storage (expiración 60s). |
| Historial | Listado paginado por año con estado (`pagada` / `pendiente`).                       |

> **🔴 Buena práctica — Seguridad de nóminas**
>
> - Nunca exponer la URL directa del archivo. Siempre generar **signed URLs** con expiración corta.
> - En Supabase: usar Storage RLS policies para que solo el propietario y RRHH puedan acceder.
> - En mock: simular la descarga con un PDF de muestra incluido en `/public/mock/`.

---

### Módulo 8 — Horarios y Vacaciones

| Campo             | Detalle                                                                     |
| ----------------- | --------------------------------------------------------------------------- |
| Rutas             | `/horarios` · `/vacaciones`                                                 |
| Solicitud         | Formulario con selector de rango de fechas y motivo.                        |
| Flujo aprobación  | Empleado solicita → Responsable aprueba/rechaza → Notificación al empleado. |
| Calendario visual | Vista de equipo: quién está de vacaciones cada semana.                      |
| Festivos          | Lista configurable por administrador. Bloqueados en el picker de fechas.    |

---

### Módulo 9 — Directorio de Empleados

| Campo    | Detalle                                                                     |
| -------- | --------------------------------------------------------------------------- |
| Ruta     | `/directorio`                                                               |
| Búsqueda | Búsqueda en tiempo real por nombre, departamento o puesto (debounce 300ms). |
| Tarjeta  | Foto · nombre · puesto · departamento · email · teléfono interno · estado.  |
| Filtros  | Departamento · estado (`activo` / `vacaciones` / `fuera de oficina`).       |
| Acciones | Botón para iniciar chat directo o abrir ticket dirigido al usuario.         |

---

### Módulo 10 — Calendario Corporativo

| Campo           | Detalle                                                                |
| --------------- | ---------------------------------------------------------------------- |
| Ruta            | `/calendario`                                                          |
| Librería        | `react-big-calendar` o FullCalendar (open source)                      |
| Tipos de evento | `evento_empresa` · `vacaciones` · `festivo` · `reunion`                |
| Vistas          | Mensual · semanal · diaria · agenda                                    |
| Creación        | Solo administradores y responsables pueden crear eventos corporativos. |

---

### Módulo 11 — Configuración y Administración

| Campo      | Detalle                                                                             |
| ---------- | ----------------------------------------------------------------------------------- |
| Ruta       | `/configuracion` (solo rol `admin`)                                                 |
| Funciones  | Gestionar departamentos · roles · categorías de tickets · festivos.                 |
| Protección | Middleware: solo accesible con rol administrador.                                   |
| Auditoría  | Log de acciones administrativas (mock: array en memoria · prod: tabla `audit_log`). |

---

## 5. Modelo de Datos

El esquema está diseñado para PostgreSQL/Supabase. En la versión mock, los mismos tipos TypeScript son usados con datos estáticos, garantizando compatibilidad total al migrar.

### Tablas principales

```sql
usuarios            -- id, email, nombre, apellidos, foto_url, departamento_id,
                    -- rol, puesto, telefono, estado, created_at

departamentos       -- id, nombre, descripcion, responsable_id, created_at

tickets             -- id, asunto, descripcion, categoria, prioridad, estado,
                    -- creador_id, asignado_id, departamento_id, created_at, updated_at

respuestas_ticket   -- id, ticket_id, autor_id, contenido, adjuntos, created_at

documentos          -- id, nombre, categoria, carpeta_id, url, version,
                    -- subido_por, permisos, created_at

nominas             -- id, empleado_id, periodo, url_pdf, estado, importe_neto, created_at

horarios            -- id, empleado_id, semana, entrada, salida, tipo

vacaciones          -- id, empleado_id, fecha_inicio, fecha_fin, motivo,
                    -- estado, aprobado_por, created_at

mensajes_chat       -- id, conversacion_id, autor_id, contenido, adjunto_url, leido, created_at

conversaciones_chat -- id, tipo (individual|departamento), participantes, created_at

notificaciones      -- id, usuario_id, tipo, mensaje, leida, payload_json, created_at

eventos_calendario  -- id, titulo, descripcion, tipo, fecha_inicio, fecha_fin, creado_por

audit_log           -- id, usuario_id, accion, entidad, entidad_id, payload_json, created_at
```

### Tipos TypeScript de dominio

```typescript
// src/types/user.ts
export type UserRole = "empleado" | "responsable" | "administrador";
export type UserStatus = "activo" | "vacaciones" | "fuera_de_oficina";

export interface User {
  id: string;
  email: string;
  nombre: string;
  apellidos: string;
  foto_url: string | null;
  departamento_id: string;
  rol: UserRole;
  puesto: string;
  telefono: string | null;
  estado: UserStatus;
  created_at: string;
}

// src/types/ticket.ts
export type TicketStatus =
  | "abierto"
  | "en_progreso"
  | "esperando_respuesta"
  | "resuelto"
  | "cerrado"
  | "cancelado";

export type TicketPriority = "baja" | "media" | "alta" | "urgente";

export interface Ticket {
  id: string;
  asunto: string;
  descripcion: string;
  categoria: string;
  prioridad: TicketPriority;
  estado: TicketStatus;
  creador_id: string;
  asignado_id: string | null;
  departamento_id: string;
  created_at: string;
  updated_at: string;
}
```

> **🔴 Buena práctica — Row Level Security (RLS)**
>
> - Activar RLS en **todas** las tablas desde el inicio, antes de insertar datos.
> - Un empleado solo ve sus propias nóminas, vacaciones y mensajes.
> - Los responsables ven los registros de su departamento.
> - Los administradores tienen acceso total mediante una policy que comprueba el rol en `usuarios`.
> - Nunca depender del frontend para filtrar datos sensibles: el filtro ocurre en la BD.

```sql
-- Ejemplo de policy RLS para nóminas
CREATE POLICY "empleado_ve_sus_nominas"
ON nominas FOR SELECT
USING (
  empleado_id = auth.uid()
  OR EXISTS (
    SELECT 1 FROM usuarios
    WHERE id = auth.uid() AND rol IN ('administrador', 'responsable')
  )
);
```

---

## 6. Diseño UI/UX

### Sistema de diseño

| Elemento            | Decisión                                                                        |
| ------------------- | ------------------------------------------------------------------------------- |
| Base de componentes | shadcn/ui — copia los componentes al proyecto, sin lock-in                      |
| Iconos              | Lucide React — consistente con shadcn/ui                                        |
| Fuente              | Inter (Google Fonts) — variable font, óptima para dashboards                    |
| Color primario      | Blue-700 (`#1D4ED8`) — ajustable mediante CSS variables                         |
| Modo oscuro         | `class`-based dark mode de Tailwind. Preferencia del SO como defecto.           |
| Animaciones         | Framer Motion para transiciones de página y micro-interacciones.                |
| Responsive          | Mobile-first. Breakpoints: `sm` (640) · `md` (768) · `lg` (1024) · `xl` (1280). |
| Accesibilidad       | WCAG AA. Radix UI garantiza foco, `aria-labels` y navegación por teclado.       |

### Layout principal — AppShell

```
AppShell
├── Sidebar (colapsable, estado persistido en localStorage)
│   ├── Logo + nombre empresa
│   ├── NavItems (Inicio, Mi Perfil, Tickets...)
│   ├── Indicador de notificaciones en tiempo real
│   └── Footer: avatar del usuario + logout
├── TopBar
│   ├── Breadcrumb dinámico
│   ├── Buscador global (cmd+K)
│   ├── Toggle modo oscuro
│   └── Campana de notificaciones
└── Main Content Area
    └── <children /> — contenido de cada página
```

### Estados de UI requeridos

Cada vista debe gestionar explícitamente **todos** los estados posibles:

| Estado                | Implementación                                                          |
| --------------------- | ----------------------------------------------------------------------- |
| **Loading**           | Skeleton screens. Nunca spinners sueltos sin contexto.                  |
| **Error**             | Componente `<ErrorState>` con mensaje descriptivo y botón "Reintentar". |
| **Empty**             | Componente `<EmptyState>` con ilustración SVG y CTA contextual.         |
| **Success**           | Feedback mediante toast (`sonner`) o inline message según el contexto.  |
| **Optimistic update** | La UI se actualiza antes de confirmar el servidor. Rollback en error.   |

---

## 7. Sistema de Notificaciones

| Aspecto    | Detalle                                                                               |
| ---------- | ------------------------------------------------------------------------------------- |
| Mock       | Store de Zustand + `setTimeout` para simular mensajes nuevos.                         |
| Producción | Supabase Realtime: suscripción a la tabla `notificaciones` del usuario.               |
| In-app     | Badge en el icono de campana. Panel lateral con listado y "marcar todas como leídas". |
| Toast      | Notificación no intrusiva para eventos en segundo plano (`sonner`).                   |
| Tipos      | `nuevo_mensaje` · `ticket_actualizado` · `vacacion_aprobada` · `anuncio`              |

```typescript
// src/stores/notificationStore.ts
interface NotificationStore {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (n: Notification) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
}
```

---

## 8. Buenas Prácticas de Desarrollo

### Código y arquitectura

- Un componente = una responsabilidad. Máximo ~150 líneas por componente.
- Separar lógica de presentación: los hooks contienen la lógica, los componentes solo renderizan.
- **Colocation**: los archivos de un mismo feature viven juntos, no dispersos por tipo.
- No duplicar lógica: extraer a custom hook cuando se usa en 2+ lugares.
- Nombres descriptivos: `getUserById` es mejor que `fetchUser` o `getData`.
- Evitar prop drilling más de 2 niveles: usar contexto o Zustand.

### Calidad y testing

- Cobertura mínima de tests: 70% en utils · 50% en hooks · 30% en componentes.
- Tests de integración para flujos críticos: login · crear ticket · aprobar vacaciones.
- Tests e2e con Playwright para el happy path de cada módulo.
- Prettier formatea al guardar. ESLint bloquea el commit si hay errores.
- **Conventional Commits**: `feat:` · `fix:` · `chore:` · `docs:` · `test:`.

### Performance

- Lazy loading de rutas con `dynamic imports` de Next.js.
- Imágenes: `next/image` para optimización automática.
- Virtualización para listas largas: `@tanstack/react-virtual`.
- `useMemo`/`useCallback` solo cuando hay medición previa que lo justifique.
- Lighthouse score objetivo: Performance > 85 · Accessibility > 90.

### Seguridad

- Nunca almacenar tokens en `localStorage`. Usar cookies `httpOnly` en producción.
- Sanitizar todo input del usuario antes de mostrarlo (`DOMPurify` para HTML).
- Content Security Policy configurada en `next.config.js`.
- Rate limiting en las API routes de Next.js.
- `npm audit` semanal integrado en el pipeline de CI.

---

## 9. Guía de Migración: Mock → Supabase

El diseño de servicios con interfaces hace que la migración sea un proceso **incremental y sin riesgo**, módulo a módulo, sin tocar la UI.

### Fase 1 — Setup Supabase

```bash
# 1. Crear proyecto en supabase.com
# 2. Ejecutar migrations
supabase db push

# 3. Activar RLS en todas las tablas
# 4. Generar tipos TypeScript
supabase gen types typescript --project-id <id> > src/types/supabase.ts
```

### Fase 2 — Autenticación (primer módulo en migrar)

1. Implementar `AuthServiceSupabase.ts`
2. Cambiar `NEXT_PUBLIC_USE_MOCK=false`
3. Probar login, sesión persistida y logout

### Fase 3 — Módulos de solo lectura

1. Directorio · Calendario · Documentos
2. Insertar datos reales en Supabase (migration scripts)
3. Verificar RLS con diferentes roles

### Fase 4 — Módulos de escritura

1. Tickets · Chat · Vacaciones
2. Activar Realtime en tablas `tickets`, `mensajes_chat`, `notificaciones`
3. Configurar Storage buckets con policies

### Fase 5 — Datos sensibles

1. Configurar Storage bucket privado para nóminas
2. Implementar signed URLs con expiración de 60 segundos
3. Auditoría de accesos habilitada

### Checklist de variables de entorno

```bash
# .env.local (desarrollo)
NEXT_PUBLIC_USE_MOCK=true
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

# .env.production
NEXT_PUBLIC_USE_MOCK=false
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...     # solo server-side, NUNCA exponer al cliente
NEXT_PUBLIC_APP_URL=https://intranet.empresa.com
NEXTAUTH_SECRET=<string aleatorio 32+ caracteres>
```

---

## 10. Estimación y Fases de Entrega

| Fase  | Entregable                                                                                       | Semanas | Notas                           |
| ----- | ------------------------------------------------------------------------------------------------ | :-----: | ------------------------------- |
| **1** | Setup del proyecto: Next.js, Tailwind, shadcn/ui, ESLint, estructura de carpetas, mock data base |    1    | Base sólida para todo el equipo |
| **2** | AppShell: Sidebar, TopBar, sistema de routing, layout responsive, modo oscuro                    |   1,5   | Navegación completa funcional   |
| **3** | Auth mock + Dashboard + Mi Perfil + Directorio                                                   |    2    | Primeras pantallas con datos    |
| **4** | Tickets: listado, detalle, creación, conversación, adjuntos mock                                 |    2    | Módulo más complejo             |
| **5** | Chat interno (mock), Notificaciones (mock), Calendario                                           |    2    | Comunicación interna            |
| **6** | Documentos, Nóminas, Horarios, Vacaciones (flujo completo)                                       |    2    | Módulos RRHH                    |
| **7** | Configuración (admin), pulido UI, tests, Lighthouse, documentación                               |   1,5   | Listo para revisión             |
| **8** | Migración a Supabase: Auth, DB, Storage, Realtime                                                |    2    | Opcional en v1                  |

**Estimación total versión mock funcional: ~12 semanas.**  
**Migración a Supabase: +2 semanas adicionales.**

---
