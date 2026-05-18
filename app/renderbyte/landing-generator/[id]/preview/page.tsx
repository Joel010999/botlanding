import React from "react";
import Link from "next/link";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { getLandingProjectById } from "@/lib/renderbyte/landingProjectsRepository";
import LandingPreview from "@/components/renderbyte/LandingPreview";

// Dynamic routing
export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectPreviewPage({ params }: PageProps) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  
  let project: any = null;
  let dbError = false;

  try {
    project = await getLandingProjectById(id);
  } catch (err) {
    console.error(err);
    dbError = true;
  }

  if (dbError || !project) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 max-w-md w-full shadow-md text-center space-y-6">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
          <h3 className="text-xl font-bold">Preview No Disponible</h3>
          <p className="text-sm text-slate-500">
            No se pudo cargar el proyecto con ID &ldquo;{id}&rdquo;.
          </p>
          <div className="pt-2 border-t border-slate-100 flex justify-center">
            <Link
              href="/renderbyte/landing-generator"
              className="px-5 py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs sm:text-sm"
            >
              Volver al listado
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const generatedContent = typeof project.generatedContent === "string"
    ? JSON.parse(project.generatedContent)
    : project.generatedContent;

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Mini Workspace Return Header */}
      <div className="bg-slate-950 text-white py-4 px-6 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Link
            href={`/renderbyte/landing-generator/${project.id}`}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-slate-400 hover:text-white transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al Detalle</span>
          </Link>
          <span className="text-slate-600">|</span>
          <span className="text-xs font-bold text-slate-300">
            Preview de Landing: {project.businessName}
          </span>
        </div>
        <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
          VISTA PREVIA ACTIVA
        </span>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <LandingPreview content={generatedContent} project={project} />
      </main>
    </div>
  );
}
