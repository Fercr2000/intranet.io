/**
 * @module components/ui/Button
 * @description Componente de botón reutilizable con variantes de estilo.
 * Usa class-variance-authority (CVA) para gestionar variantes de forma tipada.
 *
 * Estilo visual: degradados azul → morado para primario,
 * tonos corporativos con micro-animaciones hover.
 */

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Definición de variantes del botón usando CVA.
 * Los botones primarios usan degradados azul → morado para un aspecto premium.
 */
const variantesBoton = cva(
  // Clases base comunes a todas las variantes
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]",
  {
    variants: {
      /** Variante visual del botón */
      variante: {
        primario:
          "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-purple-500/30 hover:brightness-110",
        secundario:
          "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-900 hover:from-gray-200 hover:to-gray-300 dark:from-gray-800 dark:to-gray-700 dark:text-gray-100 dark:hover:from-gray-700 dark:hover:to-gray-600",
        destructivo:
          "bg-gradient-to-r from-red-500 to-rose-600 text-white shadow-lg shadow-red-500/25 hover:shadow-xl hover:shadow-rose-500/30 hover:brightness-110",
        fantasma:
          "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800",
        contorno:
          "border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 hover:border-purple-300 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:border-purple-500/50",
        enlace:
          "text-purple-600 underline-offset-4 hover:underline dark:text-purple-400",
      },
      /** Tamaño del botón */
      tamaño: {
        sm: "h-8 px-3 text-xs rounded-md",
        md: "h-10 px-4 py-2",
        lg: "h-12 px-6 text-base",
        icono: "h-10 w-10",
      },
    },
    defaultVariants: {
      variante: "primario",
      tamaño: "md",
    },
  }
);

/** Props del componente Boton */
export interface BotonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof variantesBoton> {
  /** Mostrar indicador de carga */
  cargando?: boolean;
}

/**
 * Componente de botón con degradados y soporte para estado de carga.
 *
 * @example
 * <Boton variante="primario" tamaño="md" onClick={handleClick}>
 *   Guardar cambios
 * </Boton>
 */
const Boton = React.forwardRef<HTMLButtonElement, BotonProps>(
  ({ className, variante, tamaño, cargando, children, disabled, ...props }, ref) => {
    return (
      <button
        className={cn(variantesBoton({ variante, tamaño, className }))}
        ref={ref}
        disabled={disabled || cargando}
        {...props}
      >
        {cargando && (
          <svg
            className="mr-2 h-4 w-4 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Boton.displayName = "Boton";

export { Boton, variantesBoton };
