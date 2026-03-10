/**
 * @module config/mock-data/schedule
 * @description Datos de prueba para horarios semanales y gestión de ausencias.
 *
 * Horarios: vista semanal con bloques de actividad por día.
 * Ausencias: solicitudes de vacaciones, asuntos propios, teletrabajo y permisos.
 * Balance: saldo de días según normativa española (ET + convenio).
 */

import {
  HorarioSemanal,
  SolicitudAusencia,
  BalanceAusencias,
  Horario,
  Vacacion,
} from "@/types";

// =============================================================================
// HORARIOS SEMANALES (nuevo formato con bloques por día)
// =============================================================================

/** Horarios semanales mock — semana actual del empleado usr-001 (Carlos García) */
export const mockHorariosSemanales: HorarioSemanal[] = [
  {
    id: "hsem-001",
    empleado_id: "usr-001",
    semana: "2025-W11",
    dias: [
      {
        dia: "lunes",
        bloques: [
          { inicio: "09:00", fin: "14:00", tipo: "oficina", titulo: "Trabajo presencial" },
          { inicio: "14:00", fin: "15:00", tipo: "libre", titulo: "Comida" },
          { inicio: "15:00", fin: "18:00", tipo: "oficina", titulo: "Trabajo presencial" },
        ],
      },
      {
        dia: "martes",
        bloques: [
          { inicio: "09:00", fin: "10:30", tipo: "oficina", titulo: "Trabajo presencial" },
          { inicio: "10:30", fin: "11:30", tipo: "reunion", titulo: "Standup + Sprint Planning" },
          { inicio: "11:30", fin: "14:00", tipo: "oficina", titulo: "Desarrollo" },
          { inicio: "14:00", fin: "15:00", tipo: "libre", titulo: "Comida" },
          { inicio: "15:00", fin: "18:00", tipo: "oficina", titulo: "Trabajo presencial" },
        ],
      },
      {
        dia: "miercoles",
        bloques: [
          { inicio: "09:00", fin: "14:00", tipo: "teletrabajo", titulo: "Teletrabajo" },
          { inicio: "14:00", fin: "15:00", tipo: "libre", titulo: "Comida" },
          { inicio: "15:00", fin: "17:00", tipo: "teletrabajo", titulo: "Teletrabajo" },
          { inicio: "17:00", fin: "18:00", tipo: "formacion", titulo: "Curso Next.js avanzado" },
        ],
      },
      {
        dia: "jueves",
        bloques: [
          { inicio: "09:00", fin: "11:00", tipo: "oficina", titulo: "Trabajo presencial" },
          { inicio: "11:00", fin: "12:00", tipo: "reunion", titulo: "Reunión de departamento" },
          { inicio: "12:00", fin: "14:00", tipo: "oficina", titulo: "Desarrollo" },
          { inicio: "14:00", fin: "15:00", tipo: "libre", titulo: "Comida" },
          { inicio: "15:00", fin: "18:00", tipo: "oficina", titulo: "Trabajo presencial" },
        ],
      },
      {
        dia: "viernes",
        bloques: [
          { inicio: "08:00", fin: "15:00", tipo: "oficina", titulo: "Jornada intensiva" },
        ],
      },
      {
        dia: "sabado",
        bloques: [],
      },
      {
        dia: "domingo",
        bloques: [],
      },
    ],
  },
  {
    id: "hsem-002",
    empleado_id: "usr-003",
    semana: "2025-W11",
    dias: [
      {
        dia: "lunes",
        bloques: [
          { inicio: "08:00", fin: "15:00", tipo: "oficina", titulo: "Jornada intensiva" },
        ],
      },
      {
        dia: "martes",
        bloques: [
          { inicio: "08:00", fin: "12:00", tipo: "oficina", titulo: "Trabajo presencial" },
          { inicio: "12:00", fin: "13:00", tipo: "reunion", titulo: "Revisión de código" },
          { inicio: "13:00", fin: "15:00", tipo: "oficina", titulo: "Desarrollo" },
        ],
      },
      {
        dia: "miercoles",
        bloques: [
          { inicio: "08:00", fin: "15:00", tipo: "teletrabajo", titulo: "Teletrabajo" },
        ],
      },
      {
        dia: "jueves",
        bloques: [
          { inicio: "08:00", fin: "15:00", tipo: "oficina", titulo: "Jornada intensiva" },
        ],
      },
      {
        dia: "viernes",
        bloques: [
          { inicio: "08:00", fin: "15:00", tipo: "oficina", titulo: "Jornada intensiva" },
        ],
      },
      { dia: "sabado", bloques: [] },
      { dia: "domingo", bloques: [] },
    ],
  },
];

// =============================================================================
// SOLICITUDES DE AUSENCIA (antes "vacaciones")
// =============================================================================

