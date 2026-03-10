/**
 * @module config/mock-data/documents
 * @description Datos de prueba para el repositorio documental corporativo.
 * Incluye carpetas y documentos con diferentes categorías y permisos de rol.
 */

import { Documento, CarpetaDocumento } from "@/types";

/** Estructura de carpetas del repositorio documental */
export const mockCarpetas: CarpetaDocumento[] = [
  { id: "fld-001", nombre: "Políticas de empresa", padre_id: null },
  { id: "fld-002", nombre: "Manuales técnicos", padre_id: null },
  { id: "fld-003", nombre: "Formularios RRHH", padre_id: null },
  { id: "fld-004", nombre: "Contratos", padre_id: null },
  { id: "fld-005", nombre: "Procedimientos internos", padre_id: null },
  { id: "fld-006", nombre: "Guías de desarrollo", padre_id: "fld-002" },
];

/** Lista de documentos mock con permisos por rol */
export const mockDocumentos: Documento[] = [
  {
    id: "doc-001",
    nombre: "Política de Seguridad de la Información",
    categoria: "políticas",
    carpeta_id: "fld-001",
    url: "/mock/documentos/politica-seguridad.pdf",
    version: 3,
    subido_por: "usr-001",
    permisos: ["empleado", "administrador"],
    created_at: "2024-06-15T10:00:00Z",
  },
  {
    id: "doc-002",
    nombre: "Manual de Bienvenida",
    categoria: "manuales",
    carpeta_id: "fld-002",
    url: "/mock/documentos/manual-bienvenida.pdf",
    version: 2,
    subido_por: "usr-002",
    permisos: ["empleado", "administrador"],
    created_at: "2024-07-01T09:00:00Z",
  },
  {
    id: "doc-003",
    nombre: "Formulario de Solicitud de Vacaciones",
    categoria: "formularios",
    carpeta_id: "fld-003",
    url: "/mock/documentos/formulario-vacaciones.pdf",
    version: 1,
    subido_por: "usr-002",
    permisos: ["empleado", "administrador"],
    created_at: "2024-08-10T11:00:00Z",
  },
  {
    id: "doc-004",
    nombre: "Plantilla de Contrato Indefinido",
    categoria: "contratos",
    carpeta_id: "fld-004",
    url: "/mock/documentos/contrato-indefinido.pdf",
    version: 5,
    subido_por: "usr-002",
    permisos: ["administrador"],
    created_at: "2024-05-20T14:00:00Z",
  },
  {
    id: "doc-005",
    nombre: "Procedimiento de Alta de Empleados",
    categoria: "procedimientos",
    carpeta_id: "fld-005",
    url: "/mock/documentos/alta-empleados.pdf",
    version: 2,
    subido_por: "usr-002",
    permisos: ["administrador"],
    created_at: "2024-09-01T08:00:00Z",
  },
  {
    id: "doc-006",
    nombre: "Guía de Estilo de Código TypeScript",
    categoria: "manuales",
    carpeta_id: "fld-006",
    url: "/mock/documentos/guia-typescript.pdf",
    version: 1,
    subido_por: "usr-001",
    permisos: ["empleado", "administrador"],
    created_at: "2025-01-15T10:00:00Z",
  },
  {
    id: "doc-007",
    nombre: "Política de Teletrabajo",
    categoria: "políticas",
    carpeta_id: "fld-001",
    url: "/mock/documentos/politica-teletrabajo.pdf",
    version: 1,
    subido_por: "usr-002",
    permisos: ["empleado", "administrador"],
    created_at: "2025-02-01T09:30:00Z",
  },
  {
    id: "doc-008",
    nombre: "Procedimiento de Compras",
    categoria: "procedimientos",
    carpeta_id: "fld-005",
    url: "/mock/documentos/procedimiento-compras.pdf",
    version: 3,
    subido_por: "usr-004",
    permisos: ["administrador"],
    created_at: "2024-11-10T16:00:00Z",
  },
];
