/**
 * @module components/layout/Sidebar
 * @description Barra lateral de navegación principal.
 * - Colapsable con estado persistido en localStorage
 * - Muestra los enlaces según el rol del usuario
 * - Indicador de notificaciones no leídas
 * - Avatar del usuario y botón de cerrar sesión
 */

"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, UserCircle, Ticket, MessageSquare, Users,
  FolderOpen, Calendar, CalendarOff, Receipt, Clock, Palmtree, Settings,
  ChevronLeft, ChevronRight, LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, NOMBRE_EMPRESA, STORAGE_KEY_SIDEBAR } from "@/lib/constants";
import { useAuthStore } from "@/stores/authStore";
import { useNotificationStore } from "@/stores/notificationStore";
import { Avatar } from "@/components/ui/Avatar";

/**
 * Mapeo de nombres de icono (string) a componentes de Lucide React.
 * Necesario porque las constantes de navegación guardan el nombre como string.
 */
const ICONOS_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, UserCircle, Ticket, MessageSquare, Users,
  FolderOpen, Calendar, CalendarOff, Receipt, Clock, Palmtree, Settings,
};

/**
 * Componente Sidebar — barra lateral de navegación.
 * Se colapsa a modo iconos en pantallas grandes.
 * En móvil se muestra como overlay controlado por el prop `abierto`.
 */
export function Sidebar({
  abierto,
  onCerrar,
}: {
  /** Si el sidebar está abierto (móvil) */
  abierto: boolean;
  /** Callback para cerrar el sidebar (móvil) */
  onCerrar: () => void;
}) {
  const rutaActual = usePathname();
  const router = useRouter();
  const { usuario, logout } = useAuthStore();
  const { sinLeer } = useNotificationStore();

  // Estado colapsado persistido en localStorage
  const [colapsado, setColapsado] = React.useState(false);

  // Leer estado de localStorage al montar
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const guardado = localStorage.getItem(STORAGE_KEY_SIDEBAR);
      if (guardado === "true") setColapsado(true);
    }
  }, []);

  /** Alternar entre colapsado y expandido */
  const toggleColapsado = () => {
    const nuevoValor = !colapsado;
    setColapsado(nuevoValor);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY_SIDEBAR, String(nuevoValor));
    }
  };

  /** Cerrar sesión y redirigir al login */
  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  // Filtrar ítems de navegación según el rol del usuario
  const itemsFiltrados = NAV_ITEMS.filter((item) =>
    usuario ? (item.roles as readonly string[]).includes(usuario.rol) : false
  );

  return (
    <>
      {/* Overlay para móvil */}
      {abierto && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onCerrar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-full flex-col border-r border-gray-200 bg-white transition-all duration-300 dark:border-gray-800 dark:bg-gray-950",
          // Ancho según estado colapsado
          colapsado ? "w-[72px]" : "w-64",
          // Móvil: visible solo si abierto
          abierto ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* ---- Cabecera: Logo corporativo + nombre ---- */}
        <div className="flex h-16 items-center gap-3 border-b border-gray-200 px-4 dark:border-gray-800">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Logo_Diocesis.ico"
            alt="Logo Diócesis de Jaén"
            className="h-9 w-9 shrink-0 rounded-lg object-contain"
          />
          {!colapsado && (
            <span className="text-base font-bold text-gray-900 dark:text-white truncate">
              {NOMBRE_EMPRESA}
            </span>
          )}
        </div>

        {/* ---- Navegación con efectos hover dinámicos ---- */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {itemsFiltrados.map((item) => {
            const Icono = ICONOS_MAP[item.icono];
            const activo = rutaActual === item.ruta || rutaActual?.startsWith(item.ruta + "/");

            return (
              <Link
                key={item.ruta}
                href={item.ruta}
                onClick={onCerrar}
                className={cn(
                  "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-300",
                  activo
                    ? "bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 shadow-sm shadow-indigo-500/10 dark:from-indigo-950/50 dark:to-purple-950/50 dark:text-indigo-300"
                    : "text-gray-600 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100/50 hover:text-gray-900 hover:shadow-sm hover:shadow-purple-500/5 dark:text-gray-400 dark:hover:from-gray-800/50 dark:hover:to-gray-800/30 dark:hover:text-gray-200"
                )}
                title={colapsado ? item.etiqueta : undefined}
              >
                {/* Indicador activo — barra lateral morada animada */}
                {activo && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-gradient-to-b from-indigo-500 to-purple-500 transition-all duration-300" />
                )}

                {Icono && (
                  <Icono
                    className={cn(
                      "h-5 w-5 shrink-0 transition-all duration-300",
                      activo
                        ? "text-indigo-600 dark:text-indigo-400"
                        : "group-hover:text-purple-500 group-hover:scale-110"
                    )}
                  />
                )}
                {!colapsado && <span className="truncate">{item.etiqueta}</span>}

                {/* Badge de notificaciones en el ítem de Tickets */}
                {item.icono === "Ticket" && sinLeer > 0 && (
                  <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-red-500 to-rose-500 px-1.5 text-[10px] font-bold text-white shadow-sm shadow-red-500/25">
                    {sinLeer}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* ---- Botón colapsar (solo desktop) ---- */}
        <div className="hidden lg:flex justify-end px-3 py-2 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={toggleColapsado}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300 transition-colors"
            title={colapsado ? "Expandir sidebar" : "Colapsar sidebar"}
            aria-label={colapsado ? "Expandir sidebar" : "Colapsar sidebar"}
          >
            {colapsado ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {/* ---- Pie: Avatar + logout ---- */}
        <div className="border-t border-gray-200 p-3 dark:border-gray-800">
          <div className={cn("flex items-center gap-3", colapsado && "justify-center")}>
            <Avatar
              src={usuario?.foto_url}
              nombre={usuario?.nombre || ""}
              apellidos={usuario?.apellidos || ""}
              tamaño="sm"
            />
            {!colapsado && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {usuario?.nombre} {usuario?.apellidos}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {usuario?.puesto}
                </p>
              </div>
            )}
            {!colapsado && (
              <button
                onClick={handleLogout}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 dark:hover:text-red-400 transition-colors"
                title="Cerrar sesión"
                aria-label="Cerrar sesión"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
