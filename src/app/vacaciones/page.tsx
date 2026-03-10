/**
 * @module app/vacaciones/page
 * @description Gestión de Ausencias — reemplaza la anterior página de "Vacaciones".
 *
 * Funcionalidades:
 * 1. Panel de saldo: tarjetas con días disponibles/consumidos por tipo
 * 2. Formulario de solicitud: tipo de ausencia + fechas + motivo
 * 3. Historial de solicitudes con filtro por tipo y estado
 * 4. Info de normativa española en panel informativo
 * 5. Aprobación de solicitudes (solo responsables/admin)
 *
 * Normativa aplicable:
 * - Vacaciones: 30 días naturales/año (ET art. 38) ≈ 22 laborables
 * - Asuntos propios: según convenio colectivo
 * - Teletrabajo: Ley 10/2021 de trabajo a distancia
 * - Permisos retribuidos: ET art. 37.3
 */

"use client";

import React from "react";
import {
  Palmtree, User, Laptop, FileText, Plus, Check, X,
  Info, TrendingDown
} from "lucide-react";
import { toast } from "sonner";
import { Tarjeta, TarjetaCabecera, TarjetaTitulo, TarjetaContenido } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Boton } from "@/components/ui/Button";
import { CampoTexto } from "@/components/ui/Input";
import { Avatar } from "@/components/ui/Avatar";
import {
  mockSolicitudesAusencia,
  mockBalanceAusencias,
} from "@/config/mock-data/schedule";
import { mockUsuarios } from "@/config/mock-data/users";
import { useAuthStore } from "@/stores/authStore";
import { usePermission } from "@/hooks/usePermission";
import { formatearFecha } from "@/lib/utils";
import { TipoAusencia } from "@/types";

// =============================================================================
// Constantes de presentación
// =============================================================================

/** Configuración visual para cada tipo de ausencia */
const CONFIG_TIPO: Record<TipoAusencia, {
  etiqueta: string;
  icono: React.ComponentType<{ className?: string }>;
  colorFondo: string;
  colorTexto: string;
  badgeVariante: "verde" | "azul" | "morado" | "naranja";
}> = {
  vacaciones: {
    etiqueta: "Vacaciones",
    icono: Palmtree,
    colorFondo: "bg-green-50 dark:bg-green-950/20",
    colorTexto: "text-green-600 dark:text-green-400",
    badgeVariante: "verde",
  },
  asuntos_propios: {
    etiqueta: "Asuntos propios",
    icono: User,
    colorFondo: "bg-blue-50 dark:bg-blue-950/20",
    colorTexto: "text-blue-600 dark:text-blue-400",
    badgeVariante: "azul",
  },
  teletrabajo: {
    etiqueta: "Teletrabajo",
    icono: Laptop,
    colorFondo: "bg-purple-50 dark:bg-purple-950/20",
    colorTexto: "text-purple-600 dark:text-purple-400",
    badgeVariante: "morado",
  },
  permiso_retribuido: {
    etiqueta: "Permiso retribuido",
    icono: FileText,
    colorFondo: "bg-orange-50 dark:bg-orange-950/20",
    colorTexto: "text-orange-600 dark:text-orange-400",
    badgeVariante: "naranja",
  },
};

/** Variantes de color para estados de solicitud */
const VARIANTE_ESTADO: Record<string, "amarillo" | "verde" | "rojo"> = {
  pendiente: "amarillo",
  aprobada: "verde",
  rechazada: "rojo",
};

// =============================================================================
// Componente principal
// =============================================================================

