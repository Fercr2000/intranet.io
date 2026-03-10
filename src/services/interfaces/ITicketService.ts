/**
 * @module services/interfaces/ITicketService
 * @description Contrato del servicio de tickets de soporte.
 * Define operaciones CRUD, transiciones de estado y respuestas.
 */

import { Ticket, RespuestaTicket } from "@/types";

/** Datos necesarios para crear un nuevo ticket */
export interface DatosNuevoTicket {
  asunto: string;
  descripcion: string;
  categoria: string;
  prioridad: "baja" | "media" | "alta" | "urgente";
  departamento_id: string;
}

/**
 * Interfaz del servicio de tickets.
 */
export interface ITicketService {
  /** Obtener todos los tickets (filtrados por permisos del usuario) */
  obtenerTodos(): Promise<Ticket[]>;
  /** Obtener un ticket por su ID */
  obtenerPorId(id: string): Promise<Ticket | null>;
  /** Crear un nuevo ticket */
  crear(datos: DatosNuevoTicket, creadorId: string): Promise<Ticket>;
  /** Actualizar el estado de un ticket (transición de la máquina de estados) */
  actualizarEstado(id: string, nuevoEstado: Ticket["estado"]): Promise<Ticket>;
  /** Asignar un ticket a un usuario */
  asignar(ticketId: string, asignadoId: string): Promise<Ticket>;
  /** Obtener las respuestas/conversación de un ticket */
  obtenerRespuestas(ticketId: string): Promise<RespuestaTicket[]>;
  /** Añadir una respuesta al hilo de un ticket */
  agregarRespuesta(ticketId: string, autorId: string, contenido: string, adjuntos?: string[]): Promise<RespuestaTicket>;
}
