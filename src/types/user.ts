/**
 * @module types/user
 * @description Tipos de dominio para la entidad Usuario.
 * Define los roles, estados y la interfaz principal del usuario
 * tal como se almacena en la base de datos.
 */

/** Roles disponibles en el sistema de control de acceso (RBAC) */
export type RolUsuario = "empleado" | "administrador";

/** Estados posibles de un usuario dentro de la organización */
export type EstadoUsuario = "activo" | "vacaciones" | "fuera_de_oficina";

/**
 * Interfaz principal del usuario.
 * Mapea directamente con la tabla `usuarios` de la base de datos.
 */
export interface Usuario {
  /** Identificador único (UUID) */
  id: string;
  /** Correo electrónico corporativo */
  email: string;
  /** Nombre de pila */
  nombre: string;
  /** Apellidos */
  apellidos: string;
  /** URL de la foto de perfil (null si no tiene) */
  foto_url: string | null;
  /** ID del departamento al que pertenece */
  departamento_id: string;
  /** Rol del usuario en el sistema */
  rol: RolUsuario;
  /** Cargo o puesto que ocupa */
  puesto: string;
  /** Teléfono de contacto interno (null si no tiene) */
  telefono: string | null;
  /** Estado actual del usuario */
  estado: EstadoUsuario;
  /** Fecha de creación del registro en formato ISO 8601 */
  created_at: string;
}
