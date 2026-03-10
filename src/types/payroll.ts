/**
 * @module types/payroll
 * @description Tipos de dominio para el módulo de nóminas.
 * Las nóminas son documentos sensibles con acceso restringido.
 */

/** Estados posibles de una nómina */
export type EstadoNomina = "pagada" | "pendiente";

/**
 * Interfaz de una nómina.
 * Mapea con la tabla `nominas`.
 */
export interface Nomina {
  /** Identificador único */
  id: string;
  /** ID del empleado propietario de la nómina */
  empleado_id: string;
  /** Período de la nómina (formato "YYYY-MM", ej: "2025-03") */
  periodo: string;
  /** URL del PDF de la nómina (en producción será una signed URL) */
  url_pdf: string;
  /** Estado de pago de la nómina */
  estado: EstadoNomina;
  /** Importe neto a percibir en euros */
  importe_neto: number;
  /** Fecha de generación de la nómina */
  created_at: string;
}
