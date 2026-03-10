/**
 * @module app/documentos/page
 * @description Repositorio documental con navegación por carpetas y filtro por categoría.
 * Los documentos se muestran según los permisos del rol del usuario.
 */

"use client";

import React from "react";
import { FolderOpen, FileText, Download, ChevronRight, Search } from "lucide-react";
import { Tarjeta, TarjetaCabecera, TarjetaTitulo, TarjetaContenido } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Boton } from "@/components/ui/Button";
import { mockDocumentos, mockCarpetas } from "@/config/mock-data/documents";
import { useAuthStore } from "@/stores/authStore";
import { formatearFecha } from "@/lib/utils";
import { toast } from "sonner";

export default function PaginaDocumentos() {
  const { usuario } = useAuthStore();
  const [carpetaActual, setCarpetaActual] = React.useState<string | null>(null);
  const [busqueda, setBusqueda] = React.useState("");

  // Filtrar documentos según permisos del usuario y carpeta actual
  const documentosFiltrados = mockDocumentos.filter((doc) => {
    if (!usuario || !doc.permisos.includes(usuario.rol)) return false;
    if (carpetaActual && doc.carpeta_id !== carpetaActual) return false;
    if (!carpetaActual && doc.carpeta_id && !mockCarpetas.find((c) => c.id === doc.carpeta_id && c.padre_id === null)) return false;
    if (busqueda && !doc.nombre.toLowerCase().includes(busqueda.toLowerCase())) return false;
    return true;
  });

  // Subcarpetas de la carpeta actual
  const subcarpetas = mockCarpetas.filter((c) =>
    carpetaActual ? c.padre_id === carpetaActual : c.padre_id === null
  );

  // Breadcrumb
  const obtenerBreadcrumb = () => {
    const migas: { id: string | null; nombre: string }[] = [{ id: null, nombre: "Documentos" }];
    let actual = carpetaActual;
    const temp: typeof migas = [];
    while (actual) {
      const carpeta = mockCarpetas.find((c) => c.id === actual);
      if (carpeta) {
        temp.unshift({ id: carpeta.id, nombre: carpeta.nombre });
        actual = carpeta.padre_id;
      } else break;
    }
    return [...migas, ...temp];
  };

  /** Simular descarga de documento */
  const handleDescargar = (nombre: string) => {
    toast.success(`Descargando "${nombre}"...`);
  };

  return (
    <div className="animar-entrada space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gestión documental</h1>

      {/* Breadcrumb y búsqueda */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <nav className="flex items-center gap-1.5 text-sm" aria-label="Navegación de carpetas">
          {obtenerBreadcrumb().map((miga, i) => (
            <React.Fragment key={i}>
              {i > 0 && <ChevronRight className="h-3 w-3 text-gray-400" />}
              <button
                onClick={() => setCarpetaActual(miga.id)}
                className={`${i === obtenerBreadcrumb().length - 1 ? "font-medium text-gray-900 dark:text-white" : "text-blue-600 hover:text-blue-700 dark:text-blue-400"}`}
              >
                {miga.nombre}
              </button>
            </React.Fragment>
          ))}
        </nav>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar documentos..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="h-9 w-full rounded-lg border border-gray-300 bg-white pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          />
        </div>
      </div>

      {/* Carpetas */}
      {subcarpetas.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {subcarpetas.map((carpeta) => (
            <Tarjeta key={carpeta.id} conHover className="p-4" onClick={() => setCarpetaActual(carpeta.id)}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                  <FolderOpen className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white truncate">{carpeta.nombre}</span>
              </div>
            </Tarjeta>
          ))}
        </div>
      )}

      {/* Lista de documentos */}
      <Tarjeta>
        <TarjetaCabecera>
          <TarjetaTitulo>Documentos {carpetaActual ? `(${documentosFiltrados.length})` : ""}</TarjetaTitulo>
        </TarjetaCabecera>
        <TarjetaContenido>
          {documentosFiltrados.length === 0 ? (
            <div className="py-8 text-center">
              <FileText className="mx-auto h-10 w-10 text-gray-300 dark:text-gray-600" />
              <p className="mt-2 text-sm text-gray-500">No hay documentos en esta ubicación</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {documentosFiltrados.map((doc) => (
                <div key={doc.id} className="flex items-center gap-4 py-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{doc.nombre}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variante="defecto" tamaño="sm">{doc.categoria}</Badge>
                      <span className="text-xs text-gray-400">v{doc.version}</span>
                      <span className="text-xs text-gray-400">{formatearFecha(doc.created_at, { month: "short", year: "numeric" })}</span>
                    </div>
                  </div>
                  <Boton variante="fantasma" tamaño="sm" onClick={() => handleDescargar(doc.nombre)}>
                    <Download className="h-4 w-4" />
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
