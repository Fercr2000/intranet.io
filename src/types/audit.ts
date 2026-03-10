/**
 * @module types/audit
 * @description Tipos de dominio para el log de auditoría.
 * Registra todas las acciones administrativas para trazabilidad.
 */

/**
 * Registro de auditoría.
 * Mapea con la tabla `audit_log`.
 */
export interface RegistroAuditoria {
  /** Identificador único */
  id: string;
  /** ID del usuario que realizó la acción */
  usuario_id: string;
  /** Descripción de la acción realizada (ej: "Creó departamento") */
  accion: string;
  /** Tipo de entidad afectada (ej: "departamento", "ticket") */
  entidad: string;
  /** ID de la entidad afectada */
  entidad_id: string;
  /** Datos adicionales en formato JSON */
  payload_json: Record<string, unknown>;
  /** Fecha de la acción */
  created_at: string;
}
