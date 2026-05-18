"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Search,
  Calendar,
  Layers,
  ArrowRight,
  Trash2,
  AlertTriangle,
  FolderOpen,
  Plus
} from "lucide-react";

interface Project {
  id: string;
  businessName: string;
  industry: string;
  mainGoal: string;
  status: string;
  createdAt: any;
  updatedAt: any;
}

interface LandingProjectListProps {
  initialProjects: Project[];
}

export default function LandingProjectList({ initialProjects }: LandingProjectListProps) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [industryFilter, setIndustryFilter] = useState("Todos");
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Status styling map
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Borrador":
        return "bg-slate-100 text-slate-700 border-slate-200";
      case "Generado":
        return "bg-indigo-50 text-indigo-700 border-indigo-200/60";
      case "En revisión":
        return "bg-amber-50 text-amber-700 border-amber-200/60";
      case "Aprobado":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/60";
      case "En desarrollo":
        return "bg-blue-50 text-blue-700 border-blue-200/60";
      case "Entregado":
        return "bg-purple-50 text-purple-700 border-purple-200/60";
      default:
        return "bg-slate-50 text-slate-600 border-slate-200";
    }
  };

  // Get unique industries for filter
  const industries = Array.from(new Set(initialProjects.map((p) => p.industry)));

  // Filter project list
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.businessName.toLowerCase().includes(search.toLowerCase()) ||
      project.industry.toLowerCase().includes(search.toLowerCase()) ||
      project.mainGoal.toLowerCase().includes(search.toLowerCase());
      
    const matchesStatus = statusFilter === "Todos" || project.status === statusFilter;
    const matchesIndustry = industryFilter === "Todos" || project.industry === industryFilter;
    
    return matchesSearch && matchesStatus && matchesIndustry;
  });

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/renderbyte/landing-generator/regenerate-section`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ projectId: id, action: "delete" }),
      });

      // Wait, we can implement project deletion in a specific API route or direct standard fetch.
      // Let's create an api route or make it work locally.
      // To keep it clean, let's fetch to a standard route or make a POST to regenerate-section with a delete flag.
      // Wait, let's implement the delete action on the actual page.tsx or an API route `/api/renderbyte/landing-generator/[id]/delete` or in the page's Server Actions.
      // For now, let's call the DELETE request to `/api/renderbyte/landing-generator/generate` or a helper.
      // Let's implement the delete in the backend. Let's make a DELETE request to `/api/renderbyte/landing-generator/generate?id=${id}` in our API route.
      const res = await fetch(`/api/renderbyte/landing-generator/generate?id=${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.id !== id));
        setDeleteConfirmId(null);
      } else {
        alert("No se pudo eliminar el proyecto.");
      }
    } catch (err) {
      console.error(err);
      alert("Error al intentar eliminar.");
    }
  };

  const formatDate = (dateInput: any) => {
    if (!dateInput) return "-";
    const date = new Date(dateInput);
    return date.toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="space-y-6">
      {/* Search & Filters bar */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por negocio, rubro u objetivo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 outline-none text-sm transition-all focus:border-indigo-500 bg-slate-50/50 focus:bg-white"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none text-xs sm:text-sm bg-white font-medium text-slate-600 focus:border-indigo-500"
            >
              <option value="Todos">Todos los Estados</option>
              <option value="Borrador">Borrador</option>
              <option value="Generado">Generado</option>
              <option value="En revisión">En revisión</option>
              <option value="Aprobado">Aprobado</option>
              <option value="En desarrollo">En desarrollo</option>
              <option value="Entregado">Entregado</option>
            </select>
          </div>

          <div>
            <select
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none text-xs sm:text-sm bg-white font-medium text-slate-600 focus:border-indigo-500"
            >
              <option value="Todos">Todos los Rubros</option>
              {industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Projects List Grid */}
      {filteredProjects.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-100 p-16 text-center shadow-sm">
          <FolderOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-800">No se encontraron proyectos</h3>
          <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto">
            {initialProjects.length === 0
              ? "Aún no has creado ningún proyecto de landing page. ¡Comienza generando el primero!"
              : "Prueba modificando tus términos de búsqueda o filtros aplicados."}
          </p>
          <div className="mt-6">
            <Link
              href="/renderbyte/landing-generator/new"
              className="inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-full text-white bg-indigo-600 hover:bg-indigo-700 font-semibold shadow-md transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Crear Nuevo Proyecto</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-slate-100 p-5 sm:p-6 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
            >
              {/* Left Column: Business Info */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2.5 flex-wrap gap-y-1.5">
                    <h4 className="text-lg font-bold text-slate-900 leading-none">
                      {project.businessName}
                    </h4>
                    <span className="text-[11px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100 uppercase tracking-wide">
                      {project.industry}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">
                    <span className="text-slate-400 font-normal">Objetivo:</span> {project.mainGoal}
                  </p>
                  
                  {/* Timestamps */}
                  <div className="flex items-center space-x-4 text-[11px] text-slate-400 pt-1.5 flex-wrap gap-y-1">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Creado: {formatDate(project.createdAt)}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Actualizado: {formatDate(project.updatedAt)}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Actions & Status */}
              <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 pt-4 sm:pt-0 border-t border-slate-100 sm:border-t-0">
                {/* Status Tag */}
                <div className="flex items-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusBadge(project.status)}`}>
                    {project.status}
                  </span>
                </div>

                {/* Buttons */}
                <div className="flex items-center space-x-2">
                  {/* Delete button (Requires double click / state confirmation) */}
                  {deleteConfirmId === project.id ? (
                    <div className="flex items-center space-x-1.5 animate-scaleUp">
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold flex items-center space-x-1 shadow-sm transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Confirmar</span>
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(null)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold transition-colors"
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeleteConfirmId(project.id)}
                      className="p-2.5 rounded-xl border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-100 hover:bg-rose-50 transition-all active:scale-95"
                      title="Eliminar Proyecto"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}

                  {/* Go Detail button */}
                  <Link
                    href={`/renderbyte/landing-generator/${project.id}`}
                    className="inline-flex items-center justify-center space-x-1.5 px-4.5 py-2.5 rounded-xl text-indigo-700 bg-indigo-50 hover:bg-indigo-600 hover:text-white font-bold text-xs sm:text-sm transition-all duration-200 group/btn"
                  >
                    <span>Ver Proyecto</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
