/**
 * @module components/ui/Input
 * @description Componente de input reutilizable con estados de error y estilos consistentes.
 */

import * as React from "react";
import { cn } from "@/lib/utils";

/** Props del componente CampoTexto, extiende las props nativas del input HTML */
export interface CampoTextoProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Mensaje de error a mostrar debajo del input */
  error?: string;
  /** Etiqueta descriptiva del campo */
  etiqueta?: string;
}

/**
 * Componente de campo de texto con soporte para errores y etiquetas.
 *
 * @example
 * <CampoTexto
 *   etiqueta="Correo electrónico"
 *   type="email"
 *   error={errors.email?.message}
 *   {...register("email")}
 * />
 */
const CampoTexto = React.forwardRef<HTMLInputElement, CampoTextoProps>(
  ({ className, type, error, etiqueta, id, ...props }, ref) => {
    const inputId = id || etiqueta?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="space-y-1.5">
        {etiqueta && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {etiqueta}
          </label>
        )}
        <input
          type={type}
          id={inputId}
          className={cn(
            "flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm",
            "placeholder:text-gray-400",
            "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500",
            "transition-all duration-200",
            error && "border-red-500 focus:ring-red-500",
            className
          )}
          ref={ref}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {error && (
          <p
            id={`${inputId}-error`}
            className="text-xs text-red-500 dark:text-red-400"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

CampoTexto.displayName = "CampoTexto";

export { CampoTexto };
