"use client";

import React, { useState } from "react";
import {
  FileText,
  Search,
  MessageSquare,
  Globe,
  Palette,
  Code,
  Share2,
  List,
  Sparkles,
  ShieldAlert,
  HelpCircle,
  Clock,
  Heart,
  ChevronDown,
  ArrowRight,
  TrendingUp,
  Tag
} from "lucide-react";
import CopyButton from "./CopyButton";

interface LandingGeneratedTabsProps {
  project: {
    id: string;
    businessName: string;
    whatsapp?: string | null;
    instagram?: string | null;
    generatedFileName?: string | null;
    generatedFileCode?: string | null;
  };
  content: any; // Checked and validated JSON content
}

export default function LandingGeneratedTabs({ project, content }: LandingGeneratedTabsProps) {
  const [activeTab, setActiveTab] = useState("resumen");
  const [activeLandingSec, setActiveLandingSec] = useState("hero");

  if (!content) {
    return (
      <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center shadow-sm">
        <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h4 className="text-lg font-bold text-slate-800">Contenido no disponible</h4>
        <p className="text-slate-500 text-sm mt-1">
          Aún no se ha generado contenido para este proyecto o el formato guardado es inválido.
        </p>
      </div>
    );
  }

  const tabs = [
    { id: "resumen", label: "Resumen Estratégico", icon: Sparkles },
    { id: "landing", label: "Estructura Landing", icon: List },
    { id: "seo", label: "Metadata SEO", icon: Globe },
    { id: "whatsapp", label: "Mensajes WhatsApp", icon: MessageSquare },
    { id: "redes", label: "Estrategia Redes", icon: Share2 },
    { id: "guiaVisual", label: "Guía Visual", icon: Palette },
    { id: "archivo", label: "Archivo Generado (.tsx)", icon: Code },
    { id: "json", label: "JSON Raw", icon: FileText }
  ];

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="bg-white p-2 rounded-2xl border border-slate-100 shadow-sm flex flex-wrap gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 focus:outline-none ${
                isActive
                  ? "bg-slate-900 text-white shadow-md scale-[1.02]"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden min-h-[400px]">
        
        {/* TAB 1: RESUMEN ESTRATEGICO */}
        {activeTab === "resumen" && (
          <div className="p-8 space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-950">Estrategia Comercial de Conversión</h3>
                <p className="text-xs text-slate-500 mt-1">Enfoque conceptual y pilares psicológicos de venta para {project.businessName}.</p>
              </div>
              <CopyButton text={JSON.stringify(content.estrategia, null, 2)} label="Estrategia" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                <div className="p-5 bg-indigo-50/50 rounded-2xl border border-indigo-100/50">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900 mb-2 flex items-center space-x-1.5">
                    <TrendingUp className="w-4 h-4" />
                    <span>Enfoque Principal</span>
                  </h4>
                  <p className="text-slate-800 text-sm leading-relaxed">{content.estrategia.enfoquePrincipal}</p>
                </div>

                <div className="p-5 bg-rose-50/40 rounded-2xl border border-rose-100/50">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-900 mb-2 flex items-center space-x-1.5">
                    <ShieldAlert className="w-4 h-4" />
                    <span>Dolor Principal del Cliente</span>
                  </h4>
                  <p className="text-slate-800 text-sm leading-relaxed">{content.estrategia.dolorPrincipal}</p>
                </div>

                <div className="p-5 bg-emerald-50/40 rounded-2xl border border-emerald-100/50">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-2 flex items-center space-x-1.5">
                    <Heart className="w-4 h-4" />
                    <span>Promesa Comercial de la Landing</span>
                  </h4>
                  <p className="text-slate-800 text-sm font-semibold leading-relaxed">&ldquo;{content.estrategia.promesaComercial}&rdquo;</p>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-4">
                    Objeciones Comunes & Respuestas de Conversión
                  </h4>
                  <div className="space-y-4">
                    {content.estrategia.objeciones.map((obj: string, i: number) => (
                      <div key={i} className="text-xs sm:text-sm">
                        <p className="font-bold text-rose-700 flex items-center space-x-1">
                          <span>✗</span> <span>Objeción: {obj}</span>
                        </p>
                        {content.estrategia.argumentos[i] && (
                          <p className="text-slate-600 pl-3.5 mt-1">
                            <span className="font-semibold text-emerald-700">✓ Contra-argumento:</span> {content.estrategia.argumentos[i]}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                    Nivel de Formalidad y Estilo Visual
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-semibold">
                    Tono Recomendado: <span className="text-indigo-600 font-bold">{content.estrategia.nivelFormalidad}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    <span className="font-semibold">Recomendación de Diseño:</span> {content.estrategia.recomendacionVisual}
                  </p>
                </div>

                <div className="bg-red-50/20 p-5 rounded-2xl border border-red-100/60">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-red-900 mb-3">
                    Riesgos a Evitar en el Desarrollo Web
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 list-disc list-inside">
                    {content.estrategia.riesgosAEvitar.map((riesgo: string, i: number) => (
                      <li key={i}>{riesgo}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ESTRUCTURA LANDING */}
        {activeTab === "landing" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 animate-fadeIn">
            {/* Landing Sections Sidebar */}
            <div className="lg:col-span-3 p-6 space-y-1.5 bg-slate-50/50">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 px-2">Secciones de Landing</h4>
              {Object.keys(content.landing).map((key) => {
                const isActive = activeLandingSec === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveLandingSec(key)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold capitalize transition-all focus:outline-none flex items-center justify-between ${
                      isActive
                        ? "bg-indigo-50 text-indigo-700 font-bold"
                        : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                    }`}
                  >
                    <span>{key}</span>
                    <ArrowRight className={`w-3.5 h-3.5 opacity-0 transition-all ${isActive ? "opacity-100 translate-x-0.5" : ""}`} />
                  </button>
                );
              })}
            </div>

            {/* Landing Section Content Panel */}
            <div className="lg:col-span-9 p-8 space-y-6 min-h-[400px]">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold uppercase tracking-tight text-slate-950 flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                  <span>Sección: {activeLandingSec}</span>
                </h3>
                <CopyButton text={JSON.stringify(content.landing[activeLandingSec], null, 2)} label={activeLandingSec} />
              </div>

              {/* RENDER HERO */}
              {activeLandingSec === "hero" && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Título de Impacto (H1)</h4>
                    <p className="text-xl sm:text-2xl font-extrabold text-slate-900">{content.landing.hero.titulo}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Subtítulo Descriptivo</h4>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{content.landing.hero.subtitulo}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Llamada a la Acción Principal</h4>
                      <p className="text-indigo-600 font-bold text-sm">{content.landing.hero.botonPrincipal}</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Botón Secundario</h4>
                      <p className="text-slate-600 font-semibold text-sm">{content.landing.hero.botonSecundario}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Imagen / Ilustración Recomendada</h4>
                    <p className="text-slate-600 text-xs sm:text-sm bg-slate-50 p-4 rounded-xl border border-dashed border-slate-200">
                      {content.landing.hero.imagenSugerida}
                    </p>
                  </div>
                </div>
              )}

              {/* RENDER PROBLEMA */}
              {activeLandingSec === "problema" && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Título de la Sección</h4>
                    <p className="text-xl font-bold text-slate-900">{content.landing.problema.titulo}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Texto Introductorio</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{content.landing.problema.texto}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Puntos de Dolor Generados</h4>
                    <div className="space-y-2.5">
                      {content.landing.problema.dolores.map((dol: string, i: number) => (
                        <div key={i} className="flex items-start space-x-2 text-xs sm:text-sm">
                          <span className="text-red-500 font-bold mt-0.5">•</span>
                          <span className="text-slate-700 font-medium">{dol}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* RENDER SERVICIOS */}
              {activeLandingSec === "servicios" && (
                <div className="space-y-6">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Productos / Servicios Estructurados</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {content.landing.servicios.map((srv: any, i: number) => (
                      <div key={i} className="bg-slate-50 p-5 rounded-2xl border border-slate-150 space-y-2">
                        <h4 className="font-bold text-slate-900 text-base">{srv.nombre}</h4>
                        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{srv.descripcion}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* RENDER BENEFICIOS */}
              {activeLandingSec === "beneficios" && (
                <div className="space-y-6">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Beneficios del Producto / Servicio</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {content.landing.beneficios.map((ben: any, i: number) => (
                      <div key={i} className="bg-slate-50 p-5 rounded-2xl border border-slate-150 space-y-2">
                        <h4 className="font-bold text-emerald-800 text-base flex items-center space-x-1.5">
                          <span>✓</span> <span>{ben.titulo}</span>
                        </h4>
                        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{ben.descripcion}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* RENDER DIFERENCIALES */}
              {activeLandingSec === "diferenciales" && (
                <div className="space-y-6">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Diferenciales Competitivos Clave</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {content.landing.diferenciales.map((dif: any, i: number) => (
                      <div key={i} className="bg-indigo-50/30 p-5 rounded-2xl border border-indigo-100/50 space-y-2">
                        <h4 className="font-bold text-indigo-900 text-base">{dif.titulo}</h4>
                        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{dif.descripcion}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* RENDER PROCESO */}
              {activeLandingSec === "proceso" && (
                <div className="space-y-6">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Embudo de Trabajo / Timeline</h4>
                  <div className="space-y-4">
                    {content.landing.proceso.map((proc: any, i: number) => (
                      <div key={i} className="flex items-start space-x-4">
                        <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                          {proc.paso}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm sm:text-base">{proc.titulo}</h4>
                          <p className="text-slate-600 text-xs sm:text-sm mt-1">{proc.descripcion}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* RENDER CONFIANZA */}
              {activeLandingSec === "confianza" && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Título de Confianza</h4>
                    <p className="text-lg font-bold text-slate-900">{content.landing.confianza.titulo}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Subtítulo / Texto descriptivo</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{content.landing.confianza.texto}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Testimonios Sugeridos</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {content.landing.confianza.testimoniosSugeridos.map((test: any, i: number) => (
                        <div key={i} className="bg-slate-50 p-5 rounded-2xl border border-slate-150 flex flex-col justify-between">
                          <p className="text-slate-600 italic text-xs sm:text-sm leading-relaxed mb-4">
                            &ldquo;{test.testimonio}&rdquo;
                          </p>
                          <div className="border-t border-slate-200/60 pt-3 text-xs">
                            <p className="font-bold text-slate-900">{test.autor}</p>
                            <p className="text-slate-500 font-medium">{test.cargo}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* RENDER FAQ */}
              {activeLandingSec === "faq" && (
                <div className="space-y-6">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Preguntas Frecuentes Sugeridas (FAQ)</h4>
                  <div className="space-y-4">
                    {content.landing.faq.map((faqItem: any, i: number) => (
                      <div key={i} className="bg-slate-50 p-5 rounded-2xl border border-slate-150 space-y-2">
                        <h4 className="font-bold text-slate-900 text-sm sm:text-base flex items-center space-x-1.5">
                          <HelpCircle className="w-4 h-4 text-indigo-500" />
                          <span>{faqItem.pregunta}</span>
                        </h4>
                        <p className="text-slate-600 text-xs sm:text-sm pl-5.5 leading-relaxed">{faqItem.respuesta}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* RENDER CTA FINAL */}
              {activeLandingSec === "ctaFinal" && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Título de Cierre (H2)</h4>
                    <p className="text-lg sm:text-xl font-extrabold text-slate-900">{content.landing.ctaFinal.titulo}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Texto Convincente</h4>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{content.landing.ctaFinal.texto}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 inline-block">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Botón de Cierre</h4>
                    <p className="text-emerald-600 font-bold text-sm">{content.landing.ctaFinal.boton}</p>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* TAB 3: METADATA SEO */}
        {activeTab === "seo" && (
          <div className="p-8 space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-950">Metadata SEO Sugerida</h3>
                <p className="text-xs text-slate-500 mt-1">Estructura básica para indexar correctamente en motores de búsqueda.</p>
              </div>
              <CopyButton text={JSON.stringify(content.seo, null, 2)} label="SEO" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Meta Title Tag (Títulos)</h4>
                  <p className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-slate-800 text-sm font-semibold">
                    {content.seo.title}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Meta Description (150-160 caracteres)</h4>
                  <p className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-slate-600 text-sm leading-relaxed">
                    {content.seo.description}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Slug de URL Sugerido</h4>
                  <p className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100/50 text-indigo-800 text-sm font-bold flex items-center space-x-1">
                    <span className="text-slate-400 font-normal">/landing/</span><span>{content.seo.slug}</span>
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Palabras Clave (Keywords)</h4>
                  <div className="flex flex-wrap gap-2">
                    {content.seo.keywords.map((kw: string, i: number) => (
                      <span key={i} className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 text-xs font-semibold">
                        <Tag className="w-3 h-3 text-slate-400" />
                        <span>{kw}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: MENSAJES WHATSAPP */}
        {activeTab === "whatsapp" && (
          <div className="p-8 space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-950">Estructura de Mensajería WhatsApp</h3>
                <p className="text-xs text-slate-500 mt-1">Scripts listos para usar en automatizaciones o plantillas de contacto rápido.</p>
              </div>
              <CopyButton text={JSON.stringify(content.whatsapp, null, 2)} label="WhatsApp" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-50 p-5.5 rounded-2xl border border-slate-150 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">1. Mensaje Inicial (Ingreso)</h4>
                  <p className="text-slate-700 text-sm italic bg-white p-4 rounded-xl border border-slate-100 leading-relaxed">
                    &ldquo;{content.whatsapp.mensajeInicial}&rdquo;
                  </p>
                </div>
                <div className="mt-6">
                  <CopyButton text={content.whatsapp.mensajeInicial} label="Inicial" className="w-full" />
                </div>
              </div>

              <div className="bg-slate-50 p-5.5 rounded-2xl border border-slate-150 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">2. Mensaje de Seguimiento</h4>
                  <p className="text-slate-700 text-sm italic bg-white p-4 rounded-xl border border-slate-100 leading-relaxed">
                    &ldquo;{content.whatsapp.mensajeSeguimiento}&rdquo;
                  </p>
                </div>
                <div className="mt-6">
                  <CopyButton text={content.whatsapp.mensajeSeguimiento} label="Seguimiento" className="w-full" />
                </div>
              </div>

              <div className="bg-slate-50 p-5.5 rounded-2xl border border-slate-150 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">3. Mensaje de Cierre / Conversión</h4>
                  <p className="text-slate-700 text-sm italic bg-white p-4 rounded-xl border border-slate-100 leading-relaxed">
                    &ldquo;{content.whatsapp.mensajeCierre}&rdquo;
                  </p>
                </div>
                <div className="mt-6">
                  <CopyButton text={content.whatsapp.mensajeCierre} label="Cierre" className="w-full" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: ESTRATEGIA REDES */}
        {activeTab === "redes" && (
          <div className="p-8 space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-950">Ideas y Copys para Redes Sociales</h3>
                <p className="text-xs text-slate-500 mt-1">Estrategias de tracción para dirigir tráfico calificado a tu nueva landing page.</p>
              </div>
              <CopyButton text={JSON.stringify(content.redes, null, 2)} label="Redes" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Instagram Bio */}
              <div className="lg:col-span-1 bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Bio de Instagram Optimizada</h4>
                <div className="bg-white p-5 rounded-xl border border-slate-100 text-sm text-slate-800 leading-relaxed font-sans whitespace-pre-line">
                  {content.redes.bioInstagram}
                </div>
                <CopyButton text={content.redes.bioInstagram} label="Bio" className="w-full" />
              </div>

              {/* Grid of Post Ideas */}
              <div className="lg:col-span-2 space-y-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">Estructura de Posts (Feed)</h4>
                
                {content.redes.posts.map((post: any, i: number) => (
                  <div key={i} className="bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base">Idea {i + 1}: {post.titulo}</h4>
                      <CopyButton text={post.copy} label="Copy Post" />
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-indigo-800 uppercase tracking-wider">Copy Sugerido:</p>
                      <p className="text-slate-600 text-xs sm:text-sm bg-white p-4 rounded-xl border border-slate-100 leading-relaxed whitespace-pre-line">
                        {post.copy}
                      </p>
                    </div>

                    <div className="text-xs text-slate-500 bg-indigo-50/20 p-3 rounded-lg border border-indigo-100/40">
                      <span className="font-bold text-indigo-900">Idea Visual:</span> {post.ideaVisual}
                    </div>
                  </div>
                ))}

                {/* Stories */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ideas para Stories / Reels Cortos</h4>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 list-disc list-inside">
                    {content.redes.historias.map((hist: string, i: number) => (
                      <li key={i}>{hist}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: GUIA VISUAL */}
        {activeTab === "guiaVisual" && (
          <div className="p-8 space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-950">Guía de Estilo Visual y Branding</h3>
                <p className="text-xs text-slate-500 mt-1">Recomendaciones de diseño para el equipo de desarrollo de RenderByte.</p>
              </div>
              <CopyButton text={JSON.stringify(content.guiaVisual, null, 2)} label="Guía" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Color Palette */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Paleta de Colores Sugerida</h4>
                
                <div className="space-y-3.5">
                  {content.guiaVisual.colores.map((color: string, i: number) => (
                    <div key={i} className="flex items-center space-x-3 bg-white p-3 rounded-xl border border-slate-100">
                      <div
                        className="w-10 h-10 rounded-lg border border-slate-200/50 flex-shrink-0"
                        style={{ backgroundColor: color }}
                      />
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase">
                          {i === 0 ? "Color Primario" : i === 1 ? "Color Secundario" : i === 2 ? "Color de Acento" : `Color Auxiliar ${i}`}
                        </p>
                        <p className="text-sm font-mono font-bold text-slate-800 uppercase">{color}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Style Guide details */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Estilo de Interfaz</h4>
                  <p className="text-slate-800 text-sm sm:text-base font-semibold leading-relaxed">
                    {content.guiaVisual.estilo}
                  </p>
                </div>

                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tipografía Recomendada</h4>
                  <p className="text-slate-800 text-sm sm:text-base leading-relaxed bg-white p-4 rounded-xl border border-slate-100">
                    {content.guiaVisual.tipografiaSugerida}
                  </p>
                </div>

                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Conceptos de Fotografía / Imágenes</h4>
                  <div className="space-y-3">
                    {content.guiaVisual.imagenesSugeridas.map((img: string, i: number) => (
                      <div key={i} className="flex items-start space-x-2 text-xs sm:text-sm">
                        <span className="w-5 h-5 rounded bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">{i + 1}</span>
                        <span className="text-slate-600 leading-normal">{img}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: ARCHIVO GENERADO */}
        {activeTab === "archivo" && (
          <div className="p-8 space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-950">Componente Next.js (.tsx)</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Nombre del archivo: <span className="font-mono text-indigo-600 font-bold">{project.generatedFileName || "landing-page.tsx"}</span>
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <a
                  href={`/api/renderbyte/landing-generator/download?id=${project.id}&type=tsx`}
                  download={project.generatedFileName || "landing.tsx"}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 shadow-sm transition-all"
                >
                  <span>Descargar .tsx</span>
                </a>
                <CopyButton text={project.generatedFileCode || ""} label="Archivo .tsx" />
              </div>
            </div>

            {/* Code Block Container */}
            <div className="relative rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
                <span className="text-[11px] font-bold font-mono text-slate-400 uppercase">TypeScript / Tailwind JSX</span>
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <pre className="p-6 text-xs font-mono text-slate-300 overflow-x-auto max-h-[600px] leading-relaxed">
                <code>{project.generatedFileCode || "// Código no disponible."}</code>
              </pre>
            </div>
          </div>
        )}

        {/* TAB 8: JSON RAW */}
        {activeTab === "json" && (
          <div className="p-8 space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-950">JSON Raw Data</h3>
                <p className="text-xs text-slate-500 mt-1">Estructura completa de datos para integraciones de base de datos o custom API.</p>
              </div>
              <div className="flex items-center space-x-2">
                <a
                  href={`/api/renderbyte/landing-generator/download?id=${project.id}&type=json`}
                  download="contenido.json"
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 shadow-sm transition-all"
                >
                  <span>Descargar JSON</span>
                </a>
                <CopyButton text={JSON.stringify(content, null, 2)} label="JSON" />
              </div>
            </div>

            <div className="relative rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden">
              <pre className="p-6 text-xs font-mono text-slate-700 overflow-x-auto max-h-[500px] leading-relaxed bg-slate-50">
                <code>{JSON.stringify(content, null, 2)}</code>
              </pre>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
