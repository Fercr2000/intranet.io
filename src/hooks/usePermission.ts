/**
 * @module hooks/usePermission
 * @description Hook reutilizable de control de acceso basado en roles (RBAC).
 * Permite verificar si el usuario actual tiene el rol necesario para
 * acceder a una funcionalidad o sección.
 *
 * Roles disponibles: empleado, administrador.
 * Los administradores tienen todos los permisos de empleados más funciones de gestión.
 *
 * @example
 * const { tienePermiso, esAdmin } = usePermission();
 * if (!esAdmin) return <AccesoDenegado />;
 */

"use client";

import { useAuthStore } from "@/stores/authStore";
import { RolUsuario } from "@/types";

/** Jerarquía de roles: un administrador tiene todos los permisos */
const JERARQUIA_ROLES: Record<RolUsuario, number> = {
  empleado: 1,
  administrador: 2,
};

/**
 * Hook de permisos RBAC.
 * Expone funciones para verificar roles del usuario autenticado.
 */
export function usePermission() {
  const usuario = useAuthStore((estado) => estado.usuario);

  /**
   * Verifica si el usuario tiene al menos el rol mínimo requerido.
   * La jerarquía es: empleado < administrador.
   *
   * @param rolMinimo - Rol mínimo necesario para acceder
   * @returns true si el usuario cumple con el rol mínimo
   */
  const tienePermiso = (rolMinimo: RolUsuario): boolean => {
    if (!usuario) return false;
    return JERARQUIA_ROLES[usuario.rol] >= JERARQUIA_ROLES[rolMinimo];
  };

  /**
   * Verifica si el usuario tiene exactamente un rol específico.
   *
   * @param rol - Rol exacto a verificar
   * @returns true si el usuario tiene exactamente ese rol
   */
  const tieneRol = (rol: RolUsuario): boolean => {
    return usuario?.rol === rol;
  };

  return {
    /** El usuario autenticado */
    usuario,
    /** Verifica si tiene al menos el rol mínimo */
    tienePermiso,
    /** Verifica si tiene exactamente el rol indicado */
    tieneRol,
    /** Atajo: ¿es administrador? */
    esAdmin: usuario?.rol === "administrador",
    /** Atajo: ¿puede aprobar solicitudes? (solo administradores) */
    esResponsable: tienePermiso("administrador"),
    /** ¿Hay un usuario autenticado? */
    estaAutenticado: !!usuario,
  };
}
