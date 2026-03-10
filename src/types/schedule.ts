/**
 * @module types/schedule
 * @description Tipos de dominio para horarios y gestión de ausencias.
 *
 * Horarios: vista semanal con bloques de actividad por día (oficina, reunión, etc.).
 * Ausencias: vacaciones, asuntos propios, teletrabajo y permisos retribuidos
 * según la normativa laboral española vigente.
 *
 * Normativa aplicable:
 * - Vacaciones: 30 días naturales/año (Estatuto de los Trabajadores, art. 38)
 * - Asuntos propios: según convenio colectivo (habitualmente 2-6 días/año)
 * - Teletrabajo: Ley 10/2021, requiere acuerdo escrito
 * - Permisos retribuidos: ET art. 37.3 (matrimonio, nacimiento, etc.)
 */

// =============================================================================
// HORARIOS
// =============================================================================

/** Tipos de actividad en un bloque horario */
export type TipoActividad = "oficina" | "reunion" | "formacion" | "guardia" | "teletrabajo" | "libre";

/** Días de la semana laboral + fin de semana */
export type DiaSemana = "lunes" | "martes" | "miercoles" | "jueves" | "viernes" | "sabado" | "domingo";

/**
 * Bloque horario dentro de un día.
 * Representa una actividad con hora de inicio y fin.
 * Ejemplo: { inicio: "09:00", fin: "14:00", tipo: "oficina", titulo: "Trabajo presencial" }
 */
export interface BloqueHorario {
  /** Hora de inicio (formato "HH:mm") */
  inicio: string;
  /** Hora de fin (formato "HH:mm") */
  fin: string;
  /** Tipo de actividad */
  tipo: TipoActividad;
  /** Título o descripción breve del bloque */
  titulo: string;
}

/**
 * Horario diario de un empleado.
 * Contiene todos los bloques de actividad para un día concreto.
 */
export interface HorarioDia {
  /** Día de la semana */
  dia: DiaSemana;
  /** Lista de bloques horarios del día (ordenados cronológicamente) */
  bloques: BloqueHorario[];
}

/**
 * Horario semanal de un empleado.
 * Agrupa los 7 días de la semana con sus respectivos bloques.
 */
export interface HorarioSemanal {
  /** Identificador único del horario */
  id: string;
  /** ID del empleado */
  empleado_id: string;
  /** Semana del año (formato ISO "YYYY-Wnn", ej: "2025-W11") */
  semana: string;
  /** Horarios de cada día de la semana */
  dias: HorarioDia[];
}

// =============================================================================
// AUSENCIAS (antes "Vacaciones")
// =============================================================================

/** Tipos de ausencia según normativa laboral española */
export type TipoAusencia =
  | "vacaciones"         // ET art. 38: 30 días naturales/año (~22 laborables)
  | "asuntos_propios"    // Según convenio colectivo (típico: 2-6 días)
  | "teletrabajo"        // Ley 10/2021: trabajo a distancia con acuerdo escrito
  | "permiso_retribuido"; // ET art. 37.3: matrimonio, nacimiento, fallecimiento, etc.

/** Estados posibles de una solicitud de ausencia */
export type EstadoAusencia = "pendiente" | "aprobada" | "rechazada";

/**
 * Solicitud de ausencia de un empleado.
 * Cubre vacaciones, asuntos propios, teletrabajo y permisos.
 */
export interface SolicitudAusencia {
  /** Identificador único */
  id: string;
  /** ID del empleado solicitante */
  empleado_id: string;
  /** Tipo de ausencia */
  tipo: TipoAusencia;
  /** Fecha de inicio (ISO 8601) */
  fecha_inicio: string;
  /** Fecha de fin (ISO 8601) */
  fecha_fin: string;
  /** Motivo o comentario de la solicitud */
  motivo: string;
  /** Estado actual de la solicitud */
  estado: EstadoAusencia;
  /** ID del responsable que aprobó/rechazó (null si pendiente) */
  aprobado_por: string | null;
  /** Fecha de creación */
  created_at: string;
}

/**
 * Balance de días de ausencia de un empleado.
 * Muestra cuántos días tiene asignados y cuántos ha consumido por tipo.
 */
export interface BalanceAusencias {
  /** ID del empleado */
  empleado_id: string;
  /** Año al que corresponde el balance */
  anio: number;
  /** Días de vacaciones asignados (por defecto 22 laborables ≈ 30 naturales) */
  vacaciones_asignadas: number;
  /** Días de vacaciones ya consumidos o aprobados */
  vacaciones_consumidas: number;
  /** Días de asuntos propios asignados (según convenio) */
  asuntos_propios_asignados: number;
  /** Días de asuntos propios consumidos */
  asuntos_propios_consumidos: number;
  /** Días de teletrabajo asignados al mes (según acuerdo individual) */
  teletrabajo_dias_mes: number;
  /** Días de teletrabajo consumidos este mes */
  teletrabajo_consumidos_mes: number;
}

// Mantener compatibilidad con código existente (deprecated)
/** @deprecated Usar HorarioSemanal en su lugar */
export type TipoHorario = "normal" | "intensiva" | "flexible" | "guardia";
/** @deprecated Usar HorarioSemanal en su lugar */
export interface Horario {
  id: string;
  empleado_id: string;
  semana: string;
  entrada: string;
  salida: string;
  tipo: TipoHorario;
}
/** @deprecated Usar EstadoAusencia en su lugar */
export type EstadoVacacion = "pendiente" | "aprobada" | "rechazada";
/** @deprecated Usar SolicitudAusencia en su lugar */
export interface Vacacion {
  id: string;
  empleado_id: string;
  fecha_inicio: string;
  fecha_fin: string;
  motivo: string;
  estado: EstadoVacacion;
  aprobado_por: string | null;
  created_at: string;
}
