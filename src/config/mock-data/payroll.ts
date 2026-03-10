/**
 * @module config/mock-data/payroll
 * @description Datos de prueba para el módulo de nóminas.
 * Simula un historial de nóminas del usuario autenticado.
 */

import { Nomina } from "@/types";

/** Nóminas mock del usuario con sesión (usr-001 = Carlos García) */
export const mockNominas: Nomina[] = [
  {
    id: "nom-001",
    empleado_id: "usr-001",
    periodo: "2025-03",
    url_pdf: "/mock/nominas/nomina-2025-03.pdf",
    estado: "pendiente",
    importe_neto: 2850.75,
    created_at: "2025-03-01T00:00:00Z",
  },
  {
    id: "nom-002",
    empleado_id: "usr-001",
    periodo: "2025-02",
    url_pdf: "/mock/nominas/nomina-2025-02.pdf",
    estado: "pagada",
    importe_neto: 2850.75,
    created_at: "2025-02-01T00:00:00Z",
  },
  {
    id: "nom-003",
    empleado_id: "usr-001",
    periodo: "2025-01",
    url_pdf: "/mock/nominas/nomina-2025-01.pdf",
    estado: "pagada",
    importe_neto: 2850.75,
    created_at: "2025-01-01T00:00:00Z",
  },
  {
    id: "nom-004",
    empleado_id: "usr-001",
    periodo: "2024-12",
    url_pdf: "/mock/nominas/nomina-2024-12.pdf",
    estado: "pagada",
    importe_neto: 4275.50,
    created_at: "2024-12-01T00:00:00Z",
  },
  {
    id: "nom-005",
    empleado_id: "usr-001",
    periodo: "2024-11",
    url_pdf: "/mock/nominas/nomina-2024-11.pdf",
    estado: "pagada",
    importe_neto: 2850.75,
    created_at: "2024-11-01T00:00:00Z",
  },
  {
    id: "nom-006",
    empleado_id: "usr-003",
    periodo: "2025-03",
    url_pdf: "/mock/nominas/nomina-javier-2025-03.pdf",
    estado: "pendiente",
    importe_neto: 2200.00,
    created_at: "2025-03-01T00:00:00Z",
  },
];
