/**
 * @module components/ui/Avatar
 * @description Componente de avatar para mostrar fotos de perfil de usuario.
 * Muestra las iniciales del usuario como fallback si la imagen no carga.
 */

import * as React from "react";
import { cn, obtenerIniciales } from "@/lib/utils";

/** Props del componente Avatar */
interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** URL de la imagen de perfil */
  src?: string | null;
  /** Nombre del usuario (para iniciales como fallback) */
  nombre?: string;
  /** Apellidos del usuario (para iniciales como fallback) */
  apellidos?: string;
  /** Tamaño del avatar */
  tamaño?: "sm" | "md" | "lg" | "xl";
}

/** Mapeo de tamaños a clases de Tailwind */
const CLASES_TAMAÑO = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-16 w-16 text-lg",
};

/**
 * Componente Avatar que muestra la foto del usuario o sus iniciales.
 *
 * @example
 * <Avatar
 *   src={usuario.foto_url}
 *   nombre={usuario.nombre}
 *   apellidos={usuario.apellidos}
 *   tamaño="md"
 * />
 */
function Avatar({ src, nombre = "", apellidos = "", tamaño = "md", className, ...props }: AvatarProps) {
  const [errorImagen, setErrorImagen] = React.useState(false);
  const iniciales = obtenerIniciales(nombre, apellidos);

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-blue-500 to-purple-600 font-semibold text-white",
        CLASES_TAMAÑO[tamaño],
        className
      )}
      {...props}
    >
      {src && !errorImagen ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={`Avatar de ${nombre} ${apellidos}`}
          className="h-full w-full object-cover"
          onError={() => setErrorImagen(true)}
        />
      ) : (
        <span>{iniciales || "?"}</span>
      )}
    </div>
  );
}

export { Avatar };
