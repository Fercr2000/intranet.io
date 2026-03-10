/**
 * @module services/interfaces/IUserService
 * @description Contrato del servicio de usuarios.
 * Define operaciones CRUD para la entidad Usuario.
 */

import { Usuario } from "@/types";

/**
 * Interfaz del servicio de usuarios.
 */
export interface IUserService {
  /** Obtener todos los usuarios del sistema */
  obtenerTodos(): Promise<Usuario[]>;
  /** Obtener un usuario por su ID. Devuelve null si no existe */
  obtenerPorId(id: string): Promise<Usuario | null>;
  /** Actualizar parcialmente los datos de un usuario */
  actualizar(id: string, datos: Partial<Usuario>): Promise<Usuario>;
  /** Buscar usuarios por texto (nombre, email, puesto o departamento) */
  buscar(texto: string): Promise<Usuario[]>;
}
