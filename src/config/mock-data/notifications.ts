/**
 * @module config/mock-data/notifications
 * @description Datos de prueba para las notificaciones in-app.
 * Simula notificaciones de diferentes tipos con payload JSON.
 */

import { Notificacion } from "@/types";

/** Lista de notificaciones mock para el usuario con sesión activa */
export const mockNotificaciones: Notificacion[] = [
  {
    id: "not-001",
    usuario_id: "usr-001",
    tipo: "ticket_actualizado",
    mensaje: "El ticket #TCK-001 ha sido actualizado por Raúl Jiménez",
    leida: false,
    payload_json: { ticket_id: "tck-001" },
    created_at: "2025-03-10T08:30:00Z",
  },
  {
    id: "not-002",
    usuario_id: "usr-001",
    tipo: "nuevo_mensaje",
    mensaje: "María Fernández te ha enviado un mensaje",
    leida: false,
    payload_json: { conversacion_id: "conv-001" },
    created_at: "2025-03-10T07:15:00Z",
  },
  {
    id: "not-003",
    usuario_id: "usr-001",
    tipo: "anuncio",
    mensaje: "Reunión general de empresa el viernes 14 de marzo a las 10:00",
    leida: true,
    payload_json: { evento_id: "evt-001" },
    created_at: "2025-03-09T16:00:00Z",
  },
  {
    id: "not-004",
    usuario_id: "usr-001",
    tipo: "documento_nuevo",
    mensaje: "Se ha publicado una nueva Política de Teletrabajo",
    leida: true,
    payload_json: { documento_id: "doc-007" },
    created_at: "2025-03-08T11:00:00Z",
  },
  {
    id: "not-005",
    usuario_id: "usr-003",
    tipo: "vacacion_aprobada",
    mensaje: "Tu solicitud de vacaciones del 20 al 28 de marzo ha sido aprobada",
    leida: false,
    payload_json: { vacacion_id: "vac-001" },
    created_at: "2025-03-07T14:00:00Z",
  },
];
