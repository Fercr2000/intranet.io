/**
 * @module config/mock-data/calendar
 * @description Datos de prueba para el calendario corporativo.
 * Incluye eventos de empresa, reuniones, festivos y vacaciones.
 */

import { EventoCalendario } from "@/types";

/** Eventos mock del calendario corporativo */
export const mockEventos: EventoCalendario[] = [
  {
    id: "evt-001",
    titulo: "Reunión general de empresa",
    descripcion: "Revisión trimestral de resultados y objetivos para Q2 2025",
    tipo: "evento_empresa",
    fecha_inicio: "2025-03-14T10:00:00Z",
    fecha_fin: "2025-03-14T12:00:00Z",
    creado_por: "usr-001",
  },
  {
    id: "evt-002",
    titulo: "Día de San José",
    descripcion: "Festivo nacional",
    tipo: "festivo",
    fecha_inicio: "2025-03-19T00:00:00Z",
    fecha_fin: "2025-03-19T23:59:59Z",
    creado_por: "usr-001",
  },
  {
    id: "evt-003",
    titulo: "Sprint Planning - Equipo Tech",
    descripcion: "Planificación del sprint 12 del equipo de desarrollo",
    tipo: "reunion",
    fecha_inicio: "2025-03-17T09:30:00Z",
    fecha_fin: "2025-03-17T11:00:00Z",
    creado_por: "usr-001",
  },
  {
    id: "evt-004",
    titulo: "Team Building - Actividad outdoor",
    descripcion: "Actividad de team building para toda la empresa. Lugar: Parque del Retiro",
    tipo: "evento_empresa",
    fecha_inicio: "2025-03-28T10:00:00Z",
    fecha_fin: "2025-03-28T14:00:00Z",
    creado_por: "usr-002",
  },
  {
    id: "evt-005",
    titulo: "Vacaciones Pedro Sánchez",
    descripcion: "Período vacacional aprobado",
    tipo: "vacaciones",
    fecha_inicio: "2025-03-20T00:00:00Z",
    fecha_fin: "2025-03-28T23:59:59Z",
    creado_por: "usr-005",
  },
  {
    id: "evt-006",
    titulo: "Semana Santa - Jueves Santo",
    descripcion: "Festivo nacional",
    tipo: "festivo",
    fecha_inicio: "2025-04-17T00:00:00Z",
    fecha_fin: "2025-04-17T23:59:59Z",
    creado_por: "usr-001",
  },
  {
    id: "evt-007",
    titulo: "Semana Santa - Viernes Santo",
    descripcion: "Festivo nacional",
    tipo: "festivo",
    fecha_inicio: "2025-04-18T00:00:00Z",
    fecha_fin: "2025-04-18T23:59:59Z",
    creado_por: "usr-001",
  },
  {
    id: "evt-008",
    titulo: "Revisión de desempeño Q1",
    descripcion: "Reuniones individuales de evaluación del primer trimestre",
    tipo: "reunion",
    fecha_inicio: "2025-04-07T09:00:00Z",
    fecha_fin: "2025-04-11T18:00:00Z",
    creado_por: "usr-002",
  },
];
