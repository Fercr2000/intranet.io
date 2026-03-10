/**
 * @module lib/constants
 * @description Constantes globales de la aplicación.
 * Centraliza valores reutilizables para evitar "magic strings" en el código.
 */

/** Nombre de la empresa que se muestra en la interfaz */
export const NOMBRE_EMPRESA = "Diócesis de Jaén";

/** Clave usada en localStorage para persistir la sesión mock */
export const STORAGE_KEY_AUTH = "intranet-auth-session";

/** Clave usada en localStorage para persistir el estado del sidebar */
export const STORAGE_KEY_SIDEBAR = "intranet-sidebar-collapsed";

/** Clave usada en localStorage para persistir las preferencias de widgets del dashboard */
export const STORAGE_KEY_DASHBOARD = "intranet-dashboard-widgets";

/** Milisegundos de debounce para la búsqueda en el directorio */
export const DEBOUNCE_BUSQUEDA_MS = 300;

/** Días tras los cuales un ticket resuelto se cierra automáticamente */
export const DIAS_AUTO_CIERRE_TICKET = 5;

/**
 * Mapeo de roles de usuario a etiquetas legibles en español.
 */
export const ETIQUETAS_ROL = {
  empleado: "Empleado",
  administrador: "Administrador",
} as const;

/**
 * Mapeo de estados de usuario a etiquetas legibles.
 */
export const ETIQUETAS_ESTADO_USUARIO = {
  activo: "Activo",
  vacaciones: "Vacaciones",
  fuera_de_oficina: "Fuera de oficina",
} as const;

/**
 * Mapeo de estados de ticket a etiquetas legibles y colores asociados.
 */
export const ESTADOS_TICKET = {
  abierto: { etiqueta: "Abierto", color: "bg-blue-500" },
  en_progreso: { etiqueta: "En progreso", color: "bg-yellow-500" },
  esperando_respuesta: { etiqueta: "Esperando respuesta", color: "bg-orange-500" },
  resuelto: { etiqueta: "Resuelto", color: "bg-green-500" },
  cerrado: { etiqueta: "Cerrado", color: "bg-gray-500" },
  cancelado: { etiqueta: "Cancelado", color: "bg-red-500" },
} as const;

/**
 * Mapeo de prioridades de ticket a etiquetas y colores.
 */
export const PRIORIDADES_TICKET = {
  baja: { etiqueta: "Baja", color: "bg-slate-400" },
  media: { etiqueta: "Media", color: "bg-blue-400" },
  alta: { etiqueta: "Alta", color: "bg-orange-500" },
  urgente: { etiqueta: "Urgente", color: "bg-red-600" },
} as const;

/**
 * Categorías disponibles para los tickets de soporte.
 */
export const CATEGORIAS_TICKET = [
  "Hardware",
  "Software",
  "Red y conectividad",
  "Accesos y permisos",
  "Correo electrónico",
  "Otros",
] as const;

/**
 * Tipos de documentos del repositorio documental.
 */
export const TIPOS_DOCUMENTO = [
  "manuales",
  "políticas",
  "formularios",
  "contratos",
  "procedimientos",
] as const;

/**
 * Tipos de eventos del calendario corporativo.
 */
export const TIPOS_EVENTO_CALENDARIO = [
  "evento_empresa",
  "vacaciones",
  "festivo",
  "reunion",
] as const;

/**
 * Estados posibles de una solicitud de vacaciones.
 */
export const ESTADOS_VACACION = {
  pendiente: { etiqueta: "Pendiente", color: "bg-yellow-500" },
  aprobada: { etiqueta: "Aprobada", color: "bg-green-500" },
  rechazada: { etiqueta: "Rechazada", color: "bg-red-500" },
} as const;

/**
 * Tipos de ausencia con etiquetas, iconos y colores.
 * Basado en la normativa laboral española vigente.
 */
export const TIPOS_AUSENCIA = {
  vacaciones: { etiqueta: "Vacaciones", color: "bg-green-500", icono: "Palmtree" },
  asuntos_propios: { etiqueta: "Asuntos propios", color: "bg-blue-500", icono: "User" },
  teletrabajo: { etiqueta: "Teletrabajo", color: "bg-purple-500", icono: "Laptop" },
  permiso_retribuido: { etiqueta: "Permiso retribuido", color: "bg-orange-500", icono: "FileText" },
} as const;

/**
 * Estados posibles de una solicitud de ausencia.
 */
export const ESTADOS_AUSENCIA = {
  pendiente: { etiqueta: "Pendiente", color: "bg-yellow-500" },
  aprobada: { etiqueta: "Aprobada", color: "bg-green-500" },
  rechazada: { etiqueta: "Rechazada", color: "bg-red-500" },
} as const;

/**
 * Elementos de navegación del sidebar con sus rutas e iconos.
 * El campo `icono` corresponde al nombre del componente de Lucide React.
 */
export const NAV_ITEMS = [
  { etiqueta: "Inicio", ruta: "/dashboard", icono: "LayoutDashboard", roles: ["empleado", "administrador"] },
  { etiqueta: "Mi Perfil", ruta: "/perfil", icono: "UserCircle", roles: ["empleado", "administrador"] },
  { etiqueta: "Tickets", ruta: "/tickets", icono: "Ticket", roles: ["empleado", "administrador"] },
  { etiqueta: "Chat", ruta: "/chat", icono: "MessageSquare", roles: ["empleado", "administrador"] },
  { etiqueta: "Directorio", ruta: "/directorio", icono: "Users", roles: ["empleado", "administrador"] },
  { etiqueta: "Documentos", ruta: "/documentos", icono: "FolderOpen", roles: ["empleado", "administrador"] },
  { etiqueta: "Calendario", ruta: "/calendario", icono: "Calendar", roles: ["empleado", "administrador"] },
  { etiqueta: "Nóminas", ruta: "/nominas", icono: "Receipt", roles: ["empleado", "administrador"] },
  { etiqueta: "Horarios", ruta: "/horarios", icono: "Clock", roles: ["empleado", "administrador"] },
  { etiqueta: "Ausencias", ruta: "/vacaciones", icono: "CalendarOff", roles: ["empleado", "administrador"] },
  { etiqueta: "Configuración", ruta: "/configuracion", icono: "Settings", roles: ["administrador"] },
] as const;
