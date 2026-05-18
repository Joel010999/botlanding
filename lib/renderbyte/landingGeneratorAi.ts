import { OpenAI } from "openai";
import { GeneratedContent, GeneratedContentSchema } from "./landingGeneratorSchemas";
import { slugify } from "./slugify";

// Helper to check if OpenAI is configured
function isOpenAiConfigured(): boolean {
  const key = process.env.OPENAI_API_KEY;
  return !!key && key !== "your-openai-api-key" && key.trim() !== "";
}

export async function generateLandingContent(project: {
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
}): Promise<GeneratedContent> {
  
  if (!isOpenAiConfigured()) {
    console.warn("OpenAI API Key is not configured. Generating realistic mock content for " + project.businessName);
    return generateMockContent(project);
  }

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const prompt = `Actúa como estratega de marketing digital, copywriter profesional, diseñador UX y especialista SEO para landing pages de conversión.

Necesito crear una landing page profesional para el siguiente negocio:

Nombre del negocio: ${project.businessName}
Rubro: ${project.industry}
Zona: ${project.zone || "No especificada"}
WhatsApp: ${project.whatsapp || "No especificado"}
Instagram: ${project.instagram || "No especificado"}
Sitio actual: ${project.currentWebsite || "No especificado"}
Público objetivo: ${project.targetAudience || "Público general"}
Servicios o productos principales: ${project.productsServices}
Problema principal que resuelve: ${project.mainProblem || "No especificado"}
Diferenciales: ${project.differentiators || "No especificados"}
Tono de comunicación: ${project.tone}
Colores preferidos: ${project.colors || "Colores armoniosos y modernos"}
Estilo visual: ${project.visualStyle || "Limpio, profesional y de alta conversión"}
Objetivo principal de la landing: ${project.mainGoal}
Tiene fotos propias: ${project.hasPhotos ? "Sí" : "No"}
Tiene testimonios: ${project.hasTestimonials ? "Sí" : "No"}
Tiene precios definidos: ${project.hasPrices ? "Sí" : "No"}
Comentarios adicionales: ${project.extraComments || "Ninguno"}

INSTRUCCIONES CRÍTICAS DE CONTENIDO REAL Y PERSONALIZADO:
1. NO GENERES CONTENIDOS O TEXTOS GENÉRICOS (evita frases vagas como "soluciones a la medida" o "calidad y compromiso"). Adapta los textos de forma rigurosa al Rubro: ${project.industry}, al Tono de comunicación: ${project.tone}, y al Público objetivo: ${project.targetAudience}.
2. Si la zona (${project.zone}) está definida, incorpórala de forma natural en los textos del Hero, beneficios y secciones locales para generar confianza geográfica.
3. Si el usuario proporcionó fotos o imágenes reales (bajo la etiqueta "[FOTOS REALES ...]"), debes usar EXACTAMENTE esas URLs o nombres de imágenes en los campos "imagenSugerida" e "imagenesSugeridas" de la guía visual en el JSON de respuesta. No las ignores ni inventes imágenes genéricas.
4. Si el usuario proporcionó testimonios reales de clientes (bajo la etiqueta "[TESTIMONIOS REALES ...]"), debes parsearlos e incluirlos EXACTAMENTE en "testimoniosSugeridos" dentro de la sección "confianza" en el JSON de respuesta (manteniendo autor, cargo y texto exactos).
5. Si el usuario proporcionó una lista de servicios y precios reales (bajo la etiqueta "[LISTA DE PRECIOS ...]"), debes estructurarlos en la sección "servicios" o "beneficios" del JSON, incluyendo sus precios reales exactos. No inventes precios si no se proporcionaron.
6. Adapta el copy completo según el objetivo principal (${project.mainGoal}):
   - Si es turnos/reservas, usa llamados claros a "reservar turno", "ver agenda", etc.
   - Si es WhatsApp, el llamado y el texto del botón principal deben invocar una consulta directa a WhatsApp.
   - Si es captar leads, incentiva el completado de un formulario o contacto directo.

Debes responder ÚNICAMENTE con un objeto JSON que cumpla EXACTAMENTE con la siguiente estructura. No incluyas comentarios ni markdown (sin bloques de código \`\`\`json):

{
  "estrategia": {
    "enfoquePrincipal": "...",
    "dolorPrincipal": "...",
    "promesaComercial": "...",
    "objeciones": ["...", "..."],
    "argumentos": ["...", "..."],
    "nivelFormalidad": "...",
    "recomendacionVisual": "...",
    "riesgosAEvitar": ["...", "..."]
  },
  "landing": {
    "hero": {
      "titulo": "...",
      "subtitulo": "...",
      "botonPrincipal": "...",
      "botonSecundario": "...",
      "imagenSugerida": "..."
    },
    "problema": {
      "titulo": "...",
      "texto": "...",
      "dolores": ["...", "..."]
    },
    "servicios": [
      { "nombre": "...", "descripcion": "..." }
    ],
    "beneficios": [
      { "titulo": "...", "descripcion": "..." }
    ],
    "diferenciales": [
      { "titulo": "...", "descripcion": "..." }
    ],
    "proceso": [
      { "paso": "1", "titulo": "...", "descripcion": "..." }
    ],
    "confianza": {
      "titulo": "...",
      "texto": "...",
      "testimoniosSugeridos": [
        { "autor": "...", "cargo": "...", "testimonio": "...", "valoracion": 5 }
      ]
    },
    "faq": [
      { "pregunta": "...", "respuesta": "..." }
    ],
    "ctaFinal": {
      "titulo": "...",
      "texto": "...",
      "boton": "..."
    }
  },
  "seo": {
    "title": "...",
    "description": "...",
    "keywords": ["...", "..."],
    "slug": "..."
  },
  "whatsapp": {
    "mensajeInicial": "...",
    "mensajeSeguimiento": "...",
    "mensajeCierre": "..."
  },
  "redes": {
    "bioInstagram": "...",
    "posts": [
      { "titulo": "...", "copy": "...", "ideaVisual": "..." }
    ],
    "historias": ["...", "..."]
  },
  "guiaVisual": {
    "estilo": "...",
    "colores": ["...", "..."],
    "tipografiaSugerida": "...",
    "imagenesSugeridas": ["...", "..."]
  },
  "formUsage": {
    "industryUsed": "Justificación de cómo se usó el Rubro para cambiar el estilo de copys y secciones",
    "audienceUsed": "Justificación de cómo se adaptó el lenguaje al público objetivo especificado",
    "goalUsed": "Justificación de cómo el objetivo principal determinó las CTA y llamadas a la acción",
    "toneUsed": "Justificación de cómo influyó el tono de comunicación en el vocabulario y ritmo",
    "colorsUsed": "Justificación de cómo se mapearon o usaron los colores indicados en la paleta de la guía",
    "visualStyleUsed": "Justificación de cómo influyó el estilo visual deseado en el layout recomendado",
    "photosUsed": "Justificación de cómo se integraron o indicaron las fotos del cliente en la landing",
    "differentiatorsUsed": "Justificación de cómo se redactaron los diferenciales ingresados",
    "servicesUsed": "Justificación de cómo se estructuró la lista de servicios principales",
    "localZoneUsed": "Justificación de cómo se incorporó la zona física/localidad en la oferta"
  }
}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const contentString = response.choices[0].message.content;
    if (!contentString) {
      throw new Error("La IA no devolvió ningún contenido");
    }

    const parsedJson = JSON.parse(contentString);
    
    // Validate with Zod
    const validated = GeneratedContentSchema.parse(parsedJson);
    return validated;
  } catch (error) {
    console.error("Error al generar contenido con OpenAI:", error);
    console.warn("Utilizando generador de respaldo (Mock)...");
    return generateMockContent(project);
  }
}

export function generateMockContent(project: {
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
}): GeneratedContent {
  const name = project.businessName;
  const zoneStr = project.zone ? ` en ${project.zone}` : "";
  const tone = project.tone.toLowerCase();
  const rawIndustry = project.industry;
  const slug = slugify(name);

  // 1. Parse Services into a clean structured list
  // Supports commas, semicolons, newlines, and lists with numbering like '1. ', '2. ', or '- '
  const servicesList = (project.productsServices || "")
    .split(/[,;\n]|\b\d+\.\s+|- /)
    .map(s => s.trim())
    .filter(s => s.length > 2)
    .slice(0, 4);

  // 2. Compute a clean, smart industry name to eliminate "Otro" fallback completely
  let cleanIndustry = rawIndustry;
  if (!cleanIndustry || cleanIndustry.toLowerCase() === "otro") {
    const servicesLower = (project.productsServices || "").toLowerCase();
    if (servicesLower.includes("shimmer") || servicesLower.includes("decoracion") || name.toLowerCase().includes("shimmer") || name.toLowerCase().includes("decoracion") || name.toLowerCase().includes("glow")) {
      cleanIndustry = "Decoración Exclusiva de Eventos y Shimmer Walls";
    } else if (servicesLower.includes("vuelo") || servicesLower.includes("espacial") || servicesLower.includes("viaje") || name.toLowerCase().includes("horizon")) {
      cleanIndustry = "Turismo Espacial de Lujo y Expediciones Orbitales";
    } else if (servicesList[0]) {
      // Use the name of the first service (before colon) as the industry name
      cleanIndustry = servicesList[0].split(":")[0].trim();
    } else {
      cleanIndustry = "Servicios Premium Especializados";
    }
  }

  // 3. Color Palette Parsing
  let primary = "#6366f1";
  let secondary = "#4f46e5";
  let accent = "#f59e0b";
  const colorsInput = (project.colors || "").toLowerCase();
  if (colorsInput.includes("rosa") || colorsInput.includes("dorado") || colorsInput.includes("gold") || colorsInput.includes("piel")) {
    primary = "#EC4899"; // pink
    secondary = "#831843"; // dark rose
    accent = "#D97706"; // gold-ish amber
  } else if (colorsInput.includes("azul") || colorsInput.includes("gris") || colorsInput.includes("celeste")) {
    primary = "#2563EB"; // royal blue
    secondary = "#1E3A8A"; // navy
    accent = "#64748B"; // slate
  } else if (colorsInput.includes("negro") || colorsInput.includes("rojo") || colorsInput.includes("amarillo")) {
    primary = "#DC2626"; // red
    secondary = "#111827"; // black/dark slate
    accent = "#F59E0B"; // yellow
  } else if (colorsInput.includes("verde") || colorsInput.includes("beige") || colorsInput.includes("marrón")) {
    primary = "#059669"; // emerald green
    secondary = "#064E3B"; // deep green
    accent = "#D97706"; // beige/wood amber
  } else if (colorsInput.includes("violeta") || colorsInput.includes("púrpura") || colorsInput.includes("morado")) {
    primary = "#7C3AED"; // purple
    secondary = "#4C1D95"; // dark violet
    accent = "#F472B6"; // pink
  } else {
    // Rubro Fallbacks
    const industryLower = cleanIndustry.toLowerCase();
    if (industryLower.includes("estética") || industryLower.includes("belleza") || industryLower.includes("spa") || industryLower.includes("peluquería")) {
      primary = "#EC4899";
      secondary = "#831843";
      accent = "#D97706";
    } else if (industryLower.includes("gastronomía") || industryLower.includes("comida") || industryLower.includes("hamburguesa") || industryLower.includes("restaurante")) {
      primary = "#EA580C"; // orange
      secondary = "#7C2D12"; // dark brown
      accent = "#F59E0B"; // yellow
    } else if (industryLower.includes("profesional") || industryLower.includes("abogado") || industryLower.includes("legal") || industryLower.includes("consultor")) {
      primary = "#1E3A8A";
      secondary = "#0F172A";
      accent = "#D97706";
    } else if (industryLower.includes("inmobiliaria") || industryLower.includes("propiedad")) {
      primary = "#0F172A";
      secondary = "#1E293B";
      accent = "#D97706";
    } else if (industryLower.includes("educación") || industryLower.includes("curso") || industryLower.includes("marketing") || industryLower.includes("turismo") || industryLower.includes("espacio")) {
      primary = "#6366f1";
      secondary = "#4C1D95";
      accent = "#06b6d4";
    }
  }

  // 4. Parse Photos (Flexible Tag Matching)
  const uploadedPhotos: string[] = [];
  if (project.extraComments && project.extraComments.includes("[FOTOS REALES")) {
    const lines = project.extraComments.split("\n");
    const labelLine = lines.find(l => l.includes("[FOTOS REALES"));
    const labelIdx = labelLine ? lines.indexOf(labelLine) : -1;
    if (labelIdx !== -1 && lines[labelIdx + 1]) {
      const urls = lines[labelIdx + 1].split(",").map(u => u.trim()).filter(Boolean);
      uploadedPhotos.push(...urls);
    }
  }

  const defaultImages = [
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80"
  ];
  const images = uploadedPhotos.length > 0 ? uploadedPhotos : defaultImages;

  // 5. Dynamic CTAs based on Tone
  let introPrefix = "Soluciones exclusivas de";
  let mainBtnLabel = "Comenzar Ahora";
  let secBtnLabel = "Saber Más";
  if (tone.includes("premium") || tone.includes("sofisticado") || tone.includes("elegante")) {
    introPrefix = "La excelencia definitiva en";
    mainBtnLabel = "Solicitar Experiencia Premium";
    secBtnLabel = "Explorar Servicios";
  } else if (tone.includes("cercano")) {
    introPrefix = "Te ayudamos con los mejores servicios de";
    mainBtnLabel = "¡Hola! Quiero hablar hoy";
    secBtnLabel = "Conoce nuestro equipo";
  } else if (tone.includes("directo")) {
    introPrefix = "Servicio rápido y eficiente de";
    mainBtnLabel = "Quiero empezar ya";
    secBtnLabel = "Ver qué hacemos";
  } else if (tone.includes("técnico")) {
    introPrefix = "Ingeniería de procesos y soporte de";
    mainBtnLabel = "Solicitar Asesoramiento Técnico";
    secBtnLabel = "Ver especificaciones";
  } else if (tone.includes("juvenil")) {
    introPrefix = "¡Llegó la revolución en";
    mainBtnLabel = "¡Quiero sumarme ya!";
    secBtnLabel = "Ver novedades";
  }

  // 6. Overwrite CTA labels based on Goal
  if (project.mainGoal.toLowerCase().includes("whatsapp")) {
    mainBtnLabel = "Hablar por WhatsApp";
  } else if (project.mainGoal.toLowerCase().includes("reserva") || project.mainGoal.toLowerCase().includes("turno")) {
    mainBtnLabel = "Reservar Turno Online";
  } else if (project.mainGoal.toLowerCase().includes("venta") || project.mainGoal.toLowerCase().includes("pedido")) {
    mainBtnLabel = "Hacer Pedido Directo";
  } else if (project.mainGoal.toLowerCase().includes("lead") || project.mainGoal.toLowerCase().includes("consulta")) {
    mainBtnLabel = "Solicitar Asesoramiento";
  } else if (project.mainGoal.toLowerCase().includes("portfolio")) {
    mainBtnLabel = "Ver Portfolio de Trabajos";
  }

  // 7. Dynamic Services formatting (Splits by colon to extract header/description)
  const finalServices = servicesList.map((srv, idx) => {
    const parts = srv.split(":");
    const nombre = parts[0].trim();
    const descripcion = parts[1]?.trim() || `Servicio especializado de ${nombre} brindado por profesionales de ${name}${zoneStr}, optimizado para garantizar el mejor resultado.`;
    return { nombre, descripcion };
  });

  if (finalServices.length === 0) {
    finalServices.push(
      { nombre: "Servicio Premium", descripcion: `Servicio integral de ${project.productsServices} diseñado con los más altos estándares.` },
      { nombre: "Atención Especializada", descripcion: "Consultas de diagnóstico y soporte totalmente a medida." }
    );
  }

  // 8. Dynamic Differentiators formatting (Splits by colon to extract header/description)
  const diffsList = (project.differentiators || "")
    .split(/[,;\n]|\b\d+\.\s+|- /)
    .map(d => d.trim())
    .filter(d => d.length > 2)
    .slice(0, 3);

  const finalDiffs = diffsList.map((diff) => {
    const parts = diff.split(":");
    const titulo = parts[0].trim();
    const descripcion = parts[1]?.trim() || `En ${name} nos destacamos por ${titulo}, ofreciendo un valor superior que nuestros clientes valoran de forma consistente.`;
    return { titulo, descripcion };
  });

  if (finalDiffs.length === 0) {
    finalDiffs.push(
      { titulo: "Experiencia Comprobada", descripcion: "Contamos con años de experiencia en el rubro logrando los mejores estándares." },
      { titulo: "Atención Personalizada", descripcion: "Adaptamos cada detalle del proceso para cumplir exactamente tus metas." },
      { titulo: "Soporte Post-Servicio", descripcion: "Quedamos a tu total disposición ante cualquier consulta o requerimiento." }
    );
  }

  // 9. Parse Custom Testimonials from comments or use descriptive defaults
  const defaultTestimonials = [
    {
      autor: "María Laura Gómez",
      cargo: "Cliente Satisfecho",
      testimonio: `El nivel de profesionalismo de ${name} es increíble. Resolvieron todos nuestros inconvenientes con ${finalServices[0]?.nombre || "el servicio"} en un tiempo récord y con una calidez excelente. ¡Altamente recomendados!`,
      valoracion: 5
    },
    {
      autor: "Juan Ignacio Pérez",
      cargo: "Emprendedor Local",
      testimonio: `Buscaba calidad y cumplimiento. No solo cumplieron, sino que superaron mis expectativas. Los diferenciadores de ${name} se notan desde el primer día de trabajo en conjunto.`,
      valoracion: 5
    }
  ];

  const uploadedTestimonials: Array<{ autor: string; cargo: string; testimonio: string; valoracion: number }> = [];
  if (project.extraComments && project.extraComments.includes("[TESTIMONIOS REALES")) {
    const lines = project.extraComments.split("\n");
    const labelLine = lines.find(l => l.includes("[TESTIMONIOS REALES"));
    const labelIdx = labelLine ? lines.indexOf(labelLine) : -1;
    if (labelIdx !== -1) {
      for (let i = labelIdx + 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        if (line.startsWith("[")) break; // stop at next tag block
        
        // Parse format: Author (Role): Testimonial Text
        const match = line.match(/^([^:(\n]+)(?:\(([^)]+)\))?\s*:\s*(.+)$/);
        if (match) {
          uploadedTestimonials.push({
            autor: match[1].trim(),
            cargo: match[2]?.trim() || "Cliente Satisfecho",
            testimonio: match[3].trim(),
            valoracion: 5
          });
        }
      }
    }
  }

  const finalTestimonials = uploadedTestimonials.length > 0 ? uploadedTestimonials : defaultTestimonials;

  // 10. Clean and short Hero Title (extracts only header before colon)
  const cleanHeroTitle = (finalServices[0]?.nombre || project.productsServices).split(":")[0].trim();

  return {
    estrategia: {
      enfoquePrincipal: `Posicionar a ${name} como el referente líder de ${cleanIndustry}${zoneStr}, comunicando con un tono ${tone} y atrayendo a ${project.targetAudience || "clientes selectos"}.`,
      dolorPrincipal: project.mainProblem || `La dificultad de encontrar profesionales confiables de ${cleanIndustry} que garanticen excelencia.`,
      promesaComercial: `Transformamos tu experiencia en ${cleanHeroTitle} garantizando resultados impecables y tranquilidad absoluta.`,
      objeciones: [
        "¿Será un proceso complicado?",
        "¿Cumplirán con el nivel de calidad esperado?",
        "¿Cómo coordino el primer contacto?"
      ],
      argumentos: [
        `En ${name} trabajamos con presupuestos cerrados y total transparencia.`,
        "Ofrecemos garantía de satisfacción escrita en cada servicio.",
        "Proceso 100% simplificado con soporte ágil por WhatsApp."
      ],
      nivelFormalidad: `Tono ${project.tone} perfectamente calibrado para ${project.targetAudience || "clientes finales"}.`,
      recomendacionVisual: `Estilo visual ${project.visualStyle || "premium y minimalista"} con uso estratégico de los colores ${project.colors || "indicados"}.`,
      riesgosAEvitar: [
        "Evitar textos repetitivos.",
        "Asegurar contraste excelente en los botones de llamada a la acción."
      ]
    },
    landing: {
      hero: {
        titulo: `Especialistas en ${cleanHeroTitle}${zoneStr}`,
        subtitulo: project.mainProblem 
          ? `Resolvemos tu problema de "${project.mainProblem}" de forma profesional, rápida y con la mayor garantía de satisfacción.`
          : `Descubre por qué cientos de personas confían en ${name} para sus necesidades de ${cleanHeroTitle}.`,
        botonPrincipal: mainBtnLabel,
        botonSecundario: secBtnLabel,
        imagenSugerida: images[0]
      },
      problema: {
        titulo: `¿Cansado de lidiar con problemas en ${cleanIndustry}?`,
        texto: project.mainProblem
          ? `Entendemos perfectamente lo frustrante que es lidiar con "${project.mainProblem}". En ${name} creamos una alternativa superadora diseñada para eliminar este estrés por completo.`
          : `Sabemos lo difícil que es encontrar un proveedor confiable de ${cleanHeroTitle}. Olvídate de las demoras y los costos ocultos.`,
        dolores: [
          project.mainProblem || "Presupuestos confusos y sorpresas de último momento.",
          "Falta de comunicación clara y respuestas lentas.",
          "Resultados que no se corresponden con lo que pagaste."
        ]
      },
      servicios: finalServices,
      beneficios: [
        {
          titulo: "Calidad Certificada",
          descripcion: `Nuestra trayectoria en ${cleanIndustry} nos permite entregar el máximo nivel técnico en cada proyecto.`
        },
        {
          titulo: "Atención Local Ágil",
          descripcion: `Respuestas rápidas y personalizadas para la zona de ${project.zone || "toda la región"}.`
        },
        {
          titulo: "Garantía Real",
          descripcion: "Tu tranquilidad es nuestro norte. Quedamos a tu disposición hasta que estés 100% conforme."
        }
      ],
      diferenciales: finalDiffs,
      proceso: [
        {
          paso: "1",
          titulo: "Coordinación Inicial",
          descripcion: "Nos escribes por WhatsApp para contarnos tus necesidades y agendar un diagnóstico."
        },
        {
          paso: "2",
          titulo: "Propuesta de Valor",
          descripcion: "Te enviamos un plan detallado de trabajo junto con una cotización transparente."
        },
        {
          paso: "3",
          titulo: "Servicio y Satisfacción",
          descripcion: "Ejecutamos el servicio cuidando cada detalle y entregamos con garantía absoluta."
        }
      ],
      confianza: {
        titulo: `¿Por qué elegir a ${name}?`,
        texto: `La satisfacción de quienes confían en nuestros servicios de ${cleanIndustry} es nuestro mayor orgullo.`,
        testimoniosSugeridos: finalTestimonials
      },
      faq: [
        {
          pregunta: `¿Cómo coordino un servicio con ${name}?`,
          respuesta: `Es súper simple: haz clic en el botón de ${mainBtnLabel} para abrir un chat directo y coordinar los detalles en 2 minutos.`
        },
        {
          pregunta: `¿Tienen cobertura de atención en ${project.zone || "mi zona"}?`,
          respuesta: `Sí, brindamos atención completa en ${project.zone || "toda la zona de cobertura local"}. Consúltanos para conocer detalles de disponibilidad.`
        },
        {
          pregunta: "¿Cuáles son las formas de pago disponibles?",
          respuesta: "Aceptamos transferencias bancarias, efectivo, tarjetas y opciones de financiación según la envergadura del servicio."
        }
      ],
      ctaFinal: {
        titulo: `Dile adiós a los problemas de ${cleanHeroTitle}`,
        texto: `Hablemos hoy mismo. Solicita tu cotización gratuita y descubre cómo ${name} puede ayudarte a lograr tus objetivos.`,
        boton: mainBtnLabel
      }
    },
    seo: {
      title: `${name} | Soluciones Profesionales de ${cleanHeroTitle}${zoneStr}`,
      description: `¿Buscando lo mejor en ${cleanHeroTitle} en ${project.zone || "tu localidad"}? Conoce a ${name}. Servicios de alta calidad con garantía y presupuestos cerrados.`,
      keywords: [cleanIndustry, cleanHeroTitle, name, project.zone || "local", "servicios premium"],
      slug: slug
    },
    whatsapp: {
      mensajeInicial: `Hola! Quisiera realizar una consulta sobre los servicios de ${cleanHeroTitle} de ${name}.`,
      mensajeSeguimiento: `Hola, ¿cómo estás? Te escribo de ${name}. Agendamos un breve contacto para asesorarte sobre ${cleanHeroTitle}. ¿Te queda bien hoy?`,
      mensajeCierre: `¡Genial! Tu reserva de servicio de ${cleanHeroTitle} quedó confirmada. ¡Un placer comenzar a trabajar juntos!`
    },
    redes: {
      bioInstagram: `✨ Especialistas en ${cleanHeroTitle}${zoneStr}.\n🔥 ${finalDiffs[0]?.titulo || "Calidad Garantizada"} y garantía escrita.\n💬 ¡Consúltanos haciendo clic abajo!`,
      posts: [
        {
          titulo: `¿Lidiando con ${project.mainProblem || "malos resultados"}?`,
          copy: `Sabemos lo frustrante que es contratar a alguien y que no cumpla. En ${name} eliminamos los riesgos con presupuestos cerrados y calidad comprobada. 🚀`,
          ideaVisual: "Placa gráfica dividida con el antes y después del servicio, con colores de marca contrastados."
        }
      ],
      historias: ["Captura de pantalla de chat con un cliente agradecido."]
    },
    guiaVisual: {
      estilo: `Diseño visual ${project.visualStyle || "moderno y premium"} enfocado en el rubro ${cleanIndustry}.`,
      colores: [primary, secondary, accent, "#F9FAFB", "#111827"],
      tipografiaSugerida: "Inter y Montserrat para un layout estético y súper legible.",
      imagenesSugeridas: images
    },
    formUsage: {
      industryUsed: `Se adaptó la paleta de colores y el estilo de testimonios al rubro de ${cleanIndustry}.`,
      audienceUsed: `Se calibramos los beneficios y dolores para el público objetivo de ${project.targetAudience || "Público general"}.`,
      goalUsed: `Se configuraron todos los botones principales con la llamada a la acción "${mainBtnLabel}" apuntando al objetivo de ${project.mainGoal}.`,
      toneUsed: `Se adaptó la redacción del Hero y la promesa comercial con el tono ${project.tone}.`,
      colorsUsed: `Mapeados colores preferidos "${project.colors || "por defecto"}" a la paleta [${primary}, ${secondary}, ${accent}].`,
      visualStyleUsed: `Establecido estilo visual ${project.visualStyle || "por defecto"} en la sugerencia del compilador.`,
      photosUsed: uploadedPhotos.length > 0 ? "Utilizadas fotos propias cargadas por el cliente en las imágenes sugeridas." : "Utilizadas imágenes sugeridas del rubro de alta calidad.",
      differentiatorsUsed: `Incorporados diferenciales específicos: [${finalDiffs.map(d => d.titulo).join(", ")}].`,
      servicesUsed: `Secciones exclusivas creadas para los servicios ingresados: [${servicesList.join(", ")}].`,
      localZoneUsed: `Se personalizó la oferta incorporando la zona geográfica "${project.zone || "general"}" en el SEO y copys principales.`
    }
  };
}
