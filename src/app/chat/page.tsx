/**
 * @module app/chat/page
 * @description Página del chat interno con lista de conversaciones y área de mensajes.
 */

"use client";

import React from "react";
import { Send, Hash, User as UserIcon } from "lucide-react";
import { Tarjeta } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Boton } from "@/components/ui/Button";
import { mockConversaciones, mockMensajes } from "@/config/mock-data/chat";
import { mockUsuarios } from "@/config/mock-data/users";
import { useAuthStore } from "@/stores/authStore";
import { cn, tiempoRelativo } from "@/lib/utils";

export default function PaginaChat() {
  const { usuario } = useAuthStore();
  const [conversacionActiva, setConversacionActiva] = React.useState<string | null>(null);
  const [nuevoMensaje, setNuevoMensaje] = React.useState("");
  const [mensajesLocales, setMensajesLocales] = React.useState(mockMensajes);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  // Conversaciones del usuario actual
  const misConversaciones = mockConversaciones.filter((c) =>
    usuario ? c.participantes.includes(usuario.id) : false
  );

  // Mensajes de la conversación activa
  const mensajesActivos = mensajesLocales
    .filter((m) => m.conversacion_id === conversacionActiva)
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());

  // Auto-scroll al final cuando cambian los mensajes
  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [mensajesActivos.length]);

  /** Obtener usuario por ID */
  const getUsuario = (id: string) => mockUsuarios.find((u) => u.id === id);

  /** Obtener el nombre visible de una conversación */
  const getNombreConversacion = (conv: typeof misConversaciones[0]) => {
    if (conv.tipo === "departamento") return conv.nombre || "Canal";
    // Para chat individual, mostrar el nombre del otro participante
    const otroId = conv.participantes.find((p) => p !== usuario?.id);
    const otro = otroId ? getUsuario(otroId) : null;
    return otro ? `${otro.nombre} ${otro.apellidos}` : "Chat";
  };

  /** Enviar un nuevo mensaje */
  const handleEnviar = () => {
    if (!nuevoMensaje.trim() || !conversacionActiva || !usuario) return;
    const msg = {
      id: `msg-local-${Date.now()}`,
      conversacion_id: conversacionActiva,
      autor_id: usuario.id,
      contenido: nuevoMensaje,
      adjunto_url: null,
      leido: false,
      created_at: new Date().toISOString(),
    };
    setMensajesLocales((prev) => [...prev, msg]);
    setNuevoMensaje("");
  };

  /** Último mensaje de una conversación (para la preview) */
  const getUltimoMensaje = (convId: string) => {
    const msgs = mensajesLocales.filter((m) => m.conversacion_id === convId);
    return msgs.length > 0 ? msgs[msgs.length - 1] : null;
  };

  return (
    <div className="animar-entrada">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Chat interno</h1>

      <Tarjeta className="flex h-[calc(100vh-220px)] overflow-hidden">
        {/* Panel izquierdo: lista de conversaciones */}
        <div className="w-80 shrink-0 border-r border-gray-200 dark:border-gray-800 flex flex-col">
          <div className="p-4 border-b border-gray-200 dark:border-gray-800">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Conversaciones</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {misConversaciones.map((conv) => {
              const ultimoMsg = getUltimoMensaje(conv.id);
              const activo = conversacionActiva === conv.id;
              const otroId = conv.tipo === "individual" ? conv.participantes.find((p) => p !== usuario?.id) : null;
              const otroUsuario = otroId ? getUsuario(otroId) : null;

              return (
                <button
                  key={conv.id}
                  onClick={() => setConversacionActiva(conv.id)}
                  className={cn(
                    "flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-gray-50 dark:hover:bg-gray-900",
                    activo && "bg-blue-50 dark:bg-blue-950/30"
                  )}
                >
                  {conv.tipo === "departamento" ? (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
                      <Hash className="h-5 w-5" />
                    </div>
                  ) : (
                    <Avatar src={otroUsuario?.foto_url} nombre={otroUsuario?.nombre || ""} apellidos={otroUsuario?.apellidos || ""} tamaño="md" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {getNombreConversacion(conv)}
                    </p>
                    {ultimoMsg && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{ultimoMsg.contenido}</p>
                    )}
                  </div>
                  {ultimoMsg && (
                    <span className="text-[10px] text-gray-400 shrink-0">{tiempoRelativo(ultimoMsg.created_at)}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel derecho: mensajes */}
        <div className="flex flex-1 flex-col">
          {conversacionActiva ? (
            <>
              {/* Cabecera de la conversación */}
              <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-3 dark:border-gray-800">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                  {getNombreConversacion(misConversaciones.find((c) => c.id === conversacionActiva)!)}
                </h3>
              </div>

              {/* Mensajes */}
              <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
                {mensajesActivos.map((msg) => {
                  const autor = getUsuario(msg.autor_id);
                  const esMio = msg.autor_id === usuario?.id;
                  return (
                    <div key={msg.id} className={`flex gap-2 ${esMio ? "flex-row-reverse" : ""}`}>
                      <Avatar src={autor?.foto_url} nombre={autor?.nombre || ""} apellidos={autor?.apellidos || ""} tamaño="sm" className="mt-1 shrink-0" />
                      <div className={cn("max-w-[70%] rounded-2xl px-4 py-2", esMio ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-gray-800")}>
                        <p className={`text-xs font-medium mb-0.5 ${esMio ? "text-blue-100" : "text-gray-500 dark:text-gray-400"}`}>
                          {autor?.nombre}
                        </p>
                        <p className="text-sm">{msg.contenido}</p>
                        <p className={`text-[10px] mt-1 ${esMio ? "text-blue-200" : "text-gray-400"}`}>
                          {new Date(msg.created_at).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Input de mensaje */}
              <div className="border-t border-gray-200 p-4 dark:border-gray-800">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Escribe un mensaje..."
                    value={nuevoMensaje}
                    onChange={(e) => setNuevoMensaje(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleEnviar()}
                    className="flex-1 h-10 rounded-full border border-gray-300 bg-white px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                  />
                  <Boton variante="primario" tamaño="icono" onClick={handleEnviar} className="rounded-full" title="Enviar">
                    <Send className="h-4 w-4" />
                  </Boton>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                  <UserIcon className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-gray-500 dark:text-gray-400">Selecciona una conversación para empezar</p>
              </div>
            </div>
          )}
        </div>
      </Tarjeta>
    </div>
  );
}
