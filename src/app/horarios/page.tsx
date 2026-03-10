/**
 * @module app/horarios/page
 * @description Página de horarios laborales con vista semanal día a día.
 *
 * Muestra un grid de 7 columnas (Lun-Dom) con bloques horarios codificados por color:
 * - 🔵 Oficina  - 🟣 Reunión  - 🟢 Formación  - 🟠 Guardia  - 💜 Teletrabajo  - ⬜ Libre
 *
 * Incluye selector de semana con navegación ← → y resumen de horas totales.
 */

"use client";

import React from "react";
import { ChevronLeft, ChevronRight, Clock, Monitor, Users, BookOpen, Shield, Laptop, Coffee } from "lucide-react";
import { Tarjeta, TarjetaContenido } from "@/components/ui/Card";
import { Boton } from "@/components/ui/Button";
import { mockHorariosSemanales } from "@/config/mock-data/schedule";
import { useAuthStore } from "@/stores/authStore";
import { TipoActividad, DiaSemana } from "@/types";

// =============================================================================
// Constantes de presentación
// =============================================================================

/** Etiquetas de los días de la semana */
const DIAS_LABELS: Record<DiaSemana, string> = {
  lunes: "Lunes",
  martes: "Martes",
  miercoles: "Miércoles",
  jueves: "Jueves",
  viernes: "Viernes",
  sabado: "Sábado",
  domingo: "Domingo",
};

/** Abreviaturas para móvil */
const DIAS_CORTOS: Record<DiaSemana, string> = {
  lunes: "Lun",
  martes: "Mar",
  miercoles: "Mié",
  jueves: "Jue",
  viernes: "Vie",
  sabado: "Sáb",
  domingo: "Dom",
};

/** Colores de fondo y texto para cada tipo de actividad */
const COLORES_ACTIVIDAD: Record<TipoActividad, { bg: string; text: string; border: string }> = {
  oficina:     { bg: "bg-blue-50 dark:bg-blue-950/30",   text: "text-blue-700 dark:text-blue-300",     border: "border-l-blue-500" },
  reunion:     { bg: "bg-purple-50 dark:bg-purple-950/30", text: "text-purple-700 dark:text-purple-300", border: "border-l-purple-500" },
  formacion:   { bg: "bg-green-50 dark:bg-green-950/30",  text: "text-green-700 dark:text-green-300",   border: "border-l-green-500" },
  guardia:     { bg: "bg-orange-50 dark:bg-orange-950/30", text: "text-orange-700 dark:text-orange-300", border: "border-l-orange-500" },
  teletrabajo: { bg: "bg-indigo-50 dark:bg-indigo-950/30", text: "text-indigo-700 dark:text-indigo-300", border: "border-l-indigo-500" },
  libre:       { bg: "bg-gray-50 dark:bg-gray-800/50",    text: "text-gray-400 dark:text-gray-500",     border: "border-l-gray-300 dark:border-l-gray-600" },
};

/** Etiquetas legibles para los tipos de actividad */
const ETIQUETAS_ACTIVIDAD: Record<TipoActividad, string> = {
  oficina: "Oficina",
  reunion: "Reunión",
  formacion: "Formación",
  guardia: "Guardia",
  teletrabajo: "Teletrabajo",
  libre: "Libre",
};

/** Iconos para cada tipo de actividad */
const ICONOS_ACTIVIDAD: Record<TipoActividad, React.ComponentType<{ className?: string }>> = {
  oficina: Monitor,
  reunion: Users,
  formacion: BookOpen,
  guardia: Shield,
  teletrabajo: Laptop,
  libre: Coffee,
};

/** Orden de los días de la semana */
const ORDEN_DIAS: DiaSemana[] = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"];

// =============================================================================
// Componente principal
// =============================================================================

