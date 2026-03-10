/**
 * @module types/department
 * @description Tipos de dominio para la entidad Departamento.
 * Los departamentos agrupan a los empleados y tienen un responsable asignado.
 */

/**
 * Interfaz del departamento.
 * Mapea con la tabla `departamentos` de la base de datos.
 */
export interface Departamento {
  /** Identificador único */
  id: string;
  /** Nombre del departamento (ej: "Recursos Humanos") */
  nombre: string;
  /** Descripción breve de las funciones del departamento */
  descripcion: string;
  /** ID del usuario responsable del departamento */
  responsable_id: string;
  /** Fecha de creación del registro */
  created_at: string;
}
