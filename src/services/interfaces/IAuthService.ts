/**
 * @module services/interfaces/IAuthService
 * @description Contrato del servicio de autenticación.
 * Define las operaciones de login, logout y gestión de sesión.
 * Implementado por AuthServiceMock (datos ficticios) y AuthServiceSupabase (futuro).
 */

import { Usuario } from "@/types";

/**
 * Datos necesarios para iniciar sesión.
 * En modo mock, el email es suficiente para seleccionar un usuario.
 */
export interface DatosLogin {
  /** Correo electrónico del usuario */
  email: string;
  /** Contraseña (ignorada en modo mock) */
  password: string;
}

/**
 * Interfaz del servicio de autenticación.
 * Cualquier implementación (mock o real) debe cumplir este contrato.
 */
export interface IAuthService {
  /** Iniciar sesión con email y contraseña */
  login(datos: DatosLogin): Promise<Usuario>;
  /** Cerrar la sesión actual */
  logout(): Promise<void>;
  /** Obtener el usuario de la sesión actual (null si no hay sesión) */
  obtenerSesion(): Promise<Usuario | null>;
}
