/**
 * @module config/mock-data/dashboard
 * @description Datos de prueba para los widgets del dashboard principal.
 * Incluye anuncios, tareas pendientes y accesos rápidos.
 */

/** Anuncio corporativo para el widget del dashboard */
export interface AnuncioDashboard {
  id: string;
  titulo: string;
  contenido: string;
  autor: string;
  fecha: string;
  importante: boolean;
}

/** Tarea pendiente del usuario */
export interface TareaPendiente {
  id: string;
  titulo: string;
  tipo: "ticket" | "vacacion" | "documento" | "general";
  referencia_id: string;
  fecha_limite: string;
}

/** Lista de anuncios mock */
export const mockAnuncios: AnuncioDashboard[] = [
  {
    id: "anc-001",
    titulo: "Reunión general de empresa — Viernes 14 de marzo",
    contenido: "Recordamos a todos los empleados que el próximo viernes 14 de marzo a las 10:00 se celebrará la reunión trimestral. La asistencia es obligatoria.",
    autor: "Carlos García López",
    fecha: "2025-03-10T08:00:00Z",
    importante: true,
  },
  {
    id: "anc-002",
    titulo: "Nueva Política de Teletrabajo publicada",
    contenido: "Se ha publicado la nueva política de teletrabajo en el repositorio documental. Por favor, revisadla antes del viernes.",
    autor: "María Fernández Ruiz",
    fecha: "2025-03-08T10:00:00Z",
    importante: false,
  },
  {
    id: "anc-003",
    titulo: "Mantenimiento del servidor — Domingo 16 de marzo",
    contenido: "El domingo 16 de marzo de 02:00 a 06:00 se realizará mantenimiento preventivo en los servidores. Los servicios pueden experimentar interrupciones.",
    autor: "Raúl Jiménez Castillo",
    fecha: "2025-03-07T15:00:00Z",
    importante: true,
  },
];

/** Tareas pendientes mock del usuario */
export const mockTareasPendientes: TareaPendiente[] = [
  {
    id: "tarea-001",
    titulo: "Revisar ticket #TCK-003 (urgente)",
    tipo: "ticket",
    referencia_id: "tck-003",
    fecha_limite: "2025-03-11T18:00:00Z",
  },
  {
    id: "tarea-002",
    titulo: "Aprobar vacaciones de Javier Martínez",
    tipo: "vacacion",
    referencia_id: "vac-002",
    fecha_limite: "2025-03-15T18:00:00Z",
  },
  {
    id: "tarea-003",
    titulo: "Revisar la Política de Teletrabajo",
    tipo: "documento",
    referencia_id: "doc-007",
    fecha_limite: "2025-03-14T18:00:00Z",
  },
];

/**
 * Enlaces rápidos para el widget de accesos directos del dashboard.
 * Cada acceso rápido enlaza a una sección de la aplicación.
 */
export const mockAccesosRapidos = [
  { etiqueta: "Crear ticket", ruta: "/tickets/nuevo", icono: "Plus" },
  { etiqueta: "Mis nóminas", ruta: "/nominas", icono: "Receipt" },
  { etiqueta: "Solicitar vacaciones", ruta: "/vacaciones", icono: "Palmtree" },
  { etiqueta: "Directorio", ruta: "/directorio", icono: "Users" },
] as const;
