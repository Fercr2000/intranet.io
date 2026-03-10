/**
 * @module types/ticket
 * @description Tipos de dominio para el sistema de tickets de soporte interno.
 * Define estados, prioridades, la interfaz del ticket y sus respuestas.
 */

/** Estados posibles de un ticket según la máquina de estados definida */
export type EstadoTicket =
  | "abierto"
  | "en_progreso"
  | "esperando_respuesta"
  | "resuelto"
  | "cerrado"
  | "cancelado";

/** Niveles de prioridad de un ticket */
export type PrioridadTicket = "baja" | "media" | "alta" | "urgente";

/**
 * Interfaz principal del ticket.
 * Mapea con la tabla `tickets` de la base de datos.
 */
export interface Ticket {
  /** Identificador único */
  id: string;
  /** Título o asunto del ticket */
  asunto: string;
  /** Descripción detallada del problema */
  descripcion: string;
  /** Categoría del ticket (ej: "Hardware", "Software") */
  categoria: string;
  /** Nivel de prioridad */
  prioridad: PrioridadTicket;
  /** Estado actual del ticket */
  estado: EstadoTicket;
  /** ID del usuario que creó el ticket */
  creador_id: string;
  /** ID del usuario asignado a resolver el ticket (null si no asignado) */
  asignado_id: string | null;
  /** ID del departamento relacionado */
  departamento_id: string;
  /** Fecha de creación */
  created_at: string;
  /** Fecha de última actualización */
  updated_at: string;
}

/**
 * Respuesta/mensaje dentro del hilo de conversación de un ticket.
 * Mapea con la tabla `respuestas_ticket`.
 */
export interface RespuestaTicket {
  /** Identificador único */
  id: string;
  /** ID del ticket al que pertenece esta respuesta */
  ticket_id: string;
  /** ID del autor de la respuesta */
  autor_id: string;
  /** Contenido textual del mensaje */
  contenido: string;
  /** Lista de URLs de archivos adjuntos */
  adjuntos: string[];
  /** Fecha de creación de la respuesta */
  created_at: string;
}
