/**
 * @module app/page
 * @description Página raíz de la aplicación.
 * Redirige automáticamente al dashboard o al login según el estado de la sesión.
 */

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Página principal — redirige al /dashboard.
 * El AppShell se encargará de redirigir a /login si no hay sesión.
 */
export default function PaginaInicio() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/dashboard");
  }, [router]);

  return null;
}
