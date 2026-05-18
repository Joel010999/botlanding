import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import LandingProjectForm from "@/components/renderbyte/LandingProjectForm";

export default function NewLandingProjectPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* Top Banner Header */}
      <div className="bg-slate-950 text-white py-8 px-6 sm:px-8 border-b border-slate-800">
        <div className="max-w-4xl mx-auto flex items-center space-x-4">
          <Link
            href="/renderbyte/landing-generator"
            className="p-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800/80 text-slate-400 hover:text-white transition-all active:scale-95"
            title="Volver al Listado"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Crear Nuevo Proyecto
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Configura los parámetros del cliente para generar contenidos de alta conversión.
            </p>
          </div>
        </div>
      </div>

      {/* Form Container */}
      <main className="max-w-4xl mx-auto px-6 sm:px-8 mt-10">
        <LandingProjectForm />
      </main>
    </div>
  );
}
