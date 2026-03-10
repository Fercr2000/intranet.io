/**
 * @module config/mock-data/tickets
 * @description Datos de prueba para tickets de soporte y sus respuestas.
 * Incluye tickets en diferentes estados y prioridades para probar
 * la máquina de estados completa.
 */

import { Ticket, RespuestaTicket } from "@/types";

/** Lista de tickets mock con variedad de estados y prioridades */
export const mockTickets: Ticket[] = [
  {
    id: "tck-001",
    asunto: "No puedo acceder a la VPN",
    descripcion: "Desde ayer por la tarde no consigo conectarme a la VPN corporativa. He probado a reiniciar el cliente y el equipo sin éxito.",
    categoria: "Red y conectividad",
    prioridad: "alta",
    estado: "en_progreso",
    creador_id: "usr-003",
    asignado_id: "usr-009",
    departamento_id: "dep-001",
    created_at: "2025-03-08T10:30:00Z",
    updated_at: "2025-03-08T14:00:00Z",
  },
  {
    id: "tck-002",
    asunto: "Solicitud de nuevo monitor",
    descripcion: "Necesito un segundo monitor para el puesto de trabajo. El actual es de 21 pulgadas y necesito más espacio de pantalla para diseño.",
    categoria: "Hardware",
    prioridad: "baja",
    estado: "abierto",
    creador_id: "usr-005",
    asignado_id: null,
    departamento_id: "dep-001",
    created_at: "2025-03-09T08:15:00Z",
    updated_at: "2025-03-09T08:15:00Z",
  },
  {
    id: "tck-003",
    asunto: "Error en el sistema de nóminas",
    descripcion: "El importe reflejado en la nómina de febrero no coincide con lo esperado. Faltan los complementos de productividad.",
    categoria: "Software",
    prioridad: "urgente",
    estado: "esperando_respuesta",
    creador_id: "usr-010",
    asignado_id: "usr-002",
    departamento_id: "dep-002",
    created_at: "2025-03-07T11:00:00Z",
    updated_at: "2025-03-09T09:00:00Z",
  },
  {
    id: "tck-004",
    asunto: "Acceso a carpeta compartida de Finanzas",
    descripcion: "Necesito permisos de lectura para la carpeta de informes trimestrales en el servidor compartido.",
    categoria: "Accesos y permisos",
    prioridad: "media",
    estado: "resuelto",
    creador_id: "usr-007",
    asignado_id: "usr-009",
    departamento_id: "dep-001",
    created_at: "2025-03-05T15:20:00Z",
    updated_at: "2025-03-06T10:00:00Z",
  },
  {
    id: "tck-005",
    asunto: "Outlook no sincroniza el calendario",
    descripcion: "Las reuniones creadas en Outlook no aparecen en el calendario del móvil. Uso un iPhone 15 con la app de Outlook.",
    categoria: "Correo electrónico",
    prioridad: "media",
    estado: "cerrado",
    creador_id: "usr-006",
    asignado_id: "usr-009",
    departamento_id: "dep-001",
    created_at: "2025-03-01T09:45:00Z",
    updated_at: "2025-03-03T16:30:00Z",
  },
  {
    id: "tck-006",
    asunto: "Instalación de Adobe Creative Suite",
    descripcion: "Necesito que se instale Adobe Creative Suite en mi equipo para los trabajos de diseño gráfico del departamento comercial.",
    categoria: "Software",
    prioridad: "media",
    estado: "abierto",
    creador_id: "usr-008",
    asignado_id: null,
    departamento_id: "dep-001",
    created_at: "2025-03-10T07:30:00Z",
    updated_at: "2025-03-10T07:30:00Z",
  },
];

/** Respuestas/mensajes en los hilos de conversación de los tickets */
export const mockRespuestasTicket: RespuestaTicket[] = [
  {
    id: "resp-001",
    ticket_id: "tck-001",
    autor_id: "usr-009",
    contenido: "He revisado los logs del servidor VPN. Parece que tu certificado ha expirado. Te envío uno nuevo por correo. Prueba a importarlo y reconectarte.",
    adjuntos: [],
    created_at: "2025-03-08T14:00:00Z",
  },
  {
    id: "resp-002",
    ticket_id: "tck-001",
    autor_id: "usr-003",
    contenido: "He importado el certificado pero sigue dando error 'TLS handshake failed'. Adjunto captura del error.",
    adjuntos: ["error_vpn_screenshot.png"],
    created_at: "2025-03-08T15:30:00Z",
  },
  {
    id: "resp-003",
    ticket_id: "tck-003",
    autor_id: "usr-002",
    contenido: "Hemos revisado la nómina. Efectivamente falta el complemento de productividad. ¿Puedes confirmar el importe que esperabas recibir?",
    adjuntos: [],
    created_at: "2025-03-09T09:00:00Z",
  },
  {
    id: "resp-004",
    ticket_id: "tck-004",
    autor_id: "usr-009",
    contenido: "Permisos de lectura concedidos. Puedes acceder a la carpeta \\\\servidor\\finanzas\\informes-trimestrales.",
    adjuntos: [],
    created_at: "2025-03-06T10:00:00Z",
  },
  {
    id: "resp-005",
    ticket_id: "tck-005",
    autor_id: "usr-009",
    contenido: "El problema estaba en la configuración de ActiveSync. He rehecho la conexión y ahora sincroniza correctamente. ¿Puedes confirmar que te funciona?",
    adjuntos: [],
    created_at: "2025-03-02T11:00:00Z",
  },
  {
    id: "resp-006",
    ticket_id: "tck-005",
    autor_id: "usr-006",
    contenido: "¡Perfecto, ya funciona! Muchas gracias por la rapidez. 👍",
    adjuntos: [],
    created_at: "2025-03-03T16:30:00Z",
  },
];
