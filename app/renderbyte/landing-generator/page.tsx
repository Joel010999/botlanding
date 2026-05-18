import React from "react";
import Link from "next/link";
import { Plus, Sparkles, Database, FileText } from "lucide-react";
import { getLandingProjects } from "@/lib/renderbyte/landingProjectsRepository";
import LandingProjectList from "@/components/renderbyte/LandingProjectList";

// Force dynamic rendering to always fetch fresh database records
export const dynamic = "force-dynamic";

export default async function LandingGeneratorPage() {
  let projects: any[] = [];
  let dbError = false;
  let dbErrorMessage = "";

  try {
    projects = await getLandingProjects();
  } catch (err: any) {
    console.error("Error al conectar con la base de datos PostgreSQL:", err);
    dbError = true;
    dbErrorMessage = err.message || "Error desconocido de conexión.";
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Banner Header */}
      <div className="bg-slate-950 text-white relative py-12 px-6 sm:px-8 border-b border-slate-800">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-400/30">
                RenderByte Internal Platform
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Landing Generator
            </h1>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl">
              Genera copys comerciales, estructuración SEO, posts de redes y compila archivos reales de código React listos para usar en tus desarrollos.
            </p>
          </div>

          <div className="flex-shrink-0">
            <Link
              href="/renderbyte/landing-generator/new"
              className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-full shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 transform active:scale-98"
            >
              <Plus className="w-5 h-5" />
              <span>Crear Nueva Landing</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Workspace Dashboard */}
      <main className="max-w-7xl mx-auto px-6 sm:px-8 py-10">
        {dbError ? (
          /* PostgreSQL Setup/Troubleshooting Panel */
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-md space-y-6 max-w-3xl mx-auto">
            <div className="flex items-center space-x-3.5 border-b border-slate-100 pb-4 text-rose-600">
              <Database className="w-9 h-9 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold">Error de conexión a PostgreSQL</h3>
                <p className="text-xs text-rose-500 font-medium">No pudimos conectar con la base de datos.</p>
              </div>
            </div>

            <div className="space-y-4 text-sm text-slate-600">
              <p>
                Para el MVP de <strong>Landing Generator</strong>, se requiere una base de datos PostgreSQL activa y configurada en tu entorno local.
              </p>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 font-mono text-xs overflow-x-auto text-slate-700">
                <span className="font-bold text-slate-500">Log de error:</span>
                <p className="mt-1.5 text-rose-700 whitespace-pre-wrap">{dbErrorMessage}</p>
              </div>

              <h4 className="font-bold text-slate-900 pt-2 flex items-center space-x-1.5">
                <span>🔧</span> <span>Cómo resolver esto en 3 pasos:</span>
              </h4>

              <ol className="space-y-3.5 list-decimal list-inside pl-1">
                <li>
                  <span className="font-bold text-slate-800">Configura tu string de conexión:</span>
                  <p className="pl-5 text-xs text-slate-500 mt-1">
                    Abre el archivo <code className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-semibold text-slate-800">.env</code> en la raíz del proyecto y configura la variable <code className="font-semibold text-slate-800">DATABASE_URL</code> con las credenciales de tu PostgreSQL.
                  </p>
                  <p className="pl-5 text-xs text-slate-500 mt-0.5">
                    Ejemplo: <code className="text-indigo-600 font-mono">DATABASE_URL="postgresql://postgres:root@localhost:5432/renderbyte_generator?schema=public"</code>
                  </p>
                </li>
                <li>
                  <span className="font-bold text-slate-800">Ejecuta las migraciones de base de datos:</span>
                  <p className="pl-5 text-xs text-slate-500 mt-1">
                    Para crear las tablas del modelo <code className="font-semibold">LandingProject</code>, corre este comando en tu terminal:
                  </p>
                  <div className="pl-5 mt-1.5">
                    <code className="px-3 py-2 bg-slate-900 text-indigo-400 rounded-lg block font-mono text-xs select-all">
                      npx prisma db push
                    </code>
                  </div>
                </li>
                <li>
                  <span className="font-bold text-slate-800">Reinicia tu servidor de desarrollo:</span>
                  <p className="pl-5 text-xs text-slate-500 mt-1">
                    Una vez sincronizada la base de datos, vuelve a cargar esta pestaña.
                  </p>
                </li>
              </ol>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <a
                href="/renderbyte/landing-generator"
                className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors text-center inline-block"
              >
                Volver a intentar
              </a>
            </div>
          </div>
        ) : (
          /* Normal Render of Project List */
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
                <FileText className="w-5 h-5 text-indigo-500" />
                <span>Proyectos Guardados</span>
              </h2>
              <span className="text-xs font-semibold text-slate-500 bg-slate-200/50 px-2.5 py-1 rounded-full">
                Total: {projects.length}
              </span>
            </div>

            <LandingProjectList initialProjects={projects} />
          </div>
        )}
      </main>
    </div>
  );
}
