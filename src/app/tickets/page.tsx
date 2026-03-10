/**
 * @module app/tickets/page
 * @description Listado de tickets de soporte con filtros por estado y prioridad.
 * Permite crear nuevos tickets y acceder al detalle de cada uno.
 */

"use client";

import React from "react";
import Link from "next/link";
import { Plus, Ticket } from "lucide-react";
import { Boton } from "@/components/ui/Button";
import { Tarjeta } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { mockTickets } from "@/config/mock-data/tickets";
import { mockUsuarios } from "@/config/mock-data/users";
import { ESTADOS_TICKET, PRIORIDADES_TICKET } from "@/lib/constants";
import { tiempoRelativo } from "@/lib/utils";

/** Mapeo de variantes de badge según el estado del ticket */
const VARIANTE_ESTADO: Record<string, "azul" | "amarillo" | "naranja" | "verde" | "defecto" | "rojo"> = {
  abierto: "azul",
  en_progreso: "amarillo",
  esperando_respuesta: "naranja",
  resuelto: "verde",
  cerrado: "defecto",
  cancelado: "rojo",
};

/** Mapeo de variantes de badge según la prioridad */
const VARIANTE_PRIORIDAD: Record<string, "defecto" | "azul" | "naranja" | "rojo"> = {
  baja: "defecto",
  media: "azul",
  alta: "naranja",
  urgente: "rojo",
};

export default function PaginaTickets() {
  const [filtroEstado, setFiltroEstado] = React.useState("todos");
  const [filtroPrioridad, setFiltroPrioridad] = React.useState("todos");

  /** Obtener usuario por ID */
  const getUsuario = (id: string) => mockUsuarios.find((u) => u.id === id);

  /** Aplicar filtros a los tickets */
  const ticketsFiltrados = mockTickets
    .filter((t) => filtroEstado === "todos" || t.estado === filtroEstado)
    .filter((t) => filtroPrioridad === "todos" || t.prioridad === filtroPrioridad)
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());

  return (
    <div className="animar-entrada space-y-6">
      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tickets de soporte</h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400">{mockTickets.length} tickets en total</p>
        </div>
        <Link href="/tickets/nuevo">
          <Boton variante="primario">
            <Plus className="mr-2 h-4 w-4" />
            Nuevo ticket
          </Boton>
        </Link>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-3">
        <select
          value={filtroEstado}
          onChange={(e) => setFiltroEstado(e.target.value)}
          className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          aria-label="Filtrar por estado"
        >
          <option value="todos">Todos los estados</option>
          {Object.entries(ESTADOS_TICKET).map(([key, val]) => (
            <option key={key} value={key}>{val.etiqueta}</option>
          ))}
        </select>
        <select
          value={filtroPrioridad}
          onChange={(e) => setFiltroPrioridad(e.target.value)}
          className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          aria-label="Filtrar por prioridad"
        >
          <option value="todos">Todas las prioridades</option>
          {Object.entries(PRIORIDADES_TICKET).map(([key, val]) => (
            <option key={key} value={key}>{val.etiqueta}</option>
          ))}
        </select>
      </div>

      {/* Lista de tickets */}
      {ticketsFiltrados.length === 0 ? (
        <div className="py-12 text-center">
          <Ticket className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600" />
          <p className="mt-3 text-gray-500">No hay tickets que coincidan con los filtros</p>
        </div>
      ) : (
        <div className="space-y-3">
          {ticketsFiltrados.map((ticket) => {
            const creador = getUsuario(ticket.creador_id);
            const asignado = ticket.asignado_id ? getUsuario(ticket.asignado_id) : null;
            return (
              <Link key={ticket.id} href={`/tickets/${ticket.id}`}>
                <Tarjeta conHover className="p-4 mb-3">
                  <div className="flex items-start gap-4">
                    {/* Indicador de prioridad */}
                    <div className={`mt-1 h-3 w-3 rounded-full shrink-0 ${PRIORIDADES_TICKET[ticket.prioridad].color}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{ticket.asunto}</h3>
                          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 line-clamp-1">{ticket.descripcion}</p>
                        </div>
                        <div className="flex shrink-0 gap-2">
                          <Badge variante={VARIANTE_PRIORIDAD[ticket.prioridad]} tamaño="sm">
                            {PRIORIDADES_TICKET[ticket.prioridad].etiqueta}
                          </Badge>
                          <Badge variante={VARIANTE_ESTADO[ticket.estado]} tamaño="sm">
                            {ESTADOS_TICKET[ticket.estado].etiqueta}
                          </Badge>
                        </div>
                      </div>
                      {/* Meta info */}
                      <div className="mt-3 flex items-center gap-4 text-xs text-gray-400">
                        <span>#{ticket.id.toUpperCase()}</span>
                        <span>{ticket.categoria}</span>
                        <span>{tiempoRelativo(ticket.updated_at)}</span>
                        {creador && (
                          <span className="flex items-center gap-1">
                            <Avatar src={creador.foto_url} nombre={creador.nombre} apellidos={creador.apellidos} tamaño="sm" className="h-4 w-4 text-[8px]" />
                            {creador.nombre}
                          </span>
                        )}
                        {asignado && (
                          <span className="flex items-center gap-1">
                            → {asignado.nombre}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Tarjeta>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
