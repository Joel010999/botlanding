import { z } from "zod";

// Form Schema for Project Inputs
export const LandingFormSchema = z.object({
  businessName: z.string().min(2, "El nombre del negocio es requerido"),
  industry: z.string().min(2, "El rubro es requerido"),
  zone: z.string().optional().nullable().default(""),
  whatsapp: z.string().optional().nullable().default(""),
  instagram: z.string().optional().nullable().default(""),
  currentWebsite: z.string().optional().nullable().default(""),
  targetAudience: z.string().optional().nullable().default(""),
  productsServices: z.string().min(5, "Los productos o servicios son requeridos"),
  mainProblem: z.string().optional().nullable().default(""),
  differentiators: z.string().optional().nullable().default(""),
  tone: z.string().min(2, "El tono de comunicación es requerido"),
  colors: z.string().optional().nullable().default(""),
  visualStyle: z.string().optional().nullable().default(""),
  mainGoal: z.string().min(2, "El objetivo principal es requerido"),
  hasPhotos: z.boolean().default(false),
  hasTestimonials: z.boolean().default(false),
  hasPrices: z.boolean().default(false),
  extraComments: z.string().optional().nullable().default(""),
});

export type LandingFormInput = z.infer<typeof LandingFormSchema>;

// Expected AI Response Schema
export const AiEstrategiaSchema = z.object({
  enfoquePrincipal: z.string(),
  dolorPrincipal: z.string(),
  promesaComercial: z.string(),
  objeciones: z.array(z.string()),
  argumentos: z.array(z.string()),
  nivelFormalidad: z.string(),
  recomendacionVisual: z.string(),
  riesgosAEvitar: z.array(z.string()),
});

export const AiHeroSchema = z.object({
  titulo: z.string(),
  subtitulo: z.string(),
  botonPrincipal: z.string(),
  botonSecundario: z.string(),
  imagenSugerida: z.string(),
});

export const AiProblemaSchema = z.object({
  titulo: z.string(),
  texto: z.string(),
  dolores: z.array(z.string()),
});

export const AiServicioSchema = z.object({
  nombre: z.string(),
  descripcion: z.string(),
});

export const AiBeneficioSchema = z.object({
  titulo: z.string(),
  descripcion: z.string(),
});

export const AiDiferencialSchema = z.object({
  titulo: z.string(),
  descripcion: z.string(),
});

export const AiProcesoSchema = z.object({
  paso: z.string(),
  titulo: z.string(),
  descripcion: z.string(),
});

export const AiConfianzaSchema = z.object({
  titulo: z.string(),
  texto: z.string(),
  testimoniosSugeridos: z.array(
    z.object({
      autor: z.string(),
      cargo: z.string(),
      testimonio: z.string(),
      valoracion: z.number().optional().default(5),
    })
  ),
});

export const AiFaqSchema = z.object({
  pregunta: z.string(),
  respuesta: z.string(),
});

export const AiCtaFinalSchema = z.object({
  titulo: z.string(),
  texto: z.string(),
  boton: z.string(),
});

export const AiLandingSchema = z.object({
  hero: AiHeroSchema,
  problema: AiProblemaSchema,
  servicios: z.array(AiServicioSchema),
  beneficios: z.array(AiBeneficioSchema),
  diferenciales: z.array(AiDiferencialSchema),
  proceso: z.array(AiProcesoSchema),
  confianza: AiConfianzaSchema,
  faq: z.array(AiFaqSchema),
  ctaFinal: AiCtaFinalSchema,
});

export const AiSeoSchema = z.object({
  title: z.string(),
  description: z.string(),
  keywords: z.array(z.string()),
  slug: z.string(),
});

export const AiWhatsappSchema = z.object({
  mensajeInicial: z.string(),
  mensajeSeguimiento: z.string(),
  mensajeCierre: z.string(),
});

export const AiRedesSchema = z.object({
  bioInstagram: z.string(),
  posts: z.array(
    z.object({
      titulo: z.string(),
      copy: z.string(),
      ideaVisual: z.string(),
    })
  ),
  historias: z.array(z.string()),
});

export const AiGuiaVisualSchema = z.object({
  estilo: z.string(),
  colores: z.array(z.string()),
  tipografiaSugerida: z.string(),
  imagenesSugeridas: z.array(z.string()),
});

export const AiFormUsageSchema = z.object({
  industryUsed: z.string().optional().default(""),
  audienceUsed: z.string().optional().default(""),
  goalUsed: z.string().optional().default(""),
  toneUsed: z.string().optional().default(""),
  colorsUsed: z.string().optional().default(""),
  visualStyleUsed: z.string().optional().default(""),
  photosUsed: z.string().optional().default(""),
  differentiatorsUsed: z.string().optional().default(""),
  servicesUsed: z.string().optional().default(""),
  localZoneUsed: z.string().optional().default(""),
});

export const GeneratedContentSchema = z.object({
  estrategia: AiEstrategiaSchema,
  landing: AiLandingSchema,
  seo: AiSeoSchema,
  whatsapp: AiWhatsappSchema,
  redes: AiRedesSchema,
  guiaVisual: AiGuiaVisualSchema,
  formUsage: AiFormUsageSchema.optional(),
});

export type GeneratedContent = z.infer<typeof GeneratedContentSchema>;
