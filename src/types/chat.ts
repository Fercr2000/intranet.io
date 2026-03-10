/**
 * @module types/chat
 * @description Tipos de dominio para el sistema de chat interno.
 * Soporta conversaciones individuales y canales por departamento.
 */

/** Tipos de conversación disponibles */
export type TipoConversacion = "individual" | "departamento";

/**
 * Conversación de chat.
 * Mapea con la tabla `conversaciones_chat`.
 */
export interface Conversacion {
  /** Identificador único */
  id: string;
  /** Tipo de conversación */
  tipo: TipoConversacion;
  /** IDs de los usuarios participantes */
  participantes: string[];
  /** Nombre del canal (solo para conversaciones de departamento) */
  nombre?: string;
  /** Fecha de creación */
  created_at: string;
}

/**
 * Mensaje individual dentro de una conversación de chat.
 * Mapea con la tabla `mensajes_chat`.
 */
export interface MensajeChat {
  /** Identificador único */
  id: string;
  /** ID de la conversación a la que pertenece */
  conversacion_id: string;
  /** ID del usuario autor del mensaje */
  autor_id: string;
  /** Contenido textual del mensaje */
  contenido: string;
  /** URL del archivo adjunto (null si no tiene) */
  adjunto_url: string | null;
  /** Si el mensaje ha sido leído por el destinatario */
  leido: boolean;
  /** Fecha de envío */
  created_at: string;
}
