/**
 * @module app/layout
 * @description Layout raíz de la aplicación Next.js.
 * Envuelve toda la app con el proveedor de tema, el proveedor de Sonner (toasts)
 * y el AppShell (sidebar + topbar + contenido).
 */

import type { Metadata } from "next";
import { Toaster } from "sonner";
import { ProveedorTema } from "@/components/shared/ThemeProvider";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

/** Metadatos SEO de la aplicación */
export const metadata: Metadata = {
  title: "Intranet OBP — Portal del Empleado",
  description: "Plataforma de intranet corporativa para gestión interna, comunicación, tickets y recursos humanos.",
};

/**
 * Layout raíz — se aplica a TODAS las páginas.
 * Estructura: html > body > ProveedorTema > AppShell > {página}
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <ProveedorTema>
          <AppShell>{children}</AppShell>
          {/* Sistema de toasts para feedback al usuario */}
          <Toaster
            position="bottom-right"
            richColors
            closeButton
            toastOptions={{
              duration: 4000,
            }}
          />
        </ProveedorTema>
      </body>
    </html>
  );
}