/** Solicitudes de ausencia mock en diferentes estados y tipos */
export const mockSolicitudesAusencia: SolicitudAusencia[] = [
  {
    id: "aus-001",
    empleado_id: "usr-005",
    tipo: "vacaciones",
    fecha_inicio: "2025-03-20T00:00:00Z",
    fecha_fin: "2025-03-28T23:59:59Z",
    motivo: "Vacaciones de Semana Santa",
    estado: "aprobada",
    aprobado_por: "usr-001",
    created_at: "2025-03-01T10:00:00Z",
  },
  {
    id: "aus-002",
    empleado_id: "usr-003",
    tipo: "asuntos_propios",
    fecha_inicio: "2025-04-21T00:00:00Z",
    fecha_fin: "2025-04-21T23:59:59Z",
    motivo: "Gestión personal",
    estado: "pendiente",
    aprobado_por: null,
    created_at: "2025-03-08T14:30:00Z",
  },
  {
    id: "aus-003",
    empleado_id: "usr-007",
    tipo: "teletrabajo",
    fecha_inicio: "2025-03-12T00:00:00Z",
    fecha_fin: "2025-03-14T23:59:59Z",
    motivo: "Teletrabajo por obras en oficina",
    estado: "aprobada",
    aprobado_por: "usr-008",
    created_at: "2025-03-05T09:00:00Z",
  },
  {
    id: "aus-004",
    empleado_id: "usr-006",
    tipo: "permiso_retribuido",
    fecha_inicio: "2025-05-12T00:00:00Z",
    fecha_fin: "2025-05-13T23:59:59Z",
    motivo: "Mudanza (ET art. 37.3.c)",
    estado: "aprobada",
    aprobado_por: "usr-002",
    created_at: "2025-04-28T11:00:00Z",
  },
  {
    id: "aus-005",
    empleado_id: "usr-001",
    tipo: "vacaciones",
    fecha_inicio: "2025-07-14T00:00:00Z",
    fecha_fin: "2025-07-25T23:59:59Z",
    motivo: "Vacaciones de verano",
    estado: "pendiente",
    aprobado_por: null,
    created_at: "2025-03-10T08:00:00Z",
  },
  {
    id: "aus-006",
    empleado_id: "usr-001",
    tipo: "asuntos_propios",
    fecha_inicio: "2025-02-14T00:00:00Z",
    fecha_fin: "2025-02-14T23:59:59Z",
    motivo: "Cita médica",
    estado: "aprobada",
    aprobado_por: "usr-002",
    created_at: "2025-02-10T09:00:00Z",
  },
  {
    id: "aus-007",
    empleado_id: "usr-001",
    tipo: "teletrabajo",
    fecha_inicio: "2025-03-12T00:00:00Z",
    fecha_fin: "2025-03-12T23:59:59Z",
    motivo: "Teletrabajo miércoles",
    estado: "aprobada",
    aprobado_por: "usr-002",
    created_at: "2025-03-09T10:00:00Z",
  },
];

// =============================================================================
// BALANCE DE AUSENCIAS
// =============================================================================

/**
 * Balance de días de ausencia por empleado para el año 2025.
 * Basado en normativa española:
 * - Vacaciones: 22 días laborables (≈ 30 naturales según ET art. 38)
 * - Asuntos propios: 3 días (según convenio tipo)
 * - Teletrabajo: 8 días/mes (acuerdo individual — Ley 10/2021)
 */
export const mockBalanceAusencias: BalanceAusencias[] = [
  {
    empleado_id: "usr-001",
    anio: 2025,
    vacaciones_asignadas: 22,
    vacaciones_consumidas: 5,
    asuntos_propios_asignados: 3,
    asuntos_propios_consumidos: 1,
    teletrabajo_dias_mes: 8,
    teletrabajo_consumidos_mes: 4,
  },
  {
    empleado_id: "usr-003",
    anio: 2025,
    vacaciones_asignadas: 22,
    vacaciones_consumidas: 0,
    asuntos_propios_asignados: 3,
    asuntos_propios_consumidos: 0,
    teletrabajo_dias_mes: 4,
    teletrabajo_consumidos_mes: 2,
  },
  {
    empleado_id: "usr-005",
    anio: 2025,
    vacaciones_asignadas: 22,
    vacaciones_consumidas: 7,
    asuntos_propios_asignados: 3,
    asuntos_propios_consumidos: 2,
    teletrabajo_dias_mes: 0,
    teletrabajo_consumidos_mes: 0,
  },
];

// =============================================================================
// DATOS LEGACY (mantener para compatibilidad)
// =============================================================================

/** @deprecated Usar mockHorariosSemanales. Horarios antiguos en formato simple */
export const mockHorarios: Horario[] = [
  { id: "hor-001", empleado_id: "usr-001", semana: "2025-W10", entrada: "09:00", salida: "18:00", tipo: "normal" },
  { id: "hor-002", empleado_id: "usr-001", semana: "2025-W11", entrada: "09:00", salida: "18:00", tipo: "normal" },
  { id: "hor-003", empleado_id: "usr-003", semana: "2025-W10", entrada: "08:00", salida: "15:00", tipo: "intensiva" },
  { id: "hor-004", empleado_id: "usr-009", semana: "2025-W10", entrada: "07:00", salida: "15:00", tipo: "guardia" },
];

/** @deprecated Usar mockSolicitudesAusencia. Solicitudes de vacaciones en formato antiguo */
export const mockVacaciones: Vacacion[] = [
  { id: "vac-001", empleado_id: "usr-005", fecha_inicio: "2025-03-20T00:00:00Z", fecha_fin: "2025-03-28T23:59:59Z", motivo: "Vacaciones de primavera", estado: "aprobada", aprobado_por: "usr-001", created_at: "2025-03-01T10:00:00Z" },
  { id: "vac-002", empleado_id: "usr-003", fecha_inicio: "2025-04-21T00:00:00Z", fecha_fin: "2025-04-25T23:59:59Z", motivo: "Asuntos personales", estado: "pendiente", aprobado_por: null, created_at: "2025-03-08T14:30:00Z" },
  { id: "vac-003", empleado_id: "usr-007", fecha_inicio: "2025-03-10T00:00:00Z", fecha_fin: "2025-03-14T23:59:59Z", motivo: "Viaje familiar", estado: "aprobada", aprobado_por: "usr-008", created_at: "2025-02-20T09:00:00Z" },
  { id: "vac-004", empleado_id: "usr-006", fecha_inicio: "2025-05-12T00:00:00Z", fecha_fin: "2025-05-16T23:59:59Z", motivo: "Vacaciones de verano anticipadas", estado: "rechazada", aprobado_por: "usr-002", created_at: "2025-03-05T11:00:00Z" },
];
