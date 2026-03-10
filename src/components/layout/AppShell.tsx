/**
 * @module components/layout/AppShell
 * @description Contenedor principal de la aplicación (Layout Shell).
 * Integra Sidebar + TopBar + área de contenido + fondo de partículas interactivo.
 * Gestiona el estado del menú móvil y el sidebar colapsado.
 * Solo se renderiza en rutas privadas (no en /login).
 */

"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { STORAGE_KEY_SIDEBAR } from "@/lib/constants";
import { useAuthStore } from "@/stores/authStore";
import { useNotificationStore } from "@/stores/notificationStore";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { ParticleBackground } from "@/components/shared/ParticleBackground";

/**
 * Componente AppShell — layout principal de la intranet.
 * Incluye fondo de partículas interactivo y verifica la sesión.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  const rutaActual = usePathname();
  const router = useRouter();
  const { usuario, verificarSesion, inicializado, cargando } = useAuthStore();
  const { cargarNotificaciones } = useNotificationStore();

  // Estado del sidebar en móvil
  const [menuAbierto, setMenuAbierto] = React.useState(false);
  // Estado colapsado del sidebar (sincronizado con localStorage)
  const [colapsado, setColapsado] = React.useState(false);

  // Verificar sesión al iniciar la app
  React.useEffect(() => {
    verificarSesion();
  }, [verificarSesion]);

  // Leer estado colapsado de localStorage
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const guardado = localStorage.getItem(STORAGE_KEY_SIDEBAR);
      setColapsado(guardado === "true");
    }

    // Escuchar cambios en localStorage (para sincronizar con el Sidebar)
    const handleStorage = () => {
      const guardado = localStorage.getItem(STORAGE_KEY_SIDEBAR);
      setColapsado(guardado === "true");
    };

    window.addEventListener("storage", handleStorage);

    // También escuchar un intervalo corto para cambios locales
    const intervalo = setInterval(handleStorage, 500);

    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(intervalo);
    };
  }, []);

  // Cargar notificaciones cuando el usuario inicia sesión
  React.useEffect(() => {
    if (usuario) {
      cargarNotificaciones(usuario.id);
    }
  }, [usuario, cargarNotificaciones]);

  // Redirigir a /login si no hay sesión y la ruta no es /login
  React.useEffect(() => {
    if (inicializado && !cargando && !usuario && rutaActual !== "/login") {
      router.push("/login");
    }
  }, [inicializado, cargando, usuario, rutaActual, router]);

  // Si estamos en /login, mostrar solo el contenido sin layout
  if (rutaActual === "/login") {
    return <>{children}</>;
  }

  // Pantalla de carga con partículas
  if (!inicializado || cargando) {
    return (
      <div className="relative flex h-screen items-center justify-center bg-gray-50 dark:bg-gray-950 overflow-hidden">
        <ParticleBackground cantidad={30} />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600" />
          <p className="text-sm text-gray-500 dark:text-gray-400">Cargando...</p>
        </div>
      </div>
    );
  }

  // Si no hay usuario, no renderizar nada (se redirigirá)
  if (!usuario) return null;

  return (
    <div className="relative flex min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Fondo de partículas interactivo (detrás de todo el contenido) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <ParticleBackground cantidad={65} />
      </div>

      {/* Sidebar */}
      <Sidebar
        abierto={menuAbierto}
        onCerrar={() => setMenuAbierto(false)}
      />

      {/* Contenido principal */}
      <div
        className={cn(
          "relative z-10 flex flex-1 flex-col transition-all duration-300",
          colapsado ? "lg:ml-[72px]" : "lg:ml-64"
        )}
      >
        {/* TopBar */}
        <TopBar
          onAbrirMenu={() => setMenuAbierto(true)}
          colapsado={colapsado}
        />

        {/* Área de contenido */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
