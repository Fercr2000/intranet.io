/**
 * @module types/calendar
 * @description Tipos de dominio para el calendario corporativo.
 * Gestiona eventos de empresa, reuniones, festivos y vacaciones.
 */

/** Tipos de evento del calendario */
export type TipoEventoCalendario =
  | "evento_empresa"
  | "vacaciones"
  | "festivo"
  | "reunion";

/**
 * Evento del calendario corporativo.
 * Mapea con la tabla `eventos_calendario`.
 */
export interface EventoCalendario {
  /** Identificador único */
  id: string;
  /** Título del evento */
  titulo: string;
  /** Descripción detallada (opcional) */
  descripcion: string;
  /** Tipo de evento */
  tipo: TipoEventoCalendario;
  /** Fecha y hora de inicio (ISO 8601) */
  fecha_inicio: string;
  /** Fecha y hora de fin (ISO 8601) */
  fecha_fin: string;
  /** ID del usuario que creó el evento */
  creado_por: string;
}
