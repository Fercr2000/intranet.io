/**
 * @module config/mock-data/chat
 * @description Datos de prueba para el sistema de chat interno.
 * Incluye conversaciones individuales, canales de departamento y mensajes.
 */

import { Conversacion, MensajeChat } from "@/types";

/** Conversaciones mock: individuales y canales de departamento */
export const mockConversaciones: Conversacion[] = [
  {
    id: "conv-001",
    tipo: "individual",
    participantes: ["usr-001", "usr-002"],
    created_at: "2025-02-15T09:00:00Z",
  },
  {
    id: "conv-002",
    tipo: "individual",
    participantes: ["usr-001", "usr-003"],
    created_at: "2025-03-01T10:00:00Z",
  },
  {
    id: "conv-003",
    tipo: "departamento",
    participantes: ["usr-001", "usr-003", "usr-005", "usr-009"],
    nombre: "Canal Tecnología",
    created_at: "2024-06-01T08:00:00Z",
  },
  {
    id: "conv-004",
    tipo: "departamento",
    participantes: ["usr-002", "usr-006"],
    nombre: "Canal RRHH",
    created_at: "2024-06-01T08:00:00Z",
  },
];

/** Mensajes mock dentro de las conversaciones */
export const mockMensajes: MensajeChat[] = [
  {
    id: "msg-001",
    conversacion_id: "conv-001",
    autor_id: "usr-002",
    contenido: "Hola Carlos, ¿puedes revisar las vacaciones pendientes de aprobación?",
    adjunto_url: null,
    leido: true,
    created_at: "2025-03-10T07:00:00Z",
  },
  {
    id: "msg-002",
    conversacion_id: "conv-001",
    autor_id: "usr-001",
    contenido: "Claro, las reviso esta mañana. ¿Hay algo urgente?",
    adjunto_url: null,
    leido: true,
    created_at: "2025-03-10T07:05:00Z",
  },
  {
    id: "msg-003",
    conversacion_id: "conv-001",
    autor_id: "usr-002",
    contenido: "Diego Hernández tiene una solicitud para la semana que viene. Necesita confirmación antes del miércoles.",
    adjunto_url: null,
    leido: false,
    created_at: "2025-03-10T07:15:00Z",
  },
  {
    id: "msg-004",
    conversacion_id: "conv-002",
    autor_id: "usr-003",
    contenido: "Carlos, he terminado la feature del módulo de tickets. ¿Puedo hacer el merge a main?",
    adjunto_url: null,
    leido: true,
    created_at: "2025-03-09T16:00:00Z",
  },
  {
    id: "msg-005",
    conversacion_id: "conv-002",
    autor_id: "usr-001",
    contenido: "Perfecto, hazlo directamente. Ya revisé el PR esta mañana.",
    adjunto_url: null,
    leido: true,
    created_at: "2025-03-09T16:10:00Z",
  },
  {
    id: "msg-006",
    conversacion_id: "conv-003",
    autor_id: "usr-001",
    contenido: "Equipo, recordad que mañana tenemos la daily a las 9:30 en vez de a las 9:00.",
    adjunto_url: null,
    leido: true,
    created_at: "2025-03-09T18:00:00Z",
  },
  {
    id: "msg-007",
    conversacion_id: "conv-003",
    autor_id: "usr-009",
    contenido: "Recibido 👍",
    adjunto_url: null,
    leido: true,
    created_at: "2025-03-09T18:05:00Z",
  },
];
