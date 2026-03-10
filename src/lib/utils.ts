/**
 * @module lib/utils
 * @description Funciones utilitarias puras reutilizables en toda la aplicación.
 * Incluye la función `cn` para combinar clases de Tailwind de forma segura.
 */

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina clases CSS de forma inteligente usando clsx + tailwind-merge.
 * Resuelve conflictos entre clases de Tailwind (ej: "p-2" y "p-4" → "p-4").
 *
 * @param inputs - Lista de clases CSS, objetos condicionales o arrays.
 * @returns Cadena de clases CSS combinada sin conflictos.
 *
 * @example
 * cn("p-2 text-red-500", isActive && "bg-blue-500", "p-4")
 * // → "text-red-500 bg-blue-500 p-4"
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Genera las iniciales de un nombre completo (máximo 2 caracteres).
 *
 * @param nombre - Nombre del usuario
 * @param apellidos - Apellidos del usuario
 * @returns Iniciales en mayúsculas (ej: "JG" para "Juan García")
 */
export function obtenerIniciales(nombre: string, apellidos: string): string {
  const inicialNombre = nombre.charAt(0).toUpperCase();
  const inicialApellido = apellidos.charAt(0).toUpperCase();
  return `${inicialNombre}${inicialApellido}`;
}

/**
 * Formatea una fecha ISO a formato legible en español.
 *
 * @param fechaISO - Fecha en formato ISO 8601
 * @param opciones - Opciones de formato de Intl.DateTimeFormat
 * @returns Fecha formateada en español (ej: "10 de marzo de 2025")
 */
export function formatearFecha(
  fechaISO: string,
  opciones?: Intl.DateTimeFormatOptions
): string {
  const opcionesPorDefecto: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    ...opciones,
  };
  return new Date(fechaISO).toLocaleDateString("es-ES", opcionesPorDefecto);
}

/**
 * Formatea una fecha ISO a formato relativo (ej: "hace 2 horas").
 *
 * @param fechaISO - Fecha en formato ISO 8601
 * @returns Cadena con tiempo relativo en español
 */
export function tiempoRelativo(fechaISO: string): string {
  const ahora = new Date();
  const fecha = new Date(fechaISO);
  const diffMs = ahora.getTime() - fecha.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHoras = Math.floor(diffMin / 60);
  const diffDias = Math.floor(diffHoras / 24);

  if (diffMin < 1) return "Justo ahora";
  if (diffMin < 60) return `Hace ${diffMin} min`;
  if (diffHoras < 24) return `Hace ${diffHoras}h`;
  if (diffDias < 7) return `Hace ${diffDias}d`;
  return formatearFecha(fechaISO, { month: "short", day: "numeric" });
}

/**
 * Genera un ID único simple basado en timestamp + random.
 * Útil para mock data. En producción usar UUIDs de Supabase.
 *
 * @returns ID único como cadena
 */
export function generarId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Trunca un texto a la longitud máxima especificada, añadiendo "..." si se recorta.
 *
 * @param texto - Texto original
 * @param maxLength - Longitud máxima (por defecto 100)
 * @returns Texto truncado con "..." si excede el límite
 */
export function truncarTexto(texto: string, maxLength: number = 100): string {
  if (texto.length <= maxLength) return texto;
  return texto.substring(0, maxLength).trimEnd() + "...";
}
