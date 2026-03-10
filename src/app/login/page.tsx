/**
 * @module app/login/page
 * @description Página de inicio de sesión.
 * En modo mock, permite seleccionar un usuario de la lista para iniciar sesión.
 * Muestra un formulario con email y contraseña (la contraseña se ignora en mock).
 */

"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { mockUsuarios } from "@/config/mock-data/users";
import { Boton } from "@/components/ui/Button";
import { CampoTexto } from "@/components/ui/Input";
import { NOMBRE_EMPRESA, ETIQUETAS_ROL } from "@/lib/constants";
import { Avatar } from "@/components/ui/Avatar";

/**
 * Página de Login — punto de entrada a la aplicación.
 * En modo mock, ofrece una lista de usuarios para selección rápida.
 */
export default function PaginaLogin() {
  const router = useRouter();
  const { login, cargando, error } = useAuthStore();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  /** Manejar el envío del formulario de login */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      router.push("/dashboard");
    } catch {
      // El error ya se gestiona en el store
    }
  };

  /** Login rápido seleccionando un usuario mock */
  const loginRapido = async (emailUsuario: string) => {
    try {
      await login(emailUsuario, "mock");
      router.push("/dashboard");
    } catch {
      // El error ya se gestiona en el store
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Panel izquierdo — Branding corporativo */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white p-12 relative overflow-hidden">
        {/* Efecto decorativo de fondo */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-400/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-indigo-400/5 blur-3xl" />
        </div>
        <div className="relative max-w-lg text-center">
          {/* Logo grande e integrado */}
          <div className="mx-auto mb-10 relative">
            {/* Anillo de glow detrás del logo */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-48 w-48 rounded-full bg-white/10 blur-2xl" />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Logo_DiocesisBlanco.png"
              alt="Logo Diócesis de Jaén"
              className="relative h-40 w-40 mx-auto object-contain drop-shadow-2xl"
            />
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight">{NOMBRE_EMPRESA}</h1>
          <p className="text-base text-blue-100/70 max-w-sm mx-auto">
            Portal del empleado — Gestión interna, comunicación y recursos humanos centralizados.
          </p>

          {/* Características */}
          <div className="mt-10 grid grid-cols-2 gap-3 text-left">
            {[
              "Tickets de soporte",
              "Chat interno",
              "Gestión documental",
              "Nóminas y ausencias",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-blue-100/60">
                <div className="h-1.5 w-1.5 rounded-full bg-purple-300" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Panel derecho — Formulario */}
      <div className="flex w-full lg:w-1/2 flex-col justify-center px-6 py-12 sm:px-12 bg-white dark:bg-gray-950">
        <div className="mx-auto w-full max-w-md">
          {/* Logo para móvil */}
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Logo_Diocesis.ico" alt="Logo" className="h-10 w-10 rounded-xl object-contain" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">{NOMBRE_EMPRESA}</span>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Iniciar sesión
          </h2>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Accede al portal del empleado con tus credenciales corporativas
          </p>

          {/* Mensaje de error */}
          {error && (
            <div className="mt-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700 dark:bg-red-950/30 dark:border-red-900 dark:text-red-400">
              {error}
            </div>
          )}

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <CampoTexto
              etiqueta="Correo electrónico"
              type="email"
              placeholder="usuario@diocesisdejaen.es"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
            <CampoTexto
              etiqueta="Contraseña"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
            <Boton
              type="submit"
              variante="primario"
              className="w-full"
              cargando={cargando}
            >
              <LogIn className="mr-2 h-4 w-4" />
              Entrar
            </Boton>
          </form>

          {/* Separador */}
          <div className="my-8 flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
            <span className="text-xs text-gray-400 uppercase tracking-wider">Acceso rápido (mock)</span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
          </div>

          {/* Selección rápida de usuarios mock */}
          <div className="space-y-2">
            {mockUsuarios.slice(0, 3).map((u) => (
              <button
                key={u.id}
                onClick={() => loginRapido(u.email)}
                disabled={cargando}
                className="flex w-full items-center gap-3 rounded-lg border border-gray-200 p-3 text-left transition-all hover:bg-gray-50 hover:border-gray-300 disabled:opacity-50 dark:border-gray-800 dark:hover:bg-gray-900 dark:hover:border-gray-700"
              >
                <Avatar src={u.foto_url} nombre={u.nombre} apellidos={u.apellidos} tamaño="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {u.nombre} {u.apellidos}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{u.email}</p>
                </div>
                <span className="shrink-0 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                  {ETIQUETAS_ROL[u.rol]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
