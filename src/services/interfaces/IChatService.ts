/**
 * @module services/interfaces/IChatService
 * @description Contrato del servicio de chat interno.
 * Define operaciones para conversaciones y mensajes.
 */

import { Conversacion, MensajeChat } from "@/types";

/**
 * Interfaz del servicio de chat.
 */
export interface IChatService {
  /** Obtener todas las conversaciones del usuario */
  obtenerConversaciones(usuarioId: string): Promise<Conversacion[]>;
  /** Obtener los mensajes de una conversación */
  obtenerMensajes(conversacionId: string): Promise<MensajeChat[]>;
  /** Enviar un mensaje a una conversación */
  enviarMensaje(conversacionId: string, autorId: string, contenido: string, adjuntoUrl?: string): Promise<MensajeChat>;
  /** Marcar todos los mensajes de una conversación como leídos */
  marcarComoLeidos(conversacionId: string, usuarioId: string): Promise<void>;
}