export default function PaginaHorarios() {
  const { usuario } = useAuthStore();
  const [indiceSemana, setIndiceSemana] = React.useState(0);

  // Horarios del usuario actual
  const misHorarios = mockHorariosSemanales.filter((h) => h.empleado_id === usuario?.id);
  const horarioActual = misHorarios[indiceSemana] || misHorarios[0];

  /** Calcular duración de un bloque en horas */
  const calcularDuracion = (inicio: string, fin: string): number => {
    const [hi, mi] = inicio.split(":").map(Number);
    const [hf, mf] = fin.split(":").map(Number);
    return (hf * 60 + mf - hi * 60 - mi) / 60;
  };

  /** Calcular horas totales de trabajo (excluyendo "libre") */
  const horasTotalesSemana = React.useMemo(() => {
    if (!horarioActual) return 0;
    return horarioActual.dias.reduce((total, dia) => {
      return total + dia.bloques
        .filter((b) => b.tipo !== "libre")
        .reduce((sum, b) => sum + calcularDuracion(b.inicio, b.fin), 0);
    }, 0);
  }, [horarioActual]);

  /** Horas de trabajo de un día */
  const horasDia = (dia: typeof horarioActual.dias[0]) => {
    return dia.bloques
      .filter((b) => b.tipo !== "libre")
      .reduce((sum, b) => sum + calcularDuracion(b.inicio, b.fin), 0);
  };

  if (!horarioActual) {
    return (
      <div className="animar-entrada py-16 text-center">
        <Clock className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600" />
        <p className="mt-3 text-gray-500">No hay horarios registrados para tu usuario</p>
      </div>
    );
  }

  return (
    <div className="animar-entrada space-y-6">
      {/* Cabecera con selector de semana */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mis horarios</h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400">Vista semanal con bloques de actividad</p>
        </div>
        <div className="flex items-center gap-2">
          <Boton
            variante="contorno"
            tamaño="icono"
            onClick={() => setIndiceSemana((i) => Math.max(0, i - 1))}
            title="Semana anterior"
          >
            <ChevronLeft className="h-4 w-4" />
          </Boton>
          <span className="min-w-[100px] text-center text-sm font-semibold text-gray-900 dark:text-white">
            {horarioActual.semana}
          </span>
          <Boton
            variante="contorno"
            tamaño="icono"
            onClick={() => setIndiceSemana((i) => Math.min(misHorarios.length - 1, i + 1))}
            title="Semana siguiente"
          >
            <ChevronRight className="h-4 w-4" />
          </Boton>
        </div>
      </div>

      {/* Resumen de horas */}
      <div className="flex items-center gap-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 px-5 py-3 dark:from-blue-950/30 dark:to-indigo-950/30">
        <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
        <div>
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            Total semanal: <span className="text-blue-600 dark:text-blue-400">{horasTotalesSemana}h</span>
          </p>
          <p className="text-xs text-gray-500">Jornada máxima legal: 40h/semana (ET art. 34)</p>
        </div>
      </div>

      {/* Leyenda de colores */}
      <div className="flex flex-wrap gap-3">
        {(["oficina", "reunion", "formacion", "guardia", "teletrabajo", "libre"] as TipoActividad[]).map((tipo) => {
          const Icono = ICONOS_ACTIVIDAD[tipo];
          return (
            <div key={tipo} className="flex items-center gap-1.5 text-xs">
              <div className={`h-3 w-3 rounded-sm ${COLORES_ACTIVIDAD[tipo].bg} border ${COLORES_ACTIVIDAD[tipo].border}`} />
              <Icono className={`h-3 w-3 ${COLORES_ACTIVIDAD[tipo].text}`} />
              <span className="text-gray-600 dark:text-gray-400">{ETIQUETAS_ACTIVIDAD[tipo]}</span>
            </div>
          );
        })}
      </div>

      {/* Grid semanal */}
      <div className="grid grid-cols-7 gap-2">
        {ORDEN_DIAS.map((diaKey) => {
          const diaData = horarioActual.dias.find((d) => d.dia === diaKey);
          const bloques = diaData?.bloques || [];
          const horas = diaData ? horasDia(diaData) : 0;
          const esFinDeSemana = diaKey === "sabado" || diaKey === "domingo";

          return (
            <Tarjeta key={diaKey} className={`${esFinDeSemana && bloques.length === 0 ? "opacity-50" : ""}`}>
              {/* Cabecera del día */}
              <div className="border-b border-gray-100 px-2 py-2 dark:border-gray-800 text-center">
                <p className="text-xs font-bold text-gray-900 dark:text-white hidden sm:block">
                  {DIAS_LABELS[diaKey]}
                </p>
                <p className="text-xs font-bold text-gray-900 dark:text-white sm:hidden">
                  {DIAS_CORTOS[diaKey]}
                </p>
                {horas > 0 && (
                  <p className="text-[10px] text-gray-400 mt-0.5">{horas}h</p>
                )}
              </div>

              {/* Bloques de actividad */}
              <TarjetaContenido className="p-1.5 space-y-1 min-h-[120px]">
                {bloques.length === 0 ? (
                  <div className="flex h-full items-center justify-center py-6">
                    <p className="text-[10px] text-gray-300 dark:text-gray-600">Libre</p>
                  </div>
                ) : (
                  bloques.map((bloque, idx) => {
                    const color = COLORES_ACTIVIDAD[bloque.tipo];
                    const Icono = ICONOS_ACTIVIDAD[bloque.tipo];
                    return (
                      <div
                        key={idx}
                        className={`rounded-md border-l-2 p-1.5 ${color.bg} ${color.border}`}
                        title={`${bloque.titulo} (${bloque.inicio} - ${bloque.fin})`}
                      >
                        <div className="flex items-center gap-1">
                          <Icono className={`h-3 w-3 shrink-0 ${color.text}`} />
                          <span className={`text-[10px] font-medium truncate ${color.text}`}>
                            {bloque.titulo}
                          </span>
                        </div>
                        <p className={`text-[9px] mt-0.5 ${color.text} opacity-70`}>
                          {bloque.inicio} - {bloque.fin}
                        </p>
                      </div>
                    );
                  })
                )}
              </TarjetaContenido>
            </Tarjeta>
          );
        })}
      </div>
    </div>
  );
}
