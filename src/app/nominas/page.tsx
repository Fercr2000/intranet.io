/**
 * @module app/nominas/page
 * @description Página de consulta de nóminas del empleado.
 * Muestra un historial paginado por año con estado de pago y descarga simulada.
 */

"use client";

import React from "react";
import { Receipt, Download, FileText } from "lucide-react";
import { Tarjeta, TarjetaContenido } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Boton } from "@/components/ui/Button";
import { mockNominas } from "@/config/mock-data/payroll";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";

/** Nombres de meses en español */
const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

export default function PaginaNominas() {
  const { usuario } = useAuthStore();
  const [añoFiltro, setAñoFiltro] = React.useState("2025");

  // Nóminas del usuario actual filtradas por año
  const misNominas = mockNominas
    .filter((n) => n.empleado_id === usuario?.id && n.periodo.startsWith(añoFiltro))
    .sort((a, b) => b.periodo.localeCompare(a.periodo));

  /** Obtener nombre del mes desde el periodo "YYYY-MM" */
  const getNombreMes = (periodo: string) => {
    const mes = parseInt(periodo.split("-")[1], 10) - 1;
    return MESES[mes];
  };

  /** Simular descarga de nómina */
  const handleDescargar = (periodo: string) => {
    toast.success(`Descargando nómina de ${getNombreMes(periodo)} ${periodo.split("-")[0]}...`);
  };

  /** Formatear importe en euros */
  const formatearImporte = (importe: number) => {
    return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(importe);
  };

  // Años disponibles (únicos)
  const añosDisponibles = Array.from(new Set(mockNominas.filter((n) => n.empleado_id === usuario?.id).map((n) => n.periodo.split("-")[0]))).sort().reverse();

  return (
    <div className="animar-entrada mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mis nóminas</h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400">Consulta y descarga tus nóminas mensuales</p>
        </div>
        <select
          value={añoFiltro}
          onChange={(e) => setAñoFiltro(e.target.value)}
          className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          aria-label="Filtrar por año"
        >
          {añosDisponibles.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
      </div>

      <Tarjeta>
        <TarjetaContenido className="pt-6">
          {misNominas.length === 0 ? (
            <div className="py-8 text-center">
              <Receipt className="mx-auto h-10 w-10 text-gray-300 dark:text-gray-600" />
              <p className="mt-2 text-sm text-gray-500">No hay nóminas para el año {añoFiltro}</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {misNominas.map((nomina) => (
                <div key={nomina.id} className="flex items-center gap-4 py-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {getNombreMes(nomina.periodo)} {nomina.periodo.split("-")[0]}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        {formatearImporte(nomina.importe_neto)}
                      </span>
                      <Badge variante={nomina.estado === "pagada" ? "verde" : "amarillo"} tamaño="sm">
                        {nomina.estado === "pagada" ? "Pagada" : "Pendiente"}
                      </Badge>
                    </div>
                  </div>
                  <Boton variante="contorno" tamaño="sm" onClick={() => handleDescargar(nomina.periodo)}>
                    <Download className="mr-1.5 h-4 w-4" />
                    PDF
                  </Boton>
                </div>
              ))}
            </div>
          )}
        </TarjetaContenido>
      </Tarjeta>
    </div>
  );
}
