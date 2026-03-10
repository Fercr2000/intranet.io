/**
 * @module services/mock/TicketServiceMock
 * @description Implementación mock del servicio de tickets.
 * Simula CRUD de tickets, transiciones de estado y conversaciones.
 */

import { ITicketService, DatosNuevoTicket } from "@/services/interfaces";
import { Ticket, RespuestaTicket } from "@/types";
import { mockTickets, mockRespuestasTicket } from "@/config/mock-data/tickets";
import { generarId } from "@/lib/utils";

/**
 * Servicio de tickets con datos ficticios.
 */
export class TicketServiceMock implements ITicketService {
  private tickets: Ticket[] = [...mockTickets];
  private respuestas: RespuestaTicket[] = [...mockRespuestasTicket];

  async obtenerTodos(): Promise<Ticket[]> {
    await this.simularLatencia();
    return [...this.tickets].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  async obtenerPorId(id: string): Promise<Ticket | null> {
    await this.simularLatencia();
    return this.tickets.find((t) => t.id === id) ?? null;
  }

  /**
   * Crea un nuevo ticket con estado "abierto" por defecto.
   */
  async crear(datos: DatosNuevoTicket, creadorId: string): Promise<Ticket> {
    await this.simularLatencia();
    const ahora = new Date().toISOString();
    const nuevoTicket: Ticket = {
      id: `tck-${generarId()}`,
      ...datos,
      estado: "abierto",
      creador_id: creadorId,
      asignado_id: null,
      created_at: ahora,
      updated_at: ahora,
    };
    this.tickets.unshift(nuevoTicket);
    return nuevoTicket;
  }

  /**
   * Actualiza el estado de un ticket según la máquina de estados:
   * abierto → en_progreso → esperando_respuesta ↔ en_progreso → resuelto → cerrado
   */
  async actualizarEstado(id: string, nuevoEstado: Ticket["estado"]): Promise<Ticket> {
    await this.simularLatencia();
    const indice = this.tickets.findIndex((t) => t.id === id);
    if (indice === -1) throw new Error("Ticket no encontrado");

    this.tickets[indice] = {
      ...this.tickets[indice],
      estado: nuevoEstado,
      updated_at: new Date().toISOString(),
    };
    return this.tickets[indice];
  }

  async asignar(ticketId: string, asignadoId: string): Promise<Ticket> {
    await this.simularLatencia();
    const indice = this.tickets.findIndex((t) => t.id === ticketId);
    if (indice === -1) throw new Error("Ticket no encontrado");

    this.tickets[indice] = {
      ...this.tickets[indice],
      asignado_id: asignadoId,
      estado: "en_progreso",
      updated_at: new Date().toISOString(),
    };
    return this.tickets[indice];
  }

  async obtenerRespuestas(ticketId: string): Promise<RespuestaTicket[]> {
    await this.simularLatencia();
    return this.respuestas
      .filter((r) => r.ticket_id === ticketId)
      .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
  }

  async agregarRespuesta(
    ticketId: string,
    autorId: string,
    contenido: string,
    adjuntos: string[] = []
  ): Promise<RespuestaTicket> {
    await this.simularLatencia();
    const nuevaRespuesta: RespuestaTicket = {
      id: `resp-${generarId()}`,
      ticket_id: ticketId,
      autor_id: autorId,
      contenido,
      adjuntos,
      created_at: new Date().toISOString(),
    };
    this.respuestas.push(nuevaRespuesta);
    return nuevaRespuesta;
  }

  private simularLatencia(): Promise<void> {
    const ms = 200 + Math.random() * 300;
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
