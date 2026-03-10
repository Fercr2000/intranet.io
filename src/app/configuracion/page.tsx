/**
 * @module app/configuracion/page
 * @description Panel de administración (solo rol `administrador`).
 * Gestiona departamentos, categorías de tickets y muestra el log de auditoría.
 */

"use client";

import React from "react";
import { Settings, Building2, Tag, Shield, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Tarjeta, TarjetaCabecera, TarjetaTitulo, TarjetaContenido } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Boton } from "@/components/ui/Button";
import { mockDepartamentos } from "@/config/mock-data/departments";
import { mockUsuarios } from "@/config/mock-data/users";
import { CATEGORIAS_TICKET } from "@/lib/constants";
import { usePermission } from "@/hooks/usePermission";

export default function PaginaConfiguracion() {
  const { esAdmin } = usePermission();

  // Si no es admin, mostrar acceso denegado
  if (!esAdmin) {
    return (
      <div className="animar-entrada py-16 text-center">
        <Shield className="mx-auto h-16 w-16 text-gray-300 dark:text-gray-600" />
        <h2 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">Acceso restringido</h2>
        <p className="mt-2 text-gray-500">Esta sección solo está disponible para administradores.</p>
      </div>
    );
  }

  /** Obtener nombre de usuario por ID */
  const getUsuario = (id: string) => mockUsuarios.find((u) => u.id === id);

  return (
    <div className="animar-entrada space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Configuración</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Panel de administración del sistema</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Gestión de departamentos */}
        <Tarjeta>
          <TarjetaCabecera>
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-blue-600" />
              <TarjetaTitulo>Departamentos</TarjetaTitulo>
            </div>
          </TarjetaCabecera>
          <TarjetaContenido className="space-y-3">
            {mockDepartamentos.map((dep) => {
              const responsable = getUsuario(dep.responsable_id);
              return (
                <div key={dep.id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{dep.nombre}</p>
                    <p className="text-xs text-gray-500">
                      Responsable: {responsable?.nombre} {responsable?.apellidos}
                    </p>
                  </div>
                  <button
                    onClick={() => toast.info(`Editando departamento "${dep.nombre}"`)}
                    className="text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400"
                  >
                    Editar
                  </button>
                </div>
              );
            })}
            <Boton variante="contorno" tamaño="sm" className="w-full" onClick={() => toast.info("Formulario de nuevo departamento")}>
              <Plus className="mr-2 h-4 w-4" /> Añadir departamento
            </Boton>
          </TarjetaContenido>
        </Tarjeta>

        {/* Categorías de tickets */}
        <Tarjeta>
          <TarjetaCabecera>
            <div className="flex items-center gap-2">
              <Tag className="h-5 w-5 text-purple-600" />
              <TarjetaTitulo>Categorías de tickets</TarjetaTitulo>
            </div>
          </TarjetaCabecera>
          <TarjetaContenido className="space-y-2">
            {CATEGORIAS_TICKET.map((cat) => (
              <div key={cat} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                <Badge variante="defecto">{cat}</Badge>
                <button
                  onClick={() => toast.info(`Editando categoría "${cat}"`)}
                  className="text-xs text-gray-400 hover:text-red-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            <Boton variante="contorno" tamaño="sm" className="w-full" onClick={() => toast.info("Formulario de nueva categoría")}>
              <Plus className="mr-2 h-4 w-4" /> Añadir categoría
            </Boton>
          </TarjetaContenido>
        </Tarjeta>

        {/* Estadísticas rápidas */}
        <Tarjeta className="lg:col-span-2">
          <TarjetaCabecera>
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-gray-600" />
              <TarjetaTitulo>Resumen del sistema</TarjetaTitulo>
            </div>
          </TarjetaCabecera>
          <TarjetaContenido>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { etiqueta: "Usuarios", valor: mockUsuarios.length, color: "text-blue-600" },
                { etiqueta: "Departamentos", valor: mockDepartamentos.length, color: "text-purple-600" },
                { etiqueta: "Categorías", valor: CATEGORIAS_TICKET.length, color: "text-orange-600" },
                { etiqueta: "Modo", valor: "Mock", color: "text-green-600" },
              ].map((stat) => (
                <div key={stat.etiqueta} className="rounded-lg bg-gray-50 dark:bg-gray-900 p-4 text-center">
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.valor}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.etiqueta}</p>
                </div>
              ))}
            </div>
          </TarjetaContenido>
        </Tarjeta>
      </div>
    </div>
  );
}
