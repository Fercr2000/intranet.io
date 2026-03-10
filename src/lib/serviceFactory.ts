/**
 * @module lib/serviceFactory
 * @description Fábrica de servicios — punto central de inyección de dependencias.
 *
 * Este archivo es el ÚNICO que necesita cambiar al migrar de mock a Supabase.
 * Según la variable de entorno NEXT_PUBLIC_USE_MOCK, instancia la implementación
 * correspondiente de cada servicio.
 *
 * @example
 * // En cualquier componente o hook:
 * import { authService, userService } from "@/lib/serviceFactory";
 * const usuario = await userService.obtenerPorId("usr-001");
 */

import { IAuthService, IUserService, ITicketService, IChatService } from "@/services/interfaces";
import { AuthServiceMock } from "@/services/mock/AuthServiceMock";
import { UserServiceMock } from "@/services/mock/UserServiceMock";
import { TicketServiceMock } from "@/services/mock/TicketServiceMock";
import { ChatServiceMock } from "@/services/mock/ChatServiceMock";

/** Determina si la app funciona con datos ficticios o conexión real */
const esMock = process.env.NEXT_PUBLIC_USE_MOCK === "true";

/**
 * Servicio de autenticación.
 * En mock: usa localStorage. En producción: usará Supabase Auth.
 */
export const authService: IAuthService = esMock
  ? new AuthServiceMock()
  : new AuthServiceMock(); // TODO: reemplazar por AuthServiceSupabase

/**
 * Servicio de usuarios.
 * En mock: datos estáticos. En producción: tabla `usuarios` de Supabase.
 */
export const userService: IUserService = esMock
  ? new UserServiceMock()
  : new UserServiceMock(); // TODO: reemplazar por UserServiceSupabase

/**
 * Servicio de tickets.
 * En mock: datos estáticos. En producción: tabla `tickets` de Supabase.
 */
export const ticketService: ITicketService = esMock
  ? new TicketServiceMock()
  : new TicketServiceMock(); // TODO: reemplazar por TicketServiceSupabase

/**
 * Servicio de chat.
 * En mock: datos estáticos con setTimeout. En producción: Supabase Realtime.
 */
export const chatService: IChatService = esMock
  ? new ChatServiceMock()
  : new ChatServiceMock(); // TODO: reemplazar por ChatServiceSupabase
