/**
 * @module config/mock-data/departments
 * @description Datos de prueba para los departamentos de la Diócesis de Jaén.
 * Estructura administrativa adaptada a una organización eclesiástica.
 * Los IDs de responsable_id apuntan a usuarios del archivo users.ts.
 */

import { Departamento } from "@/types";

/**
 * Lista de departamentos de la Diócesis.
 * Cada departamento tiene un responsable (administrador) asignado.
 */
export const mockDepartamentos: Departamento[] = [
  {
    id: "dep-001",
    nombre: "Secretaría General",
    descripcion: "Administración general, registro, archivo y gestión documental",
    responsable_id: "usr-001",
    created_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "dep-002",
    nombre: "Recursos Humanos",
    descripcion: "Gestión de personal, nóminas, formación y bienestar laboral",
    responsable_id: "usr-002",
    created_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "dep-003",
    nombre: "Economato",
    descripcion: "Contabilidad, presupuestos, tesorería y patrimonio diocesano",
    responsable_id: "usr-004",
    created_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "dep-004",
    nombre: "Comunicación y Pastoral",
    descripcion: "Coordinación pastoral, comunicación institucional y acción social",
    responsable_id: "usr-008",
    created_at: "2024-01-01T00:00:00Z",
  },
];
