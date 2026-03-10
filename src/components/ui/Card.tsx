/**
 * @module components/ui/Card
 * @description Componente de tarjeta contenedora reutilizable.
 * Proporciona un contenedor con sombra, bordes redondeados, soporte modo oscuro,
 * y efectos de glow morado dinámicos en hover.
 */

import * as React from "react";
import { cn } from "@/lib/utils";

/** Props del componente Tarjeta */
interface TarjetaProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Añadir efecto hover con elevación y glow */
  conHover?: boolean;
}

/**
 * Contenedor tipo tarjeta con bordes redondeados, sombra sutil y glow dinámico.
 *
 * @example
 * <Tarjeta conHover>
 *   <TarjetaCabecera>
 *     <TarjetaTitulo>Mi tarjeta</TarjetaTitulo>
 *   </TarjetaCabecera>
 *   <TarjetaContenido>Contenido aquí</TarjetaContenido>
 * </Tarjeta>
 */
const Tarjeta = React.forwardRef<HTMLDivElement, TarjetaProps>(
  ({ className, conHover, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "group/tarjeta relative rounded-xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 dark:border-gray-800/80 dark:bg-gray-950",
        conHover && [
          "cursor-pointer",
          "hover:shadow-lg hover:shadow-purple-500/5 hover:border-purple-200/50",
          "hover:-translate-y-0.5",
          "dark:hover:shadow-purple-500/10 dark:hover:border-purple-700/30",
        ],
        className
      )}
      {...props}
    >
      {/* Barra de acento degradada superior (se anima en hover) */}
      {conHover && (
        <div className="absolute inset-x-0 top-0 h-0.5 rounded-t-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-0 transition-opacity duration-300 group-hover/tarjeta:opacity-100" />
      )}
      {props.children}
    </div>
  )
);
Tarjeta.displayName = "Tarjeta";

/** Cabecera de la tarjeta */
const TarjetaCabecera = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
  )
);
TarjetaCabecera.displayName = "TarjetaCabecera";

/** Título de la tarjeta */
const TarjetaTitulo = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-lg font-semibold leading-none tracking-tight text-gray-900 dark:text-gray-100", className)} {...props} />
  )
);
TarjetaTitulo.displayName = "TarjetaTitulo";

/** Descripción de la tarjeta */
const TarjetaDescripcion = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-sm text-gray-500 dark:text-gray-400", className)} {...props} />
  )
);
TarjetaDescripcion.displayName = "TarjetaDescripcion";

/** Área de contenido de la tarjeta */
const TarjetaContenido = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
  )
);
TarjetaContenido.displayName = "TarjetaContenido";

/** Pie de la tarjeta */
const TarjetaPie = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center p-6 pt-0", className)} {...props} />
  )
);
TarjetaPie.displayName = "TarjetaPie";

export { Tarjeta, TarjetaCabecera, TarjetaTitulo, TarjetaDescripcion, TarjetaContenido, TarjetaPie };
