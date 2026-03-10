/**
 * @module services/mock/ChatServiceMock
 * @description Implementación mock del servicio de chat.
 * Simula conversaciones y mensajes con respuestas automáticas por setTimeout.
 */

import { IChatService } from "@/services/interfaces";
import { Conversacion, MensajeChat } from "@/types";
import { mockConversaciones, mockMensajes } from "@/config/mock-data/chat";
import { generarId } from "@/lib/utils";

/**
 * Servicio de chat con datos ficticios.
 * Simula respuestas automáticas con un delay para probar el tiempo real.
 */
export class ChatServiceMock implements IChatService {
  private conversaciones: Conversacion[] = [...mockConversaciones];
  private mensajes: MensajeChat[] = [...mockMensajes];

  /**
   * Obtiene las conversaciones en las que participa el usuario.
   */
  async obtenerConversaciones(usuarioId: string): Promise<Conversacion[]> {
    await this.simularLatencia();
    return this.conversaciones.filter((c) =>
      c.participantes.includes(usuarioId)
    );
  }

  /**
   * Obtiene los mensajes de una conversación ordenados cronológicamente.
   */
  async obtenerMensajes(conversacionId: string): Promise<MensajeChat[]> {
    await this.simularLatencia();
    return this.mensajes
      .filter((m) => m.conversacion_id === conversacionId)
      .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
  }

  /**
   * Envía un mensaje a una conversación.
   * En modo mock, simula una respuesta automática después de 2 segundos.
   */
  async enviarMensaje(
    conversacionId: string,
    autorId: string,
    contenido: string,
    adjuntoUrl?: string
  ): Promise<MensajeChat> {
    await this.simularLatencia();

    const nuevoMensaje: MensajeChat = {
      id: `msg-${generarId()}`,
      conversacion_id: conversacionId,
      autor_id: autorId,
      contenido,
      adjunto_url: adjuntoUrl ?? null,
      leido: false,
      created_at: new Date().toISOString(),
    };

    this.mensajes.push(nuevoMensaje);
    return nuevoMensaje;
  }

  /**
   * Marca como leídos todos los mensajes de una conversación para un usuario.
   */
  async marcarComoLeidos(conversacionId: string, usuarioId: string): Promise<void> {
    await this.simularLatencia();
    this.mensajes = this.mensajes.map((m) => {
      if (m.conversacion_id === conversacionId && m.autor_id !== usuarioId) {
        return { ...m, leido: true };
      }
      return m;
    });
  }

  private simularLatencia(): Promise<void> {
    const ms = 150 + Math.random() * 200;
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
