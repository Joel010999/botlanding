"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Eye,
  Download,
  Copy,
  ChevronDown,
  ChevronUp,
  Sliders,
  CheckCircle,
  Clock,
  Sparkles,
  Phone,
  Globe,
  Database
} from "lucide-react";
import LandingGeneratedTabs from "./LandingGeneratedTabs";

interface Project {
  id: string;
  businessName: string;
  industry: string;
  zone?: string | null;
  whatsapp?: string | null;
  instagram?: string | null;
  currentWebsite?: string | null;
  targetAudience?: string | null;
  productsServices: string;
  mainProblem?: string | null;
  differentiators?: string | null;
  tone: string;
  colors?: string | null;
  visualStyle?: string | null;
  mainGoal: string;
  hasPhotos: boolean;
  hasTestimonials: boolean;
  hasPrices: boolean;
  extraComments?: string | null;
  status: string;
  generatedContent: any;
  generatedFileName?: string | null;
  generatedFileCode?: string | null;
  createdAt: any;
  updatedAt: any;
}

interface LandingProjectDetailViewProps {
  initialProject: Project;
}

export default function LandingProjectDetailView({ initialProject }: LandingProjectDetailViewProps) {
  const [project, setProject] = useState<Project>(initialProject);
  const [status, setStatus] = useState(initialProject.status);
  const [statusUpdating, setStatusUpdating] = useState(false);
  const [showConfig, setShowConfig] = useState(false); // Collapsible original client info

  const handleStatusChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    setStatusUpdating(true);

    try {
      const response = await fetch("/api/renderbyte/landing-generator/regenerate-section", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectId: project.id,
          status: newStatus,
        }),
      });

      if (!response.ok) {
        throw new Error("No se pudo actualizar el estado del proyecto");
      }

      const updated = await response.json();
      setProject((prev) => ({ ...prev, status: newStatus }));
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Error al actualizar el estado");
      setStatus(project.status); // Rollback
    } finally {
      setStatusUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* Detail Sticky Header Banner */}
      <div className="bg-slate-950 text-white sticky top-0 z-30 shadow-lg border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <Link
              href="/renderbyte/landing-generator"
              className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-all active:scale-95 flex-shrink-0"
              title="Volver al Listado"
            >
              <ArrowLeft className="w-4.5 h-4.5" />
            </Link>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight truncate max-w-[280px] sm:max-w-md">
                  {project.businessName}
                </h1>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded uppercase">
                  {project.industry}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Proyecto ID: <code className="font-mono text-indigo-400">{project.id}</code>
              </p>
            </div>
          </div>

          {/* Status Dropdown and Visual Previews */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Status Select */}
            <div className="relative inline-flex items-center bg-slate-900 rounded-xl border border-slate-800 px-3 py-1.5 text-xs text-slate-400">
              <span className="font-semibold mr-2">Estado:</span>
              <select
                value={status}
                onChange={handleStatusChange}
                disabled={statusUpdating}
                className="bg-transparent text-white font-bold outline-none border-none cursor-pointer pr-5 py-0.5 disabled:opacity-50"
              >
                <option value="Borrador" className="bg-slate-950 text-slate-200">Borrador</option>
                <option value="Generado" className="bg-slate-950 text-indigo-400">Generado</option>
                <option value="En revisión" className="bg-slate-950 text-amber-400">En revisión</option>
                <option value="Aprobado" className="bg-slate-950 text-emerald-400">Aprobado</option>
                <option value="En desarrollo" className="bg-slate-950 text-blue-400">En desarrollo</option>
                <option value="Entregado" className="bg-slate-950 text-purple-400">Entregado</option>
              </select>
              {statusUpdating && (
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 border-indigo-500/20 border-t-indigo-400 animate-spin" />
              )}
            </div>

            {/* Preview Action Button */}
            <Link
              href={`/renderbyte/landing-generator/${project.id}/preview`}
              className="inline-flex items-center justify-center space-x-1.5 px-4.5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-sm hover:shadow-indigo-500/20 transition-all active:scale-95"
            >
              <Eye className="w-4 h-4" />
              <span>Ver Preview</span>
            </Link>

            {/* TSX Download Button */}
            <a
              href={`/api/renderbyte/landing-generator/download?id=${project.id}&type=tsx`}
              className="inline-flex items-center justify-center space-x-1.5 px-4.5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 font-bold rounded-xl text-xs transition-all active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Descargar .tsx</span>
              <span className="sm:hidden">.TSX</span>
            </a>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 sm:px-8 py-8 space-y-6">
        
        {/* Collapsible Original Inputs Config Card */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-300">
          <button
            onClick={() => setShowConfig(!showConfig)}
            className="w-full px-6 py-4.5 bg-slate-50 flex items-center justify-between text-left focus:outline-none"
          >
            <div className="flex items-center space-x-2 text-slate-700">
              <Sliders className="w-4 h-4 text-indigo-500" />
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
                Ver Datos Originales Cargados
              </span>
            </div>
            {showConfig ? (
              <ChevronUp className="w-4 h-4 text-slate-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {showConfig && (
            <div className="p-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-slate-600 animate-slideDown">
              
              {/* Col 1 */}
              <div className="space-y-3.5">
                <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-1 uppercase tracking-wide text-[10px] text-slate-400">Datos Principales</h4>
                <div>
                  <span className="font-bold text-slate-500">Negocio:</span> {project.businessName}
                </div>
                <div>
                  <span className="font-bold text-slate-500">Rubro:</span> {project.industry}
                </div>
                <div>
                  <span className="font-bold text-slate-500">Zona:</span> {project.zone || "No especificada"}
                </div>
                <div className="flex items-center space-x-1">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-bold text-slate-500">WhatsApp:</span> {project.whatsapp || "-"}
                </div>
                <div className="flex items-center space-x-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5 text-slate-400"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span className="font-bold text-slate-500">Instagram:</span> {project.instagram || "-"}
                </div>
                <div className="flex items-center space-x-1">
                  <Globe className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-bold text-slate-500">Sitio actual:</span> {project.currentWebsite || "-"}
                </div>
              </div>

              {/* Col 2 */}
              <div className="space-y-3.5">
                <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-1 uppercase tracking-wide text-[10px] text-slate-400">Propuesta y Enfoque</h4>
                <div>
                  <span className="font-bold text-slate-500">Público Objetivo:</span> {project.targetAudience || "Público general"}
                </div>
                <div>
                  <span className="font-bold text-slate-500">Productos/Servicios:</span>
                  <p className="mt-1 bg-slate-50 p-2.5 rounded border border-slate-100 text-slate-600 text-xs leading-relaxed max-h-24 overflow-y-auto">
                    {project.productsServices}
                  </p>
                </div>
                <div>
                  <span className="font-bold text-slate-500">Problema que resuelve:</span> {project.mainProblem || "No especificado"}
                </div>
                <div>
                  <span className="font-bold text-slate-500">Diferenciales:</span> {project.differentiators || "No especificados"}
                </div>
              </div>

              {/* Col 3 */}
              <div className="space-y-3.5">
                <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-1 uppercase tracking-wide text-[10px] text-slate-400">Estilo y Extras</h4>
                <div>
                  <span className="font-bold text-slate-500">Tono de comunicación:</span> {project.tone}
                </div>
                <div>
                  <span className="font-bold text-slate-500">Objetivo Landing:</span> {project.mainGoal}
                </div>
                <div>
                  <span className="font-bold text-slate-500">Colores Preferidos:</span> {project.colors || "Cualquiera"}
                </div>
                <div>
                  <span className="font-bold text-slate-500">Estilo Visual:</span> {project.visualStyle || "Cualquiera"}
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${project.hasPhotos ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-slate-100 text-slate-400"}`}>
                    Fotos propias: {project.hasPhotos ? "Sí" : "No"}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${project.hasTestimonials ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-slate-100 text-slate-400"}`}>
                    Testimonios: {project.hasTestimonials ? "Sí" : "No"}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${project.hasPrices ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-slate-100 text-slate-400"}`}>
                    Precios: {project.hasPrices ? "Sí" : "No"}
                  </span>
                </div>
                {project.extraComments && (
                  <div className="pt-1.5">
                    <span className="font-bold text-slate-500">Comentarios:</span>
                    <p className="mt-1 text-slate-500 text-xs italic bg-slate-50 p-2 rounded max-h-20 overflow-y-auto">{project.extraComments}</p>
                  </div>
                )}
              </div>

            </div>
          )}
        </div>

        {/* AI Results organized in Tabs */}
        <LandingGeneratedTabs project={project} content={project.generatedContent} />

      </main>
    </div>
  );
}
