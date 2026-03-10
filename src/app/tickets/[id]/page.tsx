/**
 * @module app/tickets/[id]/page
 * @description Detalle de un ticket con conversación, cambio de estado y asignación.
 */

"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Send } from "lucide-react";
import { Tarjeta, TarjetaCabecera, TarjetaTitulo, TarjetaContenido } from "@/components/ui/Card";
import { Boton } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { mockTickets, mockRespuestasTicket } from "@/config/mock-data/tickets";
import { mockUsuarios } from "@/config/mock-data/users";
import { ESTADOS_TICKET, PRIORIDADES_TICKET } from "@/lib/constants";
import { formatearFecha } from "@/lib/utils";
import { useAuthStore } from "@/stores/authStore";

/** Variantes de color para los badges de estado */
const VARIANTE_ESTADO: Record<string, "azul" | "amarillo" | "naranja" | "verde" | "defecto" | "rojo"> = {
  abierto: "azul", en_progreso: "amarillo", esperando_respuesta: "naranja",
  resuelto: "verde", cerrado: "defecto", cancelado: "rojo",
};

export default function PaginaDetalleTicket() {
  const params = useParams();
  const router = useRouter();
  const { usuario } = useAuthStore();
  const ticketId = params.id as string;

  const [nuevoMensaje, setNuevoMensaje] = React.useState("");

  // Buscar el ticket en los datos mock
  const ticket = mockTickets.find((t) => t.id === ticketId);
  const respuestas = mockRespuestasTicket.filter((r) => r.ticket_id === ticketId);

  /** Obtener usuario por ID */
  const getUsuario = (id: string) => mockUsuarios.find((u) => u.id === id);

  if (!ticket) {
    return (
      <div className="animar-entrada py-12 text-center">
        <p className="text-gray-500">Ticket no encontrado</p>
        <Boton variante="enlace" onClick={() => router.push("/tickets")} className="mt-4">
          Volver a tickets
        </Boton>
      </div>
    );
  }

  const creador = getUsuario(ticket.creador_id);
  const asignado = ticket.asignado_id ? getUsuario(ticket.asignado_id) : null;

  /** Enviar un nuevo mensaje al hilo */
  const handleEnviarMensaje = () => {
    if (!nuevoMensaje.trim()) return;
    toast.success("Respuesta enviada correctamente");
    setNuevoMensaje("");
  };

  return (
    <div className="animar-entrada mx-auto max-w-4xl space-y-6">
      {/* Botón volver */}
      <button
        onClick={() => router.push("/tickets")}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Volver a tickets
      </button>

      {/* Cabecera del ticket */}
      <Tarjeta>
        <TarjetaCabecera>
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div>
              <p className="text-xs text-gray-400 mb-1">#{ticket.id.toUpperCase()}</p>
              <TarjetaTitulo className="text-xl">{ticket.asunto}</TarjetaTitulo>
            </div>
            <div className="flex gap-2 shrink-0">
              <Badge variante={VARIANTE_ESTADO[ticket.estado]}>
                {ESTADOS_TICKET[ticket.estado].etiqueta}
              </Badge>
              <Badge variante={ticket.prioridad === "urgente" ? "rojo" : ticket.prioridad === "alta" ? "naranja" : "azul"}>
                {PRIORIDADES_TICKET[ticket.prioridad].etiqueta}
              </Badge>
            </div>
          </div>
        </TarjetaCabecera>
        <TarjetaContenido>
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">{ticket.descripcion}</p>

          {/* Info del ticket */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-900">
            <div>
              <p className="text-xs text-gray-500">Creado por</p>
              <div className="flex items-center gap-2 mt-1">
                {creador && <Avatar src={creador.foto_url} nombre={creador.nombre} apellidos={creador.apellidos} tamaño="sm" className="h-5 w-5 text-[8px]" />}
                <span className="text-sm font-medium text-gray-900 dark:text-white">{creador?.nombre}</span>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500">Asignado a</p>
              <div className="flex items-center gap-2 mt-1">
                {asignado ? (
                  <>
                    <Avatar src={asignado.foto_url} nombre={asignado.nombre} apellidos={asignado.apellidos} tamaño="sm" className="h-5 w-5 text-[8px]" />
                    <span className="text-sm text-gray-900 dark:text-white">{asignado.nombre}</span>
                  </>
                ) : (
                  <span className="text-sm text-gray-400">Sin asignar</span>
                )}
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500">Categoría</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white mt-1">{ticket.categoria}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Creado el</p>
              <p className="text-sm text-gray-900 dark:text-white mt-1">{formatearFecha(ticket.created_at, { month: "short", day: "numeric", year: "numeric" })}</p>
            </div>
          </div>
        </TarjetaContenido>
      </Tarjeta>

      {/* Conversación */}
      <Tarjeta>
        <TarjetaCabecera>
          <TarjetaTitulo>Conversación ({respuestas.length})</TarjetaTitulo>
        </TarjetaCabecera>
        <TarjetaContenido className="space-y-4">
          {respuestas.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">No hay respuestas todavía</p>
          ) : (
            respuestas.map((resp) => {
              const autor = getUsuario(resp.autor_id);
              const esMio = resp.autor_id === usuario?.id;
              return (
                <div key={resp.id} className={`flex gap-3 ${esMio ? "flex-row-reverse" : ""}`}>
                  <Avatar src={autor?.foto_url} nombre={autor?.nombre || ""} apellidos={autor?.apellidos || ""} tamaño="sm" className="mt-1 shrink-0" />
                  <div className={`max-w-[75%] rounded-xl px-4 py-3 ${esMio ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-medium ${esMio ? "text-blue-100" : "text-gray-500 dark:text-gray-400"}`}>
                        {autor?.nombre} {autor?.apellidos}
                      </span>
                      <span className={`text-xs ${esMio ? "text-blue-200" : "text-gray-400"}`}>
                        {formatearFecha(resp.created_at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                    <p className="text-sm">{resp.contenido}</p>
                    {resp.adjuntos.length > 0 && (
                      <div className="mt-2 flex gap-2">
                        {resp.adjuntos.map((adj) => (
                          <span key={adj} className={`text-xs px-2 py-1 rounded ${esMio ? "bg-blue-500" : "bg-gray-200 dark:bg-gray-700"}`}>
                            📎 {adj}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}

          {/* Formulario de respuesta */}
          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
            <input
              type="text"
              placeholder="Escribe una respuesta..."
              value={nuevoMensaje}
              onChange={(e) => setNuevoMensaje(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleEnviarMensaje()}
              className="flex-1 h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            />
            <Boton variante="primario" tamaño="icono" onClick={handleEnviarMensaje} title="Enviar respuesta">
              <Send className="h-4 w-4" />
            </Boton>
          </div>
        </TarjetaContenido>
      </Tarjeta>
    </div>
  );
}