export default function PaginaAusencias() {
  const { usuario } = useAuthStore();
  const { esResponsable } = usePermission();
  const [mostrarFormulario, setMostrarFormulario] = React.useState(false);
  const [filtroTipo, setFiltroTipo] = React.useState<string>("todos");

  // Estado del formulario de nueva solicitud
  const [form, setForm] = React.useState({
    tipo: "vacaciones" as TipoAusencia,
    fecha_inicio: "",
    fecha_fin: "",
    motivo: "",
  });

  // Balance del usuario actual
  const miBalance = mockBalanceAusencias.find((b) => b.empleado_id === usuario?.id);

  // Mis solicitudes (filtradas por tipo si aplica)
  const misSolicitudes = mockSolicitudesAusencia
    .filter((s) => s.empleado_id === usuario?.id)
    .filter((s) => filtroTipo === "todos" || s.tipo === filtroTipo)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  // Solicitudes pendientes de aprobación (solo responsables/admin)
  const solicitudesPendientes = esResponsable
    ? mockSolicitudesAusencia.filter((s) => s.estado === "pendiente" && s.empleado_id !== usuario?.id)
    : [];

  /** Obtener usuario por ID */
  const getUsuario = (id: string) => mockUsuarios.find((u) => u.id === id);

  /** Enviar nueva solicitud */
  const handleSolicitar = () => {
    if (!form.fecha_inicio || !form.fecha_fin || !form.motivo.trim()) {
      toast.error("Por favor, rellena todos los campos");
      return;
    }
    toast.success(`Solicitud de ${CONFIG_TIPO[form.tipo].etiqueta.toLowerCase()} enviada correctamente`);
    setMostrarFormulario(false);
    setForm({ tipo: "vacaciones", fecha_inicio: "", fecha_fin: "", motivo: "" });
  };

  /** Aprobar una solicitud */
  const handleAprobar = (nombre: string) => toast.success(`Solicitud de ${nombre} aprobada`);
  /** Rechazar una solicitud */
  const handleRechazar = (nombre: string) => toast.error(`Solicitud de ${nombre} rechazada`);

  return (
    <div className="animar-entrada space-y-6">
      {/* Cabecera */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gestión de ausencias</h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400">
            Vacaciones, asuntos propios, teletrabajo y permisos
          </p>
        </div>
        <Boton variante="primario" onClick={() => setMostrarFormulario(!mostrarFormulario)}>
          <Plus className="mr-2 h-4 w-4" />
          Nueva solicitud
        </Boton>
      </div>

      {/* Panel de saldo de días */}
      {miBalance && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Tarjeta: Vacaciones */}
          <Tarjeta className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 dark:bg-green-950/20">
                <Palmtree className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Vacaciones</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {miBalance.vacaciones_asignadas - miBalance.vacaciones_consumidas}
                  <span className="text-sm font-normal text-gray-400"> / {miBalance.vacaciones_asignadas} días</span>
                </p>
              </div>
            </div>
            <div className="mt-2 h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-green-500 transition-all"
                style={{ width: `${(miBalance.vacaciones_consumidas / miBalance.vacaciones_asignadas) * 100}%` }}
              />
            </div>
          </Tarjeta>

          {/* Tarjeta: Asuntos propios */}
          <Tarjeta className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/20">
                <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Asuntos propios</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {miBalance.asuntos_propios_asignados - miBalance.asuntos_propios_consumidos}
                  <span className="text-sm font-normal text-gray-400"> / {miBalance.asuntos_propios_asignados} días</span>
                </p>
              </div>
            </div>
            <div className="mt-2 h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-blue-500 transition-all"
                style={{ width: `${(miBalance.asuntos_propios_consumidos / miBalance.asuntos_propios_asignados) * 100}%` }}
              />
            </div>
          </Tarjeta>

          {/* Tarjeta: Teletrabajo */}
          <Tarjeta className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-950/20">
                <Laptop className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Teletrabajo (este mes)</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {miBalance.teletrabajo_dias_mes - miBalance.teletrabajo_consumidos_mes}
                  <span className="text-sm font-normal text-gray-400"> / {miBalance.teletrabajo_dias_mes} días</span>
                </p>
              </div>
            </div>
            <div className="mt-2 h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-purple-500 transition-all"
                style={{ width: `${miBalance.teletrabajo_dias_mes > 0 ? (miBalance.teletrabajo_consumidos_mes / miBalance.teletrabajo_dias_mes) * 100 : 0}%` }}
              />
            </div>
          </Tarjeta>
        </div>
      )}

      {/* Info normativa */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900/30 dark:bg-blue-950/10">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
        <div className="text-xs text-blue-800 dark:text-blue-300 space-y-1">
          <p><strong>Normativa aplicable:</strong></p>
          <p>• <strong>Vacaciones:</strong> 22 días laborables/año (≈ 30 naturales — ET art. 38). Comunicar con 2 meses de antelación.</p>
          <p>• <strong>Asuntos propios:</strong> según convenio colectivo aplicable. Requieren solicitud previa.</p>
          <p>• <strong>Teletrabajo:</strong> regulado por Ley 10/2021. Requiere acuerdo escrito. Voluntario y reversible.</p>
          <p>• <strong>Permisos retribuidos</strong> (ET art. 37.3): matrimonio (15d), nacimiento hijo (5d), fallecimiento familiar (2-4d), mudanza (1d).</p>
        </div>
      </div>

      {/* Formulario de solicitud */}
      {mostrarFormulario && (
        <Tarjeta>
          <TarjetaCabecera>
            <TarjetaTitulo>Nueva solicitud de ausencia</TarjetaTitulo>
          </TarjetaCabecera>
          <TarjetaContenido>
            <div className="space-y-4">
              {/* Selector de tipo */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Tipo de ausencia</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(Object.entries(CONFIG_TIPO) as [TipoAusencia, typeof CONFIG_TIPO[TipoAusencia]][]).map(([tipo, config]) => {
                    const Icono = config.icono;
                    const seleccionado = form.tipo === tipo;
                    return (
                      <button
                        key={tipo}
                        type="button"
                        onClick={() => setForm({ ...form, tipo })}
                        className={`flex items-center gap-2 rounded-lg border p-3 text-left text-sm transition-all ${
                          seleccionado
                            ? `${config.colorFondo} border-current ${config.colorTexto} ring-2 ring-current ring-offset-1`
                            : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                        }`}
                      >
                        <Icono className={`h-4 w-4 shrink-0 ${seleccionado ? config.colorTexto : "text-gray-400"}`} />
                        <span className={`text-xs font-medium ${seleccionado ? config.colorTexto : "text-gray-600 dark:text-gray-300"}`}>
                          {config.etiqueta}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Fechas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CampoTexto
                  etiqueta="Fecha de inicio"
                  type="date"
                  value={form.fecha_inicio}
                  onChange={(e) => setForm({ ...form, fecha_inicio: e.target.value })}
                />
                <CampoTexto
                  etiqueta="Fecha de fin"
                  type="date"
                  value={form.fecha_fin}
                  onChange={(e) => setForm({ ...form, fecha_fin: e.target.value })}
                />
              </div>

              {/* Motivo */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Motivo</label>
                <textarea
                  rows={2}
                  placeholder="Indica el motivo de la solicitud..."
                  value={form.motivo}
                  onChange={(e) => setForm({ ...form, motivo: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white resize-none"
                />
              </div>

              <div className="flex gap-3">
                <Boton variante="primario" onClick={handleSolicitar}>Enviar solicitud</Boton>
                <Boton variante="fantasma" onClick={() => setMostrarFormulario(false)}>Cancelar</Boton>
              </div>
            </div>
          </TarjetaContenido>
        </Tarjeta>
      )}

      {/* Solicitudes pendientes de aprobación (solo responsables) */}
      {solicitudesPendientes.length > 0 && (
        <Tarjeta>
          <TarjetaCabecera>
            <TarjetaTitulo>Pendientes de aprobación ({solicitudesPendientes.length})</TarjetaTitulo>
          </TarjetaCabecera>
          <TarjetaContenido className="space-y-3">
            {solicitudesPendientes.map((sol) => {
              const empleado = getUsuario(sol.empleado_id);
              const config = CONFIG_TIPO[sol.tipo];
              const Icono = config.icono;
              return (
                <div
                  key={sol.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30"
                >
                  <Avatar src={empleado?.foto_url} nombre={empleado?.nombre || ""} apellidos={empleado?.apellidos || ""} tamaño="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {empleado?.nombre} {empleado?.apellidos}
                      </p>
                      <Badge variante={config.badgeVariante} tamaño="sm">
                        <Icono className="mr-1 h-3 w-3" />
                        {config.etiqueta}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500">
                      {formatearFecha(sol.fecha_inicio, { month: "short", day: "numeric" })} — {formatearFecha(sol.fecha_fin, { month: "short", day: "numeric" })}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{sol.motivo}</p>
                  </div>
                  <div className="flex gap-2">
                    <Boton variante="primario" tamaño="sm" onClick={() => handleAprobar(empleado?.nombre || "")}>
                      <Check className="h-4 w-4" />
                    </Boton>
                    <Boton variante="destructivo" tamaño="sm" onClick={() => handleRechazar(empleado?.nombre || "")}>
                      <X className="h-4 w-4" />
                    </Boton>
                  </div>
                </div>
              );
            })}
          </TarjetaContenido>
        </Tarjeta>
      )}

      {/* Historial de solicitudes */}
      <Tarjeta>
        <TarjetaCabecera>
          <div className="flex items-center justify-between w-full">
            <TarjetaTitulo>Mis solicitudes</TarjetaTitulo>
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              className="h-8 rounded-lg border border-gray-300 bg-white px-2 text-xs dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              aria-label="Filtrar por tipo"
            >
              <option value="todos">Todos los tipos</option>
              <option value="vacaciones">Vacaciones</option>
              <option value="asuntos_propios">Asuntos propios</option>
              <option value="teletrabajo">Teletrabajo</option>
              <option value="permiso_retribuido">Permiso retribuido</option>
            </select>
          </div>
        </TarjetaCabecera>
        <TarjetaContenido>
          {misSolicitudes.length === 0 ? (
            <div className="py-8 text-center">
              <TrendingDown className="mx-auto h-10 w-10 text-gray-300 dark:text-gray-600" />
              <p className="mt-2 text-sm text-gray-500">No hay solicitudes con este filtro</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {misSolicitudes.map((sol) => {
                const config = CONFIG_TIPO[sol.tipo];
                const Icono = config.icono;
                return (
                  <div key={sol.id} className="flex items-center gap-4 py-3">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${config.colorFondo}`}>
                      <Icono className={`h-5 w-5 ${config.colorTexto}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {config.etiqueta}
                        </p>
                        <Badge variante={VARIANTE_ESTADO[sol.estado]} tamaño="sm">
                          {sol.estado.charAt(0).toUpperCase() + sol.estado.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-500">
                        {formatearFecha(sol.fecha_inicio, { month: "long", day: "numeric" })} — {formatearFecha(sol.fecha_fin, { month: "long", day: "numeric" })}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">{sol.motivo}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </TarjetaContenido>
      </Tarjeta>
    </div>
  );
}
