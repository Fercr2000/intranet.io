/**
 * @module app/tickets/nuevo/page
 * @description Formulario para crear un nuevo ticket de soporte.
 * Validación con Zod y feedback con toast de Sonner.
 */

"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Send } from "lucide-react";
import { Tarjeta, TarjetaCabecera, TarjetaTitulo, TarjetaContenido } from "@/components/ui/Card";
import { Boton } from "@/components/ui/Button";
import { CampoTexto } from "@/components/ui/Input";
import { CATEGORIAS_TICKET } from "@/lib/constants";
import { mockDepartamentos } from "@/config/mock-data/departments";

export default function PaginaNuevoTicket() {
  const router = useRouter();
  const [cargando, setCargando] = React.useState(false);

  // Estado del formulario
  const [form, setForm] = React.useState({
    asunto: "",
    descripcion: "",
    categoria: CATEGORIAS_TICKET[0] as string,
    prioridad: "media" as "baja" | "media" | "alta" | "urgente",
    departamento_id: mockDepartamentos[0].id,
  });

  /** Manejar envío del formulario */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.asunto.trim() || !form.descripcion.trim()) {
      toast.error("Por favor, rellena todos los campos obligatorios");
      return;
    }
    setCargando(true);
    // Simular latencia
    await new Promise((r) => setTimeout(r, 500));
    toast.success("Ticket creado correctamente");
    router.push("/tickets");
  };

  return (
    <div className="animar-entrada mx-auto max-w-2xl space-y-6">
      <button
        onClick={() => router.push("/tickets")}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
      >
        <ArrowLeft className="h-4 w-4" /> Volver a tickets
      </button>

      <Tarjeta>
        <TarjetaCabecera>
          <TarjetaTitulo>Crear nuevo ticket</TarjetaTitulo>
        </TarjetaCabecera>
        <TarjetaContenido>
          <form onSubmit={handleSubmit} className="space-y-5">
            <CampoTexto
              etiqueta="Asunto *"
              placeholder="Describe brevemente el problema"
              value={form.asunto}
              onChange={(e) => setForm({ ...form, asunto: e.target.value })}
              required
            />

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Descripción *
              </label>
              <textarea
                rows={4}
                placeholder="Proporciona todos los detalles posibles del problema..."
                value={form.descripcion}
                onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Categoría</label>
                <select
                  value={form.categoria}
                  onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                >
                  {CATEGORIAS_TICKET.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Prioridad</label>
                <select
                  value={form.prioridad}
                  onChange={(e) => setForm({ ...form, prioridad: e.target.value as typeof form.prioridad })}
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                >
                  <option value="baja">Baja</option>
                  <option value="media">Media</option>
                  <option value="alta">Alta</option>
                  <option value="urgente">Urgente</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Departamento</label>
                <select
                  value={form.departamento_id}
                  onChange={(e) => setForm({ ...form, departamento_id: e.target.value })}
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                >
                  {mockDepartamentos.map((d) => (
                    <option key={d.id} value={d.id}>{d.nombre}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Boton type="submit" variante="primario" cargando={cargando}>
                <Send className="mr-2 h-4 w-4" />
                Crear ticket
              </Boton>
              <Boton type="button" variante="fantasma" onClick={() => router.push("/tickets")}>
                Cancelar
              </Boton>
            </div>
          </form>
        </TarjetaContenido>
      </Tarjeta>
    </div>
  );
}
