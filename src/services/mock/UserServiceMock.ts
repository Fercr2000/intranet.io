/**
 * @module services/mock/UserServiceMock
 * @description Implementación mock del servicio de usuarios.
 * Opera sobre el array de usuarios en memoria simulando operaciones CRUD.
 */

import { IUserService } from "@/services/interfaces";
import { Usuario } from "@/types";
import { mockUsuarios } from "@/config/mock-data/users";
import { mockDepartamentos } from "@/config/mock-data/departments";

/**
 * Servicio de usuarios con datos ficticios.
 * Mantiene una copia mutable del array mock para simular actualizaciones.
 */
export class UserServiceMock implements IUserService {
  /** Copia local de usuarios para poder mutar sin afectar los datos originales */
  private usuarios: Usuario[] = [...mockUsuarios];

  /**
   * Obtiene todos los usuarios del sistema.
   * @returns Lista completa de usuarios
   */
  async obtenerTodos(): Promise<Usuario[]> {
    await this.simularLatencia();
    return [...this.usuarios];
  }

  /**
   * Busca un usuario por su ID.
   * @param id - ID del usuario a buscar
   * @returns El usuario encontrado o null
   */
  async obtenerPorId(id: string): Promise<Usuario | null> {
    await this.simularLatencia();
    return this.usuarios.find((u) => u.id === id) ?? null;
  }

  /**
   * Actualiza parcialmente los datos de un usuario.
   * @param id - ID del usuario a actualizar
   * @param datos - Campos a actualizar
   * @returns El usuario actualizado
   * @throws Error si el usuario no existe
   */
  async actualizar(id: string, datos: Partial<Usuario>): Promise<Usuario> {
    await this.simularLatencia();
    const indice = this.usuarios.findIndex((u) => u.id === id);
    if (indice === -1) throw new Error("Usuario no encontrado");

    this.usuarios[indice] = { ...this.usuarios[indice], ...datos };
    return this.usuarios[indice];
  }

  /**
   * Busca usuarios por texto libre.
   * Compara contra nombre, apellidos, email, puesto y nombre del departamento.
   *
   * @param texto - Texto de búsqueda
   * @returns Lista de usuarios que coinciden con la búsqueda
   */
  async buscar(texto: string): Promise<Usuario[]> {
    await this.simularLatencia();
    const consulta = texto.toLowerCase();

    return this.usuarios.filter((usuario) => {
      // Obtener nombre del departamento para búsqueda
      const departamento = mockDepartamentos.find(
        (d) => d.id === usuario.departamento_id
      );
      const nombreDepartamento = departamento?.nombre.toLowerCase() ?? "";

      return (
        usuario.nombre.toLowerCase().includes(consulta) ||
        usuario.apellidos.toLowerCase().includes(consulta) ||
        usuario.email.toLowerCase().includes(consulta) ||
        usuario.puesto.toLowerCase().includes(consulta) ||
        nombreDepartamento.includes(consulta)
      );
    });
  }

  /** Simula latencia de red */
  private simularLatencia(): Promise<void> {
    const ms = 200 + Math.random() * 200;
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
