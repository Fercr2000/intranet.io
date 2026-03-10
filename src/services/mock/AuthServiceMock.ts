/**
 * @module services/mock/AuthServiceMock
 * @description Implementación mock del servicio de autenticación.
 * Simula login/logout usando localStorage para persistir la sesión.
 * En producción se reemplaza por AuthServiceSupabase sin cambiar la UI.
 */

import { IAuthService, DatosLogin } from "@/services/interfaces";
import { Usuario } from "@/types";
import { mockUsuarios } from "@/config/mock-data/users";
import { STORAGE_KEY_AUTH } from "@/lib/constants";

/**
 * Servicio de autenticación con datos ficticios.
 * Busca el usuario por email en los datos mock y persiste la sesión en localStorage.
 */
export class AuthServiceMock implements IAuthService {
  /**
   * Simula el inicio de sesión.
   * Busca el email en los usuarios mock. La contraseña se ignora en modo mock.
   *
   * @param datos - Email y contraseña del usuario
   * @returns El usuario encontrado
   * @throws Error si el email no existe en los datos mock
   */
  async login(datos: DatosLogin): Promise<Usuario> {
    // Simular latencia de red
    await this.simularLatencia();

    const usuario = mockUsuarios.find(
      (u) => u.email.toLowerCase() === datos.email.toLowerCase()
    );

    if (!usuario) {
      throw new Error("Credenciales inválidas. Usuario no encontrado.");
    }

    // Persistir sesión en localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY_AUTH, JSON.stringify(usuario));
    }

    return usuario;
  }

  /**
   * Simula el cierre de sesión eliminando los datos de localStorage.
   */
  async logout(): Promise<void> {
    await this.simularLatencia();
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY_AUTH);
    }
  }

  /**
   * Recupera la sesión del usuario desde localStorage.
   *
   * @returns El usuario de la sesión activa o null si no hay sesión
   */
  async obtenerSesion(): Promise<Usuario | null> {
    if (typeof window === "undefined") return null;

    const datosGuardados = localStorage.getItem(STORAGE_KEY_AUTH);
    if (!datosGuardados) return null;

    try {
      return JSON.parse(datosGuardados) as Usuario;
    } catch {
      // Si los datos están corruptos, limpiar localStorage
      localStorage.removeItem(STORAGE_KEY_AUTH);
      return null;
    }
  }

  /** Simula una latencia de red de 300-600ms para mayor realismo */
  private simularLatencia(): Promise<void> {
    const ms = 300 + Math.random() * 300;
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
