"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  Phone,
  Globe,
  Users,
  Compass,
  FileText,
  Sparkles,
  Palette,
  Camera,
  MessageSquare,
  DollarSign,
  AlertCircle
} from "lucide-react";
import { LandingFormInput } from "@/lib/renderbyte/landingGeneratorSchemas";

export default function LandingProjectForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState("Iniciando generación...");

  // Form State
  const [formData, setFormData] = useState<LandingFormInput>({
    businessName: "",
    industry: "Profesional independiente",
    zone: "",
    whatsapp: "",
    instagram: "",
    currentWebsite: "",
    targetAudience: "",
    productsServices: "",
    mainProblem: "",
    differentiators: "",
    tone: "Profesional",
    colors: "",
    visualStyle: "",
    mainGoal: "Recibir consultas por WhatsApp",
    hasPhotos: false,
    hasTestimonials: false,
    hasPrices: false,
    extraComments: "",
  });

  // Client Custom Inputs State
  const [uploadedPhotoUrls, setUploadedPhotoUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [customTestimonials, setCustomTestimonials] = useState("");
  const [customPrices, setCustomPrices] = useState("");

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const uploadData = new FormData();
    for (let i = 0; i < files.length; i++) {
      uploadData.append("files", files[i]);
    }

    try {
      const res = await fetch("/api/renderbyte/landing-generator/upload", {
        method: "POST",
        body: uploadData,
      });

      if (!res.ok) {
        throw new Error("Error al subir los archivos");
      }

      const data = await res.json();
      if (data.urls) {
        setUploadedPhotoUrls((prev) => [...prev, ...data.urls]);
      }
    } catch (err: any) {
      console.error("Error al subir imágenes:", err);
      setError("Error al subir las imágenes reales del cliente. Inténtalo nuevamente.");
    } finally {
      setUploading(false);
    }
  };

  const removeUploadedPhoto = (indexToRemove: number) => {
    setUploadedPhotoUrls((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  // Dynamic loading messages to keep the user engaged
  useEffect(() => {
    if (!loading) return;
    const statuses = [
      "Analizando el rubro y la competencia...",
      "Estructurando la estrategia de marketing digital...",
      "Escribiendo la promesa comercial y copys del Hero...",
      "Redactando dolores del público objetivo...",
      "Creando listado de servicios optimizados...",
      "Redactando testimonios e historias de confianza...",
      "Escribiendo sección de preguntas frecuentes...",
      "Generando ideas de posts y copys para redes sociales...",
      "Definiendo los mensajes estructurados de WhatsApp...",
      "Compilando el archivo React .tsx con Tailwind CSS...",
      "Guardando tu proyecto en PostgreSQL...",
      "Finalizando detalles de previsualización..."
    ];

    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % statuses.length;
      setLoadingStatus(statuses[index]);
    }, 3000);

    return () => clearInterval(interval);
  }, [loading]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const setManualCheckbox = (name: "hasPhotos" | "hasTestimonials" | "hasPrices", value: boolean) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setLoadingStatus("Guardando el negocio e iniciando la IA...");

    // Merge custom inputs into extraComments
    const mergedComments = [
      formData.extraComments,
      formData.hasPhotos && uploadedPhotoUrls.length > 0 ? `[FOTOS REALES DEL CLIENTE - ÚSALAS EXACTAMENTE EN EL CONTENIDO Y GUÍA VISUAL]:\n${uploadedPhotoUrls.join(", ")}` : "",
      formData.hasTestimonials && customTestimonials ? `[TESTIMONIOS REALES DEL CLIENTE - ÚSALOS EXACTAMENTE EN LA SECCIÓN DE TESTIMONIOS/CONFIANZA REALES]:\n${customTestimonials}` : "",
      formData.hasPrices && customPrices ? `[LISTA DE PRECIOS Y PRODUCTOS REALES - ÚSALOS EXACTAMENTE EN LA SECCIÓN DE SERVICIOS/PRECIOS REALES]:\n${customPrices}` : ""
    ].filter(Boolean).join("\n\n");

    const payload = {
      ...formData,
      extraComments: mergedComments
    };

    try {
      const response = await fetch("/api/renderbyte/landing-generator/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Ocurrió un error inesperado al generar la landing page");
      }

      if (data.projectId) {
        router.push(`/renderbyte/landing-generator/${data.projectId}`);
      } else {
        throw new Error("No se devolvió la ID del proyecto guardado");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Error de conexión con el servidor");
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden relative">
      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-md z-50 flex flex-col items-center justify-center text-white p-8 text-center animate-fadeIn">
          <div className="relative mb-8">
            <div className="w-20 h-20 rounded-full border-4 border-indigo-500/30 border-t-indigo-400 animate-spin" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 rounded-full p-3 shadow-lg">
              <Sparkles className="w-6 h-6 text-white animate-pulse" />
            </div>
          </div>
          <h3 className="text-2xl font-extrabold tracking-tight">Generando Landing Page</h3>
          <p className="text-slate-400 mt-2 text-sm max-w-md h-6 font-medium animate-pulse">
            {loadingStatus}
          </p>
          <div className="mt-8 text-xs text-slate-500 max-w-sm">
            Esto puede tardar entre 10 y 25 segundos ya que estamos compilando un archivo React real completo para tu cliente.
          </div>
        </div>
      )}

      {/* Form Header */}
      <div className="bg-slate-900 p-8 sm:p-10 text-white relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center space-x-3 mb-3">
          <Building2 className="w-8 h-8 text-indigo-400" />
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-300 bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-400/30">
            RenderByte Tools
          </span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight">Nuevo Proyecto de Landing</h2>
        <p className="text-slate-400 text-sm mt-2 max-w-xl">
          Carga los datos del cliente para estructurar el contenido de marketing, redactar copys validados e inicializar un archivo real con Tailwind CSS.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-10">
        {error && (
          <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start space-x-3 text-rose-800 text-sm">
            <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Error en la generación:</span> {error}
            </div>
          </div>
        )}

        {/* Section 1: Business Identification */}
        <div>
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6 flex items-center space-x-2">
            <span className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">1</span>
            <span>Identificación del Cliente</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="businessName" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Nombre del Negocio *
              </label>
              <input
                type="text"
                id="businessName"
                name="businessName"
                required
                placeholder="Ej. Spa Sentidos, Inmobiliaria Norte"
                value={formData.businessName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
              />
            </div>

            <div>
              <label htmlFor="industry" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Rubro Comercial *
              </label>
              <select
                id="industry"
                name="industry"
                required
                value={formData.industry}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm bg-slate-50/50"
              >
                <option value="Profesional independiente">Profesional independiente</option>
                <option value="Estética / belleza">Estética / belleza</option>
                <option value="Gastronomía">Gastronomía</option>
                <option value="Servicios para el hogar">Servicios para el hogar</option>
                <option value="Salud / bienestar">Salud / bienestar</option>
                <option value="Educación / cursos">Educación / cursos</option>
                <option value="Inmobiliaria">Inmobiliaria</option>
                <option value="Tienda / e-commerce">Tienda / e-commerce</option>
                <option value="Empresa B2B">Empresa B2B</option>
                <option value="Evento / lanzamiento">Evento / lanzamiento</option>
                <option value="Otro">Otro</option>
              </select>
            </div>

            <div>
              <label htmlFor="zone" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Ciudad / Zona de Cobertura
              </label>
              <input
                type="text"
                id="zone"
                name="zone"
                placeholder="Ej. Córdoba Capital, Palermo CABA, Remoto"
                value={formData.zone || ""}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
              />
            </div>

            <div>
              <label htmlFor="currentWebsite" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center space-x-1">
                <Globe className="w-3.5 h-3.5 text-slate-400" />
                <span>Sitio Web Actual (Si aplica)</span>
              </label>
              <input
                type="url"
                id="currentWebsite"
                name="currentWebsite"
                placeholder="Ej. https://www.cliente.com"
                value={formData.currentWebsite || ""}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
              />
            </div>

            <div>
              <label htmlFor="whatsapp" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center space-x-1">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>WhatsApp de Contacto</span>
              </label>
              <input
                type="text"
                id="whatsapp"
                name="whatsapp"
                placeholder="Ej. 5493512345678 (Con código de país, sin + ni espacios)"
                value={formData.whatsapp || ""}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
              />
            </div>

            <div>
              <label htmlFor="instagram" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center space-x-1">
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
                <span>Instagram (Usuario)</span>
              </label>
              <input
                type="text"
                id="instagram"
                name="instagram"
                placeholder="Ej. @spasentidos"
                value={formData.instagram || ""}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Commercial Proposition */}
        <div>
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6 flex items-center space-x-2">
            <span className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">2</span>
            <span>Propuesta Comercial y Oferta</span>
          </h3>

          <div className="space-y-6">
            <div>
              <label htmlFor="productsServices" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center space-x-1">
                <FileText className="w-3.5 h-3.5 text-indigo-500" />
                <span>Productos o Servicios Principales *</span>
              </label>
              <textarea
                id="productsServices"
                name="productsServices"
                required
                rows={3}
                placeholder="Detalla qué vende o qué servicios presta el negocio..."
                value={formData.productsServices}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all bg-slate-50/50 hover:bg-slate-50 resize-y"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="targetAudience" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center space-x-1">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>Público Objetivo (Buyer Persona)</span>
                </label>
                <input
                  type="text"
                  id="targetAudience"
                  name="targetAudience"
                  placeholder="Ej. Mujeres de 25 a 45 años, Dueños de pymes"
                  value={formData.targetAudience || ""}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
                />
              </div>

              <div>
                <label htmlFor="mainProblem" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center space-x-1">
                  <Compass className="w-3.5 h-3.5 text-slate-400" />
                  <span>Problema Principal que Resuelve</span>
                </label>
                <input
                  type="text"
                  id="mainProblem"
                  name="mainProblem"
                  placeholder="Ej. Falta de tiempo, Pérdida de dinero, Dolores de espalda"
                  value={formData.mainProblem || ""}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
                />
              </div>
            </div>

            <div>
              <label htmlFor="differentiators" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Diferenciales clave (Separados por coma)
              </label>
              <input
                type="text"
                id="differentiators"
                name="differentiators"
                placeholder="Ej. Presupuesto cerrado, Atención 24hs, 10 años de experiencia"
                value={formData.differentiators || ""}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Visual Style and Communication */}
        <div>
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6 flex items-center space-x-2">
            <span className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">3</span>
            <span>Estilo, Tono y Objetivos de Conversión</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="tone" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Tono de Comunicación *
              </label>
              <select
                id="tone"
                name="tone"
                required
                value={formData.tone}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm bg-slate-50/50"
              >
                <option value="Profesional">Profesional</option>
                <option value="Cercano">Cercano (Empático)</option>
                <option value="Premium">Premium / Exclusivo</option>
                <option value="Moderno">Moderno / Innovador</option>
                <option value="Juvenil">Juvenil / Enérgico</option>
                <option value="Elegante">Elegante / Sofisticado</option>
                <option value="Directo">Directo / Comercial</option>
                <option value="Técnico">Técnico / Detallado</option>
              </select>
            </div>

            <div>
              <label htmlFor="mainGoal" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Objetivo Principal de la Landing *
              </label>
              <select
                id="mainGoal"
                name="mainGoal"
                required
                value={formData.mainGoal}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm bg-slate-50/50"
              >
                <option value="Recibir consultas por WhatsApp">Recibir consultas por WhatsApp</option>
                <option value="Conseguir reservas / turnos">Conseguir reservas / turnos</option>
                <option value="Vender un producto">Vender un producto</option>
                <option value="Presentar servicios">Presentar servicios</option>
                <option value="Captar leads">Captar leads (Formulario)</option>
                <option value="Mostrar portfolio">Mostrar portfolio</option>
                <option value="Lanzar una marca nueva">Lanzar una marca nueva</option>
              </select>
            </div>

            <div>
              <label htmlFor="colors" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center space-x-1">
                <Palette className="w-3.5 h-3.5 text-slate-400" />
                <span>Colores Preferidos</span>
              </label>
              <input
                type="text"
                id="colors"
                name="colors"
                placeholder="Ej. Azules y grises, Tonos pastel, Oro y negro"
                value={formData.colors || ""}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
              />
            </div>

            <div>
              <label htmlFor="visualStyle" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Estilo Visual Sugerido
              </label>
              <input
                type="text"
                id="visualStyle"
                name="visualStyle"
                placeholder="Ej. Minimalista, Corporativo, Tecnológico, Rústico"
                value={formData.visualStyle || ""}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
              />
            </div>
          </div>

          {/* Quick toggle checkmarks */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <button
              type="button"
              onClick={() => setManualCheckbox("hasPhotos", !formData.hasPhotos)}
              className={`p-4 rounded-2xl border text-left flex items-center space-x-3 transition-all ${
                formData.hasPhotos
                  ? "bg-indigo-50/80 border-indigo-200 text-indigo-900"
                  : "bg-slate-50/40 border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <div className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-all ${
                formData.hasPhotos ? "bg-indigo-600 border-indigo-600 text-white" : "border-slate-300 bg-white"
              }`}>
                {formData.hasPhotos && <Camera className="w-3.5 h-3.5" />}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider leading-none">Tiene Fotos Propias</div>
            </button>

            <button
              type="button"
              onClick={() => setManualCheckbox("hasTestimonials", !formData.hasTestimonials)}
              className={`p-4 rounded-2xl border text-left flex items-center space-x-3 transition-all ${
                formData.hasTestimonials
                  ? "bg-indigo-50/80 border-indigo-200 text-indigo-900"
                  : "bg-slate-50/40 border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <div className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-all ${
                formData.hasTestimonials ? "bg-indigo-600 border-indigo-600 text-white" : "border-slate-300 bg-white"
              }`}>
                {formData.hasTestimonials && <MessageSquare className="w-3.5 h-3.5" />}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider leading-none">Tiene Testimonios</div>
            </button>

            <button
              type="button"
              onClick={() => setManualCheckbox("hasPrices", !formData.hasPrices)}
              className={`p-4 rounded-2xl border text-left flex items-center space-x-3 transition-all ${
                formData.hasPrices
                  ? "bg-indigo-50/80 border-indigo-200 text-indigo-900"
                  : "bg-slate-50/40 border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <div className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-all ${
                formData.hasPrices ? "bg-indigo-600 border-indigo-600 text-white" : "border-slate-300 bg-white"
              }`}>
                {formData.hasPrices && <DollarSign className="w-3.5 h-3.5" />}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider leading-none">Precios Definidos</div>
            </button>
          </div>

          {/* Conditional Input Areas for Photos, Testimonials and Prices */}
          {(formData.hasPhotos || formData.hasTestimonials || formData.hasPrices) && (
            <div className="mt-8 p-6 bg-slate-50 rounded-3xl border border-slate-200/60 space-y-6 animate-fadeIn">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center space-x-2 border-b border-slate-200 pb-3">
                <Sparkles className="w-4 h-4 text-indigo-500 animate-pulse" />
                <span>Completar Información Real del Cliente</span>
              </h4>

              {formData.hasPhotos && (
                <div className="space-y-3">
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                    Fotos Propias del Cliente (Sube las imágenes que se mostrarán en la web)
                  </label>
                  
                  {/* Dropzone Container */}
                  <div 
                    onClick={() => document.getElementById("file-upload-input")?.click()}
                    className="border-2 border-dashed border-slate-300 hover:border-indigo-500 hover:bg-slate-50/50 rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center space-y-2 group"
                  >
                    <input 
                      id="file-upload-input"
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileUpload}
                      disabled={uploading}
                    />
                    <Camera className="w-8 h-8 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                    <div className="text-xs font-bold text-slate-700">
                      {uploading ? "Subiendo fotos..." : "Haz clic para subir fotos reales"}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Formatos soportados: JPG, PNG, WEBP (Múltiple selección activa)
                    </div>
                  </div>

                  {/* Uploading Spinner */}
                  {uploading && (
                    <div className="flex items-center justify-center space-x-2 text-xs text-indigo-600 font-bold py-2">
                      <span className="w-4 h-4 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" />
                      <span>Procesando y guardando imágenes...</span>
                    </div>
                  )}

                  {/* Previews Grid */}
                  {uploadedPhotoUrls.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                      {uploadedPhotoUrls.map((url, idx) => (
                        <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 shadow-sm group">
                          <img 
                            src={url} 
                            alt={`Preview ${idx + 1}`} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <button
                            type="button"
                            onClick={() => removeUploadedPhoto(idx)}
                            className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-slate-900/80 hover:bg-red-600 text-white flex items-center justify-center font-bold text-xs transition-colors shadow-md"
                            title="Eliminar foto"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {formData.hasTestimonials && (
                <div className="space-y-2">
                  <label htmlFor="customTestimonials" className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                    Testimonios Reales de Clientes
                  </label>
                  <textarea
                    id="customTestimonials"
                    rows={3}
                    placeholder="Ej. María Pérez - 'El mejor masaje que he recibido en mi vida' - 5 estrellas&#10;Carlos Gómez - 'Súper profesionales y atentos' - 5 estrellas"
                    value={customTestimonials}
                    onChange={(e) => setCustomTestimonials(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-250 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm bg-white"
                  />
                </div>
              )}

              {formData.hasPrices && (
                <div className="space-y-2">
                  <label htmlFor="customPrices" className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                    Lista de Servicios y Precios Reales
                  </label>
                  <textarea
                    id="customPrices"
                    rows={3}
                    placeholder="Ej. Masaje Relajante Completo - $4500&#10;Limpieza Facial Profunda - $3200"
                    value={customPrices}
                    onChange={(e) => setCustomPrices(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-250 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm bg-white"
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Section 4: Extra Comments */}
        <div>
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6 flex items-center space-x-2">
            <span className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">4</span>
            <span>Comentarios y Notas Adicionales</span>
          </h3>

          <textarea
            id="extraComments"
            name="extraComments"
            rows={3}
            placeholder="Algún requerimiento especial, competidores a imitar o aclaraciones del negocio..."
            value={formData.extraComments || ""}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all bg-slate-50/50 hover:bg-slate-50 resize-y"
          />
        </div>

        {/* Submit */}
        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white text-base font-bold rounded-full shadow-lg hover:shadow-indigo-500/20 active:scale-98 transition-all duration-300 space-x-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>Generar Landing Page Completa</span>
          </button>
        </div>
      </form>
    </div>
  );
}
