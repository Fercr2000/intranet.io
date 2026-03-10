/**
 * @module components/layout/TopBar
 * @description Barra superior de la aplicación.
 * Contiene: botón hamburguesa (móvil), breadcrumb, toggle de modo oscuro,
 * campana de notificaciones y ménu del usuario.
 */

"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, Sun, Moon, Bell, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNotificationStore } from "@/stores/notificationStore";
import { NAV_ITEMS } from "@/lib/constants";

/** Genera el breadcrumb a partir de la ruta actual */
function obtenerBreadcrumb(ruta: string): string[] {
  if (!ruta || ruta === "/") return ["Inicio"];

  const segmentos = ruta.split("/").filter(Boolean);
  return segmentos.map((segmento) => {
    // Buscar si hay un ítem de navegación que coincida
    const item = NAV_ITEMS.find((n) => n.ruta === `/${segmento}`);
    if (item) return item.etiqueta;

    // Capitalizar el segmento como fallback
    return segmento.charAt(0).toUpperCase() + segmento.slice(1).replace(/-/g, " ");
  });
}

/**
 * Componente TopBar — barra superior con breadcrumb, tema y notificaciones.
 */
export function TopBar({
  onAbrirMenu,
  colapsado,
}: {
  /** Callback para abrir el sidebar en móvil */
  onAbrirMenu: () => void;
  /** Si el sidebar está colapsado (afecta el margen izquierdo) */
  colapsado: boolean;
}) {
  const rutaActual = usePathname();
  const { theme, setTheme } = useTheme();
  const { sinLeer, marcarTodasComoLeidas, notificaciones } = useNotificationStore();
  const [mostrarNotis, setMostrarNotis] = React.useState(false);
  const [montado, setMontado] = React.useState(false);

  // Evitar hidratación incorrecta con el tema
  React.useEffect(() => setMontado(true), []);

  const breadcrumb = obtenerBreadcrumb(rutaActual || "");

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-gray-200 bg-white/80 px-4 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80 transition-all duration-300",
        colapsado ? "lg:pl-[88px]" : "lg:pl-[272px]"
      )}
    >
      {/* Botón hamburguesa (solo móvil) */}
      <button
        onClick={onAbrirMenu}
        className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 lg:hidden dark:hover:bg-gray-800"
        aria-label="Abrir menú"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm" aria-label="Ruta de navegación">
        {breadcrumb.map((segmento, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="text-gray-300 dark:text-gray-600">/</span>}
            <span
              className={cn(
                i === breadcrumb.length - 1
                  ? "font-medium text-gray-900 dark:text-white"
                  : "text-gray-500 dark:text-gray-400"
              )}
            >
              {segmento}
            </span>
          </React.Fragment>
        ))}
      </nav>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Acciones de la derecha */}
      <div className="flex items-center gap-2">
        {/* Buscador (placeholder visual) */}
        <button
          className="hidden md:flex items-center gap-2 h-9 px-3 rounded-lg border border-gray-200 text-sm text-gray-400 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600 transition-colors"
          title="Buscar (Ctrl+K)"
        >
          <Search className="h-4 w-4" />
          <span>Buscar...</span>
          <kbd className="ml-4 hidden lg:inline-flex h-5 items-center rounded border border-gray-200 px-1.5 text-[10px] font-medium text-gray-400 dark:border-gray-700">
            ⌘K
          </kbd>
        </button>

        {/* Toggle modo oscuro */}
        {montado && (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            aria-label="Alternar modo oscuro"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        )}

        {/* Campana de notificaciones */}
        <div className="relative">
          <button
            onClick={() => setMostrarNotis(!mostrarNotis)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="Notificaciones"
            aria-label={`Notificaciones - ${sinLeer} sin leer`}
          >
            <Bell className="h-5 w-5" />
            {sinLeer > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {sinLeer}
              </span>
            )}
          </button>

          {/* Panel de notificaciones desplegable */}
          {mostrarNotis && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setMostrarNotis(false)}
                aria-hidden="true"
              />
              <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-xl border border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-gray-950">
                <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-800">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    Notificaciones
                  </h3>
                  {sinLeer > 0 && (
                    <button
                      onClick={() => marcarTodasComoLeidas()}
                      className="text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400"
                    >
                      Marcar todas como leídas
                    </button>
                  )}
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notificaciones.length === 0 ? (
                    <p className="p-4 text-center text-sm text-gray-500">
                      Sin notificaciones
                    </p>
                  ) : (
                    notificaciones.map((noti) => (
                      <div
                        key={noti.id}
                        className={cn(
                          "flex gap-3 border-b border-gray-100 px-4 py-3 last:border-0 dark:border-gray-800",
                          !noti.leida && "bg-blue-50/50 dark:bg-blue-950/20"
                        )}
                      >
                        <div className={cn("mt-1 h-2 w-2 shrink-0 rounded-full", !noti.leida ? "bg-blue-500" : "bg-transparent")} />
                        <div className="min-w-0">
                          <p className="text-sm text-gray-700 dark:text-gray-300">{noti.mensaje}</p>
                          <p className="mt-1 text-xs text-gray-400">
                            {new Date(noti.created_at).toLocaleDateString("es-ES", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
