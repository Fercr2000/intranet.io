/**
 * @module app/directorio/page
 * @description Directorio de empleados con búsqueda en tiempo real y filtros.
 * Muestra tarjetas de contacto con foto, nombre, puesto, departamento y estado.
 */

"use client";

import React from "react";
import { Search, Filter, MessageSquare, Ticket as TicketIcon } from "lucide-react";
import { Tarjeta } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { mockUsuarios } from "@/config/mock-data/users";
import { mockDepartamentos } from "@/config/mock-data/departments";
import { ETIQUETAS_ESTADO_USUARIO, DEBOUNCE_BUSQUEDA_MS } from "@/lib/constants";
import { Usuario } from "@/types";

/**
 * Página Directorio — lista de todos los empleados con búsqueda y filtros.
 */
export default function PaginaDirectorio() {
  const [busqueda, setBusqueda] = React.useState("");
  const [busquedaDebounced, setBusquedaDebounced] = React.useState("");
  const [filtroDepartamento, setFiltroDepartamento] = React.useState<string>("todos");
  const [filtroEstado, setFiltroEstado] = React.useState<string>("todos");

  // Debounce de la búsqueda (300ms según spec)
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setBusquedaDebounced(busqueda);
    }, DEBOUNCE_BUSQUEDA_MS);
    return () => clearTimeout(timer);
  }, [busqueda]);

  /** Filtrar usuarios según búsqueda y filtros activos */
  const usuariosFiltrados = React.useMemo(() => {
    return mockUsuarios.filter((u) => {
      // Filtro de búsqueda por texto
      if (busquedaDebounced) {
        const texto = busquedaDebounced.toLowerCase();
        const departamento = mockDepartamentos.find((d) => d.id === u.departamento_id);
        const coincide =
          u.nombre.toLowerCase().includes(texto) ||
          u.apellidos.toLowerCase().includes(texto) ||
          u.email.toLowerCase().includes(texto) ||
          u.puesto.toLowerCase().includes(texto) ||
          departamento?.nombre.toLowerCase().includes(texto);
        if (!coincide) return false;
      }

      // Filtro por departamento
      if (filtroDepartamento !== "todos" && u.departamento_id !== filtroDepartamento) {
        return false;
      }

      // Filtro por estado
      if (filtroEstado !== "todos" && u.estado !== filtroEstado) {
        return false;
      }

      return true;
    });
  }, [busquedaDebounced, filtroDepartamento, filtroEstado]);

  /** Obtener nombre del departamento de un usuario */
  const getNombreDepartamento = (usuario: Usuario): string => {
    return mockDepartamentos.find((d) => d.id === usuario.departamento_id)?.nombre || "—";
  };

  /** Variante de color para el badge de estado */
  const getVarianteEstado = (estado: string) => {
    if (estado === "activo") return "verde" as const;
    if (estado === "vacaciones") return "amarillo" as const;
    return "naranja" as const;
  };

  return (
    <div className="animar-entrada space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Directorio de empleados</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          {mockUsuarios.length} empleados en la organización
        </p>
      </div>

      {/* Barra de búsqueda y filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nombre, email, puesto o departamento..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="h-10 w-full rounded-lg border border-gray-300 bg-white pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-700 dark:bg-gray-900 dark:text-white transition-all"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={filtroDepartamento}
            onChange={(e) => setFiltroDepartamento(e.target.value)}
            className="h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            aria-label="Filtrar por departamento"
          >
            <option value="todos">Todos los departamentos</option>
            {mockDepartamentos.map((d) => (
              <option key={d.id} value={d.id}>{d.nombre}</option>
            ))}
          </select>
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            aria-label="Filtrar por estado"
          >
            <option value="todos">Todos los estados</option>
            <option value="activo">Activo</option>
            <option value="vacaciones">Vacaciones</option>
            <option value="fuera_de_oficina">Fuera de oficina</option>
          </select>
        </div>
      </div>

      {/* Grid de tarjetas de empleados */}
      {usuariosFiltrados.length === 0 ? (
        <div className="py-12 text-center">
          <Filter className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600" />
          <p className="mt-3 text-gray-500 dark:text-gray-400">
            No se encontraron empleados con los filtros actuales
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {usuariosFiltrados.map((u) => (
            <Tarjeta key={u.id} conHover className="p-5">
              <div className="flex items-start gap-4">
                <Avatar src={u.foto_url} nombre={u.nombre} apellidos={u.apellidos} tamaño="lg" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                    {u.nombre} {u.apellidos}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{u.puesto}</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">{getNombreDepartamento(u)}</p>
                  <Badge variante={getVarianteEstado(u.estado)} tamaño="sm" className="mt-2">
                    {ETIQUETAS_ESTADO_USUARIO[u.estado]}
                  </Badge>
                </div>
              </div>

              {/* Info de contacto */}
              <div className="mt-4 space-y-1.5 text-xs text-gray-500 dark:text-gray-400">
                <p>📧 {u.email}</p>
                {u.telefono && <p>📞 {u.telefono}</p>}
              </div>

              {/* Acciones rápidas */}
              <div className="mt-4 flex gap-2 pt-3 border-t border-gray-100 dark:border-gray-800">
                <button className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/30 transition-colors">
                  <MessageSquare className="h-3.5 w-3.5" /> Mensaje
                </button>
                <button className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
                  <TicketIcon className="h-3.5 w-3.5" /> Ticket
                </button>
              </div>
            </Tarjeta>
          ))}
        </div>
      )}
    </div>
  );
}
