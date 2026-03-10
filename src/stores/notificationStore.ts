/**
 * @module stores/notificationStore
 * @description Store global de notificaciones con Zustand.
 * Gestiona las notificaciones in-app: recuento de no leídas,
 * marcar como leída, y simular nuevas notificaciones en modo mock.
 */

"use client";

import { create } from "zustand";
import { Notificacion } from "@/types";
import { mockNotificaciones } from "@/config/mock-data/notifications";

/** Forma del estado de notificaciones */
interface EstadoNotificaciones {
  /** Lista de todas las notificaciones del usuario */
  notificaciones: Notificacion[];
  /** Número de notificaciones sin leer */
  sinLeer: number;

  // --- Acciones ---

  /** Cargar las notificaciones del usuario (por ID) */
  cargarNotificaciones: (usuarioId: string) => void;
  /** Agregar una nueva notificación */
  agregarNotificacion: (notificacion: Notificacion) => void;
  /** Marcar una notificación como leída */
  marcarComoLeida: (id: string) => void;
  /** Marcar todas las notificaciones como leídas */
  marcarTodasComoLeidas: () => void;
}

/**
 * Store de Zustand para notificaciones in-app.
 */
export const useNotificationStore = create<EstadoNotificaciones>((set, get) => ({
  notificaciones: [],
  sinLeer: 0,

  cargarNotificaciones: (usuarioId) => {
    // Filtrar notificaciones del usuario actual
    const notisUsuario = mockNotificaciones.filter(
      (n) => n.usuario_id === usuarioId
    );
    const sinLeer = notisUsuario.filter((n) => !n.leida).length;
    set({ notificaciones: notisUsuario, sinLeer });
  },

  agregarNotificacion: (notificacion) => {
    const { notificaciones } = get();
    set({
      notificaciones: [notificacion, ...notificaciones],
      sinLeer: get().sinLeer + (notificacion.leida ? 0 : 1),
    });
  },

  marcarComoLeida: (id) => {
    const { notificaciones } = get();
    const actualizadas = notificaciones.map((n) =>
      n.id === id ? { ...n, leida: true } : n
    );
    const sinLeer = actualizadas.filter((n) => !n.leida).length;
    set({ notificaciones: actualizadas, sinLeer });
  },

  marcarTodasComoLeidas: () => {
    const { notificaciones } = get();
    const actualizadas = notificaciones.map((n) => ({ ...n, leida: true }));
    set({ notificaciones: actualizadas, sinLeer: 0 });
  },
}));
