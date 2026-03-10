/**
 * @module app/calendario/page
 * @description Calendario corporativo con vista mensual.
 * Muestra eventos de empresa, reuniones, festivos y vacaciones con colores distintos.
 */

"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Tarjeta, TarjetaCabecera, TarjetaTitulo, TarjetaContenido } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Boton } from "@/components/ui/Button";
import { mockEventos } from "@/config/mock-data/calendar";
import { formatearFecha } from "@/lib/utils";

/** Colores por tipo de evento */
const COLORES_TIPO: Record<string, { bg: string; text: string; badge: "azul" | "verde" | "rojo" | "morado" }> = {
  evento_empresa: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-700 dark:text-blue-300", badge: "azul" },
  reunion: { bg: "bg-purple-100 dark:bg-purple-900/30", text: "text-purple-700 dark:text-purple-300", badge: "morado" },
  festivo: { bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-700 dark:text-red-300", badge: "rojo" },
  vacaciones: { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-700 dark:text-green-300", badge: "verde" },
};

/** Etiquetas de tipo de evento en español */
const ETIQUETAS_TIPO: Record<string, string> = {
  evento_empresa: "Empresa",
  reunion: "Reunión",
  festivo: "Festivo",
  vacaciones: "Vacaciones",
};

/** Nombres de los días de la semana */
const DIAS_SEMANA = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

/** Nombres de los meses del año */
const MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

export default function PaginaCalendario() {
  const [mesActual, setMesActual] = React.useState(new Date(2025, 2, 1)); // Marzo 2025

  /** Obtener el primer día del mes (ajustado para que la semana empiece en lunes) */
  const primerDia = new Date(mesActual.getFullYear(), mesActual.getMonth(), 1);
  const ultimoDia = new Date(mesActual.getFullYear(), mesActual.getMonth() + 1, 0);

  /** Calcular offset del primer día (lunes = 0, domingo = 6) */
  const offsetInicio = (primerDia.getDay() + 6) % 7;
  const totalDias = ultimoDia.getDate();

  /** Navegar al mes anterior */
  const mesAnterior = () => setMesActual(new Date(mesActual.getFullYear(), mesActual.getMonth() - 1, 1));
  /** Navegar al mes siguiente */
  const mesSiguiente = () => setMesActual(new Date(mesActual.getFullYear(), mesActual.getMonth() + 1, 1));

  /** Obtener eventos de un día específico */
  const getEventosDia = (dia: number) => {
    const fecha = new Date(mesActual.getFullYear(), mesActual.getMonth(), dia);
    return mockEventos.filter((e) => {
      const inicio = new Date(e.fecha_inicio);
      const fin = new Date(e.fecha_fin);
      return fecha >= new Date(inicio.getFullYear(), inicio.getMonth(), inicio.getDate()) &&
             fecha <= new Date(fin.getFullYear(), fin.getMonth(), fin.getDate());
    });
  };

  /** Verificar si un día es hoy */
  const esHoy = (dia: number) => {
    const hoy = new Date();
    return dia === hoy.getDate() && mesActual.getMonth() === hoy.getMonth() && mesActual.getFullYear() === hoy.getFullYear();
  };

  // Generar celdas del calendario
  const celdas = [];
  for (let i = 0; i < offsetInicio; i++) celdas.push(null);
  for (let d = 1; d <= totalDias; d++) celdas.push(d);

  return (
    <div className="animar-entrada space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Calendario corporativo</h1>

      <Tarjeta>
        <TarjetaCabecera>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Boton variante="fantasma" tamaño="icono" onClick={mesAnterior} title="Mes anterior">
                <ChevronLeft className="h-5 w-5" />
              </Boton>
              <TarjetaTitulo className="min-w-[200px] text-center">
                {MESES[mesActual.getMonth()]} {mesActual.getFullYear()}
              </TarjetaTitulo>
              <Boton variante="fantasma" tamaño="icono" onClick={mesSiguiente} title="Mes siguiente">
                <ChevronRight className="h-5 w-5" />
              </Boton>
            </div>
            {/* Leyenda */}
            <div className="hidden md:flex gap-3">
              {Object.entries(ETIQUETAS_TIPO).map(([tipo, etiqueta]) => (
                <div key={tipo} className="flex items-center gap-1.5">
                  <div className={`h-2.5 w-2.5 rounded-full ${COLORES_TIPO[tipo].bg} border ${COLORES_TIPO[tipo].text}`} />
                  <span className="text-xs text-gray-500">{etiqueta}</span>
                </div>
              ))}
            </div>
          </div>
        </TarjetaCabecera>
        <TarjetaContenido>
          {/* Cabecera de días */}
          <div className="grid grid-cols-7 gap-px mb-2">
            {DIAS_SEMANA.map((dia) => (
              <div key={dia} className="py-2 text-center text-xs font-semibold text-gray-500 dark:text-gray-400">
                {dia}
              </div>
            ))}
          </div>

          {/* Celdas del calendario */}
          <div className="grid grid-cols-7 gap-px rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800">
            {celdas.map((dia, i) => {
              const eventos = dia ? getEventosDia(dia) : [];
              return (
                <div
                  key={i}
                  className={`min-h-[100px] p-1.5 bg-white dark:bg-gray-950 ${
                    !dia ? "bg-gray-50 dark:bg-gray-900/50" : ""
                  }`}
                >
                  {dia && (
                    <>
                      <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm ${
                        esHoy(dia) ? "bg-blue-600 text-white font-bold" : "text-gray-700 dark:text-gray-300"
                      }`}>
                        {dia}
                      </span>
                      <div className="mt-1 space-y-0.5">
                        {eventos.slice(0, 2).map((evt) => {
                          const color = COLORES_TIPO[evt.tipo] || COLORES_TIPO.evento_empresa;
                          return (
                            <div key={evt.id} className={`truncate rounded px-1.5 py-0.5 text-[10px] font-medium ${color.bg} ${color.text}`} title={evt.titulo}>
                              {evt.titulo}
                            </div>
                          );
                        })}
                        {eventos.length > 2 && (
                          <span className="text-[10px] text-gray-400 pl-1">+{eventos.length - 2} más</span>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </TarjetaContenido>
      </Tarjeta>

      {/* Lista de eventos del mes */}
      <Tarjeta>
        <TarjetaCabecera>
          <TarjetaTitulo>Eventos de {MESES[mesActual.getMonth()]}</TarjetaTitulo>
        </TarjetaCabecera>
        <TarjetaContenido className="space-y-3">
          {mockEventos
            .filter((e) => {
              const d = new Date(e.fecha_inicio);
              return d.getMonth() === mesActual.getMonth() && d.getFullYear() === mesActual.getFullYear();
            })
            .sort((a, b) => new Date(a.fecha_inicio).getTime() - new Date(b.fecha_inicio).getTime())
            .map((evt) => {
              const color = COLORES_TIPO[evt.tipo];
              return (
                <div key={evt.id} className="flex items-start gap-3 py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                  <div className={`mt-0.5 h-3 w-3 rounded-full shrink-0 ${color.bg} border ${color.text}`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{evt.titulo}</p>
                    <p className="text-xs text-gray-500">{evt.descripcion}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {formatearFecha(evt.fecha_inicio, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                  <Badge variante={color.badge} tamaño="sm">{ETIQUETAS_TIPO[evt.tipo]}</Badge>
                </div>
              );
            })}
        </TarjetaContenido>
      </Tarjeta>
    </div>
  );
}
