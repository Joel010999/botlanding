import React from "react";
import Link from "next/link";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { getLandingProjectById } from "@/lib/renderbyte/landingProjectsRepository";
import LandingProjectDetailView from "@/components/renderbyte/LandingProjectDetailView";

// Dynamic routing
export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  
  let project: any = null;
  let dbError = false;
  let dbErrorMessage = "";

  try {
    project = await getLandingProjectById(id);
  } catch (err: any) {
    console.error("Error al obtener detalle del proyecto de la base de datos:", err);
    dbError = true;
    dbErrorMessage = err.message || "Error al conectar con la base de datos.";
  }

  // Not Found or Db connection issue
  if (dbError || !project) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 max-w-md w-full shadow-md text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-900">
              {dbError ? "Error de Base de Datos" : "Proyecto no encontrado"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              {dbError
                ? `Ocurrió un problema de conexión: ${dbErrorMessage}`
                : `No pudimos encontrar ningún proyecto con el ID "${id}".`}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-100 flex justify-center">
            <Link
              href="/renderbyte/landing-generator"
              className="inline-flex items-center justify-center space-x-1.5 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs sm:text-sm shadow-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver al listado</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Cast JSON content for the component
  const projectData = {
    ...project,
    generatedContent: typeof project.generatedContent === "string" 
      ? JSON.parse(project.generatedContent) 
      : project.generatedContent,
  };

  return <LandingProjectDetailView initialProject={projectData} />;
}
