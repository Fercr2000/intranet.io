/**
 * @module stores/authStore
 * @description Store global de autenticación con Zustand.
 * Gestiona el estado de la sesión del usuario: login, logout, carga inicial.
 * Persiste automáticamente en localStorage (modo mock).
 */

"use client";

import { create } from "zustand";
import { Usuario } from "@/types";
import { authService } from "@/lib/serviceFactory";

/** Forma del estado de autenticación */
interface EstadoAuth {
  /** Usuario actualmente autenticado (null si no hay sesión) */
  usuario: Usuario | null;
  /** Indica si se está verificando la sesión o haciendo login */
  cargando: boolean;
  /** Mensaje de error de la última operación fallida */
  error: string | null;
  /** Indica si ya se verificó la sesión al iniciar la app */
  inicializado: boolean;

  // --- Acciones ---

  /** Iniciar sesión con email y contraseña */
  login: (email: string, password: string) => Promise<void>;
  /** Cerrar sesión y limpiar el estado */
  logout: () => Promise<void>;
  /** Verificar si existe una sesión guardada (llamar al montar la app) */
  verificarSesion: () => Promise<void>;
  /** Actualizar los datos del usuario en el store (tras editar perfil) */
  actualizarUsuario: (datos: Partial<Usuario>) => void;
}

/**
 * Store de Zustand para la autenticación.
 *
 * @example
 * // En un componente:
 * const { usuario, login, logout } = useAuthStore();
 */
export const useAuthStore = create<EstadoAuth>((set, get) => ({
  // Estado inicial
  usuario: null,
  cargando: false,
  error: null,
  inicializado: false,

  login: async (email, password) => {
    set({ cargando: true, error: null });
    try {
      const usuario = await authService.login({ email, password });
      set({ usuario, cargando: false, error: null });
    } catch (err) {
      const mensaje = err instanceof Error ? err.message : "Error al iniciar sesión";
      set({ cargando: false, error: mensaje });
      throw err;
    }
  },

  logout: async () => {
    set({ cargando: true });
    try {
      await authService.logout();
      set({ usuario: null, cargando: false, error: null });
    } catch {
      set({ cargando: false });
    }
  },

  verificarSesion: async () => {
    // Evitar verificar múltiples veces
    if (get().inicializado) return;

    set({ cargando: true });
    try {
      const usuario = await authService.obtenerSesion();
      set({ usuario, cargando: false, inicializado: true });
    } catch {
      set({ usuario: null, cargando: false, inicializado: true });
    }
  },

  actualizarUsuario: (datos) => {
    const usuarioActual = get().usuario;
    if (!usuarioActual) return;
    set({ usuario: { ...usuarioActual, ...datos } });
  },
}));
