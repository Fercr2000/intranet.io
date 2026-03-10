/**
 * @module components/ui/Badge
 * @description Componente de badge/etiqueta para mostrar estados, categorías y prioridades.
 * Acepta variantes de color y tamaño.
 */

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** Variantes de estilo del badge */
const variantesBadge = cva(
  "inline-flex items-center rounded-full font-medium transition-colors",
  {
    variants: {
      variante: {
        defecto: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
        azul: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
        verde: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
        amarillo: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
        rojo: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
        naranja: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
        morado: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
      },
      tamaño: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-2.5 py-1 text-xs",
        lg: "px-3 py-1 text-sm",
      },
    },
    defaultVariants: {
      variante: "defecto",
      tamaño: "md",
    },
  }
);

/** Props del componente Badge */
export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof variantesBadge> {}

/**
 * Componente Badge para mostrar estados y etiquetas visuales.
 *
 * @example
 * <Badge variante="verde">Activo</Badge>
 * <Badge variante="rojo" tamaño="sm">Urgente</Badge>
 */
function Badge({ className, variante, tamaño, ...props }: BadgeProps) {
  return (
    <span className={cn(variantesBadge({ variante, tamaño }), className)} {...props} />
  );
}

export { Badge, variantesBadge };
