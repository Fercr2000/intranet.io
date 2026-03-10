/**
 * @module types/document
 * @description Tipos de dominio para la gestión documental.
 * Define documentos, carpetas y sus permisos de acceso por rol.
 */

import { RolUsuario } from "./user";

/** Categorías de documentos corporativos */
export type CategoriaDocumento =
  | "manuales"
  | "políticas"
  | "formularios"
  | "contratos"
  | "procedimientos";

/**
 * Interfaz de un documento corporativo.
 * Mapea con la tabla `documentos`.
 */
export interface Documento {
  /** Identificador único */
  id: string;
  /** Nombre del documento */
  nombre: string;
  /** Categoría a la que pertenece */
  categoria: CategoriaDocumento;
  /** ID de la carpeta padre (null si está en la raíz) */
  carpeta_id: string | null;
  /** URL de descarga del archivo */
  url: string;
  /** Número de versión actual del documento */
  version: number;
  /** ID del usuario que subió el documento */
  subido_por: string;
  /** Roles que tienen acceso a este documento */
  permisos: RolUsuario[];
  /** Fecha de creación */
  created_at: string;
}

/**
 * Carpeta del repositorio documental.
 * Permite organizar documentos en árbol jerárquico.
 */
export interface CarpetaDocumento {
  /** Identificador único */
  id: string;
  /** Nombre de la carpeta */
  nombre: string;
  /** ID de la carpeta padre (null si es raíz) */
  padre_id: string | null;
}
