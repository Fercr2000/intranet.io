/**
 * @module types/notification
 * @description Tipos de dominio para el sistema de notificaciones in-app.
 * Las notificaciones pueden ser de varios tipos y contienen un payload JSON flexible.
 */

/** Tipos de notificación que puede recibir un usuario */
export type TipoNotificacion =
  | "nuevo_mensaje"
  | "ticket_actualizado"
  | "vacacion_aprobada"
  | "vacacion_rechazada"
  | "anuncio"
  | "documento_nuevo";

/**
 * Notificación in-app para un usuario.
 * Mapea con la tabla `notificaciones`.
 */
export interface Notificacion {
  /** Identificador único */
  id: string;
  /** ID del usuario destinatario */
  usuario_id: string;
  /** Tipo de notificación */
  tipo: TipoNotificacion;
  /** Mensaje descriptivo que se muestra al usuario */
  mensaje: string;
  /** Si la notificación ha sido leída */
  leida: boolean;
  /** Datos adicionales en formato JSON (ej: ID del ticket, ID de la conversación) */
  payload_json: Record<string, unknown>;
  /** Fecha de creación */
  created_at: string;
}
