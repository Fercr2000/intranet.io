/**
 * @module app/perfil/page
 * @description Página de perfil del usuario autenticado.
 * Muestra datos personales, departamento, estado y permite editar campos básicos.
 */

"use client";

import React from "react";
import { toast } from "sonner";
import { User, Mail, Phone, Building2, Briefcase, Save, Edit3 } from "lucide-react";
import { Tarjeta, TarjetaCabecera, TarjetaTitulo, TarjetaContenido } from "@/components/ui/Card";
import { Boton } from "@/components/ui/Button";
import { CampoTexto } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { useAuthStore } from "@/stores/authStore";
import { mockDepartamentos } from "@/config/mock-data/departments";
import { ETIQUETAS_ROL, ETIQUETAS_ESTADO_USUARIO } from "@/lib/constants";

/**
 * Página Mi Perfil — vista y edición de datos del usuario autenticado.
 */
export default function PaginaPerfil() {
  const { usuario, actualizarUsuario } = useAuthStore();
  const [editando, setEditando] = React.useState(false);

  // Estado del formulario de edición
  const [formData, setFormData] = React.useState({
    nombre: usuario?.nombre || "",
    apellidos: usuario?.apellidos || "",
    telefono: usuario?.telefono || "",
  });

  // Datos del departamento
  const departamento = mockDepartamentos.find((d) => d.id === usuario?.departamento_id);

  /** Guardar cambios del perfil */
  const handleGuardar = () => {
    actualizarUsuario(formData);
    setEditando(false);
    toast.success("Perfil actualizado correctamente");
  };

  /** Cancelar edición y restaurar datos originales */
  const handleCancelar = () => {
    setFormData({
      nombre: usuario?.nombre || "",
      apellidos: usuario?.apellidos || "",
      telefono: usuario?.telefono || "",
    });
    setEditando(false);
  };

  if (!usuario) return null;

  /** Determinar variante de color para el badge de estado */
  const varianteEstado = usuario.estado === "activo" ? "verde" : usuario.estado === "vacaciones" ? "amarillo" : "naranja";

  return (
    <div className="animar-entrada mx-auto max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mi Perfil</h1>

      {/* Tarjeta principal del perfil */}
      <Tarjeta>
        <TarjetaCabecera>
          <div className="flex items-center justify-between">
            <TarjetaTitulo>Información personal</TarjetaTitulo>
            {!editando && (
              <Boton variante="fantasma" tamaño="sm" onClick={() => setEditando(true)}>
                <Edit3 className="mr-2 h-4 w-4" />
                Editar
              </Boton>
            )}
          </div>
        </TarjetaCabecera>
        <TarjetaContenido>
          {/* Cabecera del perfil con avatar */}
          <div className="mb-6 flex items-center gap-4 pb-6 border-b border-gray-200 dark:border-gray-800">
            <Avatar
              src={usuario.foto_url}
              nombre={usuario.nombre}
              apellidos={usuario.apellidos}
              tamaño="xl"
            />
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {usuario.nombre} {usuario.apellidos}
              </h2>
              <p className="text-gray-500 dark:text-gray-400">{usuario.puesto}</p>
              <div className="mt-2 flex gap-2">
                <Badge variante="azul">{ETIQUETAS_ROL[usuario.rol]}</Badge>
                <Badge variante={varianteEstado}>{ETIQUETAS_ESTADO_USUARIO[usuario.estado]}</Badge>
              </div>
            </div>
          </div>

          {/* Campos del perfil */}
          {editando ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CampoTexto
                  etiqueta="Nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                />
                <CampoTexto
                  etiqueta="Apellidos"
                  value={formData.apellidos}
                  onChange={(e) => setFormData({ ...formData, apellidos: e.target.value })}
                />
              </div>
              <CampoTexto
                etiqueta="Teléfono"
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
              />
              <div className="flex gap-3 pt-2">
                <Boton variante="primario" onClick={handleGuardar}>
                  <Save className="mr-2 h-4 w-4" />
                  Guardar cambios
                </Boton>
                <Boton variante="fantasma" onClick={handleCancelar}>
                  Cancelar
                </Boton>
              </div>
            </div>
          ) : (
            <div className="grid gap-4">
              {[
                { icono: <User className="h-4 w-4" />, etiqueta: "Nombre completo", valor: `${usuario.nombre} ${usuario.apellidos}` },
                { icono: <Mail className="h-4 w-4" />, etiqueta: "Correo electrónico", valor: usuario.email },
                { icono: <Phone className="h-4 w-4" />, etiqueta: "Teléfono", valor: usuario.telefono || "No especificado" },
                { icono: <Building2 className="h-4 w-4" />, etiqueta: "Departamento", valor: departamento?.nombre || "—" },
                { icono: <Briefcase className="h-4 w-4" />, etiqueta: "Puesto", valor: usuario.puesto },
              ].map((campo) => (
                <div key={campo.etiqueta} className="flex items-center gap-3 py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                    {campo.icono}
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{campo.etiqueta}</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{campo.valor}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TarjetaContenido>
      </Tarjeta>
    </div>
  );
}
