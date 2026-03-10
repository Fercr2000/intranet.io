/**
 * @module app/dashboard/page
 * @description Página del Dashboard principal.
 * Muestra widgets con información resumida: anuncios, tickets recientes,
 * eventos próximos, tareas pendientes y accesos rápidos.
 */

"use client";

import React from "react";
import Link from "next/link";
import {
  Megaphone, Ticket, Calendar, ListTodo, ArrowRight,
  Plus, Receipt, Palmtree, Users, AlertTriangle, Clock
} from "lucide-react";
import { Tarjeta, TarjetaCabecera, TarjetaTitulo, TarjetaContenido } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useAuthStore } from "@/stores/authStore";
import { mockAnuncios, mockTareasPendientes, mockAccesosRapidos } from "@/config/mock-data/dashboard";
import { mockTickets } from "@/config/mock-data/tickets";
import { mockEventos } from "@/config/mock-data/calendar";
import { ESTADOS_TICKET, PRIORIDADES_TICKET } from "@/lib/constants";
import { tiempoRelativo, formatearFecha } from "@/lib/utils";

/** Iconos de accesos rápidos mapeados por nombre */
const ICONOS_RAPIDOS: Record<string, React.ComponentType<{ className?: string }>> = {
  Plus, Receipt, Palmtree, Users,
};

/**
 * Página Dashboard — panel principal tras iniciar sesión.
 */
export default function PaginaDashboard() {
  const usuario = useAuthStore((s) => s.usuario);

  // Tickets recientes (últimos 4)
  const ticketsRecientes = mockTickets
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
    .slice(0, 4);

  // Eventos próximos (siguientes 3)
  const eventosProximos = mockEventos
    .filter((e) => new Date(e.fecha_inicio) >= new Date())
    .sort((a, b) => new Date(a.fecha_inicio).getTime() - new Date(b.fecha_inicio).getTime())
    .slice(0, 3);

  return (
    <div className="animar-entrada space-y-6">
      {/* Cabecera de bienvenida */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          ¡Hola, {usuario?.nombre}! 👋
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          Aquí tienes un resumen de lo más importante hoy
        </p>
      </div>

      {/* Accesos rápidos */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {mockAccesosRapidos.map((acceso) => {
          const Icono = ICONOS_RAPIDOS[acceso.icono];
          return (
            <Link key={acceso.ruta} href={acceso.ruta}>
              <Tarjeta conHover className="flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                  {Icono && <Icono className="h-5 w-5" />}
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{acceso.etiqueta}</span>
              </Tarjeta>
            </Link>
          );
        })}
      </div>

      {/* Grid de widgets */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Widget: Anuncios */}
        <Tarjeta>
          <TarjetaCabecera>
            <div className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-blue-600" />
              <TarjetaTitulo>Anuncios</TarjetaTitulo>
            </div>
          </TarjetaCabecera>
          <TarjetaContenido className="space-y-4">
            {mockAnuncios.map((anuncio) => (
              <div key={anuncio.id} className="border-l-2 border-blue-500 pl-3">
                <div className="flex items-start gap-2">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {anuncio.titulo}
                  </h4>
                  {anuncio.importante && (
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500 mt-0.5" />
                  )}
                </div>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                  {anuncio.contenido}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  {anuncio.autor} · {tiempoRelativo(anuncio.fecha)}
                </p>
              </div>
            ))}
          </TarjetaContenido>
        </Tarjeta>

        {/* Widget: Tickets recientes */}
        <Tarjeta>
          <TarjetaCabecera>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Ticket className="h-5 w-5 text-orange-500" />
                <TarjetaTitulo>Tickets recientes</TarjetaTitulo>
              </div>
              <Link href="/tickets" className="text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center gap-1">
                Ver todos <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </TarjetaCabecera>
          <TarjetaContenido className="space-y-3">
            {ticketsRecientes.map((ticket) => {
              const estadoInfo = ESTADOS_TICKET[ticket.estado];
              const prioridadInfo = PRIORIDADES_TICKET[ticket.prioridad];
              return (
                <Link key={ticket.id} href={`/tickets/${ticket.id}`} className="flex items-center gap-3 rounded-lg p-2 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                  <div className={`h-2 w-2 rounded-full ${prioridadInfo.color}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{ticket.asunto}</p>
                    <p className="text-xs text-gray-500">{tiempoRelativo(ticket.updated_at)}</p>
                  </div>
                  <Badge variante={ticket.estado === "abierto" ? "azul" : ticket.estado === "resuelto" ? "verde" : "amarillo"} tamaño="sm">
                    {estadoInfo.etiqueta}
                  </Badge>
                </Link>
              );
            })}
          </TarjetaContenido>
        </Tarjeta>

        {/* Widget: Eventos próximos */}
        <Tarjeta>
          <TarjetaCabecera>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-green-600" />
                <TarjetaTitulo>Próximos eventos</TarjetaTitulo>
              </div>
              <Link href="/calendario" className="text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center gap-1">
                Ver calendario <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </TarjetaCabecera>
          <TarjetaContenido className="space-y-3">
            {eventosProximos.map((evento) => (
              <div key={evento.id} className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800">
                  <span className="text-xs font-bold text-gray-900 dark:text-white">
                    {new Date(evento.fecha_inicio).getDate()}
                  </span>
                  <span className="text-[10px] uppercase text-gray-500">
                    {new Date(evento.fecha_inicio).toLocaleDateString("es-ES", { month: "short" })}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{evento.titulo}</p>
                  <p className="text-xs text-gray-500">{evento.descripcion}</p>
                </div>
              </div>
            ))}
            {eventosProximos.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">No hay eventos próximos</p>
            )}
          </TarjetaContenido>
        </Tarjeta>

        {/* Widget: Tareas pendientes */}
        <Tarjeta>
          <TarjetaCabecera>
            <div className="flex items-center gap-2">
              <ListTodo className="h-5 w-5 text-purple-600" />
              <TarjetaTitulo>Tareas pendientes</TarjetaTitulo>
            </div>
          </TarjetaCabecera>
          <TarjetaContenido className="space-y-3">
            {mockTareasPendientes.map((tarea) => (
              <div key={tarea.id} className="flex items-center gap-3 rounded-lg p-2 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                <div className="h-4 w-4 rounded border-2 border-gray-300 dark:border-gray-600" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 dark:text-white">{tarea.titulo}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="h-3 w-3 text-gray-400" />
                    <p className="text-xs text-gray-500">
                      Vence {formatearFecha(tarea.fecha_limite, { month: "short", day: "numeric" })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </TarjetaContenido>
        </Tarjeta>
      </div>
    </div>
  );
}
