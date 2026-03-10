/**
 * @module components/shared/ThemeProvider
 * @description Proveedor del tema (modo claro/oscuro) para toda la aplicación.
 * Usa next-themes para detectar la preferencia del sistema operativo
 * y persistir la elección del usuario.
 */

"use client";

import { ThemeProvider as ProvedorNextThemes } from "next-themes";
import { type ThemeProviderProps } from "next-themes";

/**
 * Envuelve la aplicación con el proveedor de tema de next-themes.
 * Configurado con el modo "class" de Tailwind para dark mode.
 *
 * @example
 * // En layout.tsx:
 * <ProveedorTema>
 *   <AppShell>{children}</AppShell>
 * </ProveedorTema>
 */
export function ProveedorTema({ children, ...props }: ThemeProviderProps) {
  return (
    <ProvedorNextThemes
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      {children}
    </ProvedorNextThemes>
  );
}
