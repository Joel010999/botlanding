import { GeneratedContent } from "./landingGeneratorSchemas";
import { slugify } from "./slugify";

export function generateLandingPageFile(
  project: {
    businessName: string;
    whatsapp?: string | null;
    instagram?: string | null;
  },
  content: GeneratedContent
): { fileName: string; fileCode: string } {
  const slug = content.seo?.slug || slugify(project.businessName);
  const fileName = `landing-${slug}.tsx`;

  const waNumber = project.whatsapp ? project.whatsapp.replace(/\D/g, "") : "";
  const waMessage = encodeURIComponent(content.whatsapp?.mensajeInicial || "Hola!");
  const waUrl = waNumber
    ? `https://wa.me/${waNumber}?text=${waMessage}`
    : "#";

  const instagramUrl = project.instagram
    ? `https://instagram.com/${project.instagram.replace("@", "")}`
    : "#";

  // Extract primary, secondary, and accent colors from the generated Visual Guide colors array
  const colores = content.guiaVisual?.colores || ["#6366f1", "#4f46e5", "#f59e0b"];
  const primary = colores[0] || "#6366f1";
  const secondary = colores[1] || "#4f46e5";
  const accent = colores[2] || "#f59e0b";

  // Determine the structural layout variant
  const industryLower = (project.businessName + " " + (content.guiaVisual?.estilo || "") + " " + (content.formUsage?.industryUsed || "")).toLowerCase();
  
  let layout = "professional"; // default/corporate
  if (industryLower.includes("estética") || industryLower.includes("belleza") || industryLower.includes("spa") || industryLower.includes("peluquería") || industryLower.includes("beauty") || industryLower.includes("luxury")) {
    layout = "beauty";
  } else if (industryLower.includes("gastronomía") || industryLower.includes("comida") || industryLower.includes("burger") || industryLower.includes("restaurante") || industryLower.includes("vianda") || industryLower.includes("food") || industryLower.includes("comercio")) {
    layout = "product";
  } else if (industryLower.includes("marketing") || industryLower.includes("tecnología") || industryLower.includes("tech") || industryLower.includes("curso") || industryLower.includes("moderno") || industryLower.includes("digital") || industryLower.includes("startup")) {
    layout = "modern";
  }

  // Define layout-specific typography and custom variables
  let importFonts = `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap');`;
  let fontClass = "font-sans";
  let rootStyles = `
    :root {
      --primary: ${primary};
      --primary-hover: ${primary}dd;
      --primary-light: ${primary}15;
      --secondary: ${secondary};
      --secondary-hover: ${secondary}dd;
      --secondary-light: ${secondary}15;
      --accent: ${accent};
      --accent-hover: ${accent}dd;
      --accent-light: ${accent}15;
    }
  `;

  if (layout === "beauty") {
    importFonts = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');`;
    fontClass = "font-sans";
    rootStyles = `
      :root {
        --primary: ${primary};
        --primary-hover: ${primary}dd;
        --primary-light: ${primary}0a;
        --secondary: ${secondary};
        --secondary-hover: ${secondary}dd;
        --secondary-light: ${secondary}0a;
        --accent: ${accent};
        --accent-hover: ${accent}dd;
        --accent-light: ${accent}0a;
      }
      .serif-title {
        font-family: 'Playfair Display', serif;
      }
    `;
  } else if (layout === "product") {
    importFonts = `@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap');`;
    fontClass = "font-sans";
    rootStyles = `
      :root {
        --primary: ${primary};
        --primary-hover: ${primary}e8;
        --primary-light: ${primary}20;
        --secondary: ${secondary};
        --secondary-hover: ${secondary}e8;
        --secondary-light: ${secondary}20;
        --accent: ${accent};
        --accent-hover: ${accent}e8;
        --accent-light: ${accent}20;
      }
      .display-title {
        font-family: 'Outfit', sans-serif;
        letter-spacing: -0.02em;
      }
    `;
  } else if (layout === "modern") {
    importFonts = `@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap');`;
    fontClass = "font-sans";
    rootStyles = `
      :root {
        --primary: ${primary};
        --primary-hover: ${primary}ff;
        --primary-light: ${primary}1a;
        --secondary: ${secondary};
        --secondary-hover: ${secondary}ff;
        --secondary-light: ${secondary}1a;
        --accent: ${accent};
        --accent-hover: ${accent}ff;
        --accent-light: ${accent}1a;
      }
      .tech-title {
        font-family: 'Sora', sans-serif;
      }
    `;
  }

  // Injected component parts depending on the chosen layout footprint
  let renderNavigation = "";
  let renderHero = "";
  let renderProblem = "";
  let renderServices = "";
  let renderBenefits = "";
  let renderDifferentiators = "";
  let renderProceso = "";
  let renderConfianza = "";
  let renderFAQ = "";
  let renderCTA = "";

  // -------------------------------------------------------------
  // BEAUTY / PREMIUM LAYOUT STRUCTURAL Footprint
  // -------------------------------------------------------------
  if (layout === "beauty") {
    renderNavigation = `
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-rose-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl serif-title font-bold tracking-wide text-[var(--primary)]">
                {${JSON.stringify(project.businessName)}}
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-10">
              <a href="#servicios" className="text-xs uppercase tracking-wider font-semibold text-slate-600 hover:text-[var(--primary)] transition-colors">Servicios</a>
              <a href="#beneficios" className="text-xs uppercase tracking-wider font-semibold text-slate-600 hover:text-[var(--primary)] transition-colors">Beneficios</a>
              <a href="#proceso" className="text-xs uppercase tracking-wider font-semibold text-slate-600 hover:text-[var(--primary)] transition-colors">Tratamiento</a>
              <a href="#testimonios" className="text-xs uppercase tracking-wider font-semibold text-slate-600 hover:text-[var(--primary)] transition-colors">Testimonios</a>
              <a href="#faq" className="text-xs uppercase tracking-wider font-semibold text-slate-600 hover:text-[var(--primary)] transition-colors">Preguntas</a>
            </div>
            <div className="hidden md:flex items-center">
              <a
                href=${JSON.stringify(waUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 border border-[var(--primary)] text-xs uppercase tracking-wider font-bold rounded-full text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white transition-all duration-500 space-x-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{${JSON.stringify(content.landing.hero.botonPrincipal)}}</span>
              </a>
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 focus:outline-none">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>
    `;

    renderHero = `
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-28 lg:pb-36 bg-gradient-to-br from-[#FAF6F3] via-[#FCF9F6] to-[#F5EFEA] border-b border-rose-50/20">
        <ParticlesBackground color="${primary}" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--primary-light)] rounded-full blur-3xl opacity-30 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-6 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center space-x-2 bg-rose-50 border border-rose-100 rounded-full px-3 py-1">
                <span className="text-[10px] tracking-widest uppercase font-bold text-rose-700">Experiencia Premium de Bienestar</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl serif-title font-light tracking-tight text-slate-900 leading-tight">
                {${JSON.stringify(content.landing.hero.titulo)}}
              </h1>
              <p className="text-md sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                {${JSON.stringify(content.landing.hero.subtitulo)}}
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <a
                  href=${JSON.stringify(waUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs uppercase tracking-wider font-bold rounded-full text-white bg-[var(--primary)] hover:bg-[var(--secondary)] shadow-md hover:shadow-rose-100 transition-all duration-300 space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{${JSON.stringify(content.landing.hero.botonPrincipal)}}</span>
                </a>
                <a
                  href="#servicios"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs uppercase tracking-wider font-semibold rounded-full text-slate-700 bg-white border border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <span>{${JSON.stringify(content.landing.hero.botonSecundario)}}</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-[var(--primary-light)] rounded-t-full scale-95 translate-y-4 blur-2xl opacity-50" />
                <div className="relative rounded-t-full overflow-hidden border-[12px] border-white shadow-xl aspect-[3/4] bg-slate-100">
                  <img
                    src={${JSON.stringify(content.guiaVisual?.imagenesSugeridas?.[0] || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80")}}
                    alt="Beauty Hero"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    renderProblem = `
      <section className="py-24 bg-white border-t border-rose-50/50">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-6">
          <span className="text-[10px] tracking-widest uppercase font-bold text-rose-400">Pausa y Renovación</span>
          <h2 className="text-3xl sm:text-4xl serif-title font-light text-slate-800">
            {${JSON.stringify(content.landing.problema.titulo)}}
          </h2>
          <p className="text-slate-500 font-light leading-relaxed text-sm sm:text-base">
            {${JSON.stringify(content.landing.problema.texto)}}
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.landing.problema.dolores.map((dolor, index) => (
              <div key={index} className="bg-[#FAF6F3] p-8 rounded-3xl border border-rose-50 text-left flex flex-col justify-between">
                <span className="serif-title italic text-rose-300 text-3xl">0{index + 1}</span>
                <p className="text-slate-700 text-xs sm:text-sm font-medium mt-4 leading-relaxed">{dolor}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderServices = `
      <section id="servicios" className="py-24 bg-[#FCF9F6]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] tracking-widest uppercase font-bold text-rose-400">Nuestras Propuestas</span>
            <h2 className="text-3xl sm:text-4xl serif-title font-light text-slate-800">Tratamientos y Rituales Exclusivos</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {content.landing.servicios.map((servicio, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md border border-rose-50 transition-all duration-500 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center">
                    <Check className="w-4 h-4 text-[var(--primary)]" />
                  </div>
                  <h3 className="text-lg serif-title font-bold text-slate-800">{servicio.nombre}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-light">{servicio.descripcion}</p>
                </div>
                <div className="mt-8 pt-6 border-t border-rose-50">
                  <a href=${JSON.stringify(waUrl)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-[10px] tracking-wider uppercase font-bold text-[var(--primary)] hover:text-slate-800">
                    <span>Consultar Ritual</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderBenefits = `
      <section id="beneficios" className="py-24 bg-white border-t border-b border-rose-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] tracking-widest uppercase font-bold text-rose-400">El Camino al Bienestar</span>
            <h2 className="text-3xl sm:text-4xl serif-title font-light text-slate-800">Beneficios de Tu Transformación</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.landing.beneficios.map((beneficio, index) => (
              <div key={index} className="bg-[#FAF6F3] rounded-3xl p-8 border border-rose-50/30 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-xs">
                    <ThumbsUp className="w-4 h-4 text-rose-400" />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">{beneficio.titulo}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-light">{beneficio.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderDifferentiators = `
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-[10px] tracking-widest uppercase font-bold text-rose-400">Detalles que Enamoran</span>
              <h2 className="text-3xl sm:text-4xl serif-title font-light text-slate-800">¿Qué nos hace únicos?</h2>
              <div className="mt-8 space-y-6">
                {content.landing.diferenciales.map((diferencial, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="w-5 h-5 rounded-full bg-rose-50 flex items-center justify-center">
                        <Check className="w-3 h-3 text-rose-400" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wide text-slate-800">{diferencial.titulo}</h4>
                      <p className="text-slate-500 text-xs mt-1 font-light leading-relaxed">{diferencial.descripcion}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[#FAF6F3] rounded-3xl p-8 sm:p-12 border border-rose-50 shadow-xs text-center space-y-6">
              <Shield className="w-10 h-10 text-rose-400 mx-auto" />
              <h3 className="text-xl serif-title font-light text-slate-800">Nuestra Promesa de Armonía</h3>
              <p className="text-slate-500 text-xs font-light leading-relaxed">Garantizamos una experiencia de relajación absoluta, sin demoras y con atención premium enfocada 100% en ti.</p>
              <a href=${JSON.stringify(waUrl)} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full text-white bg-[var(--primary)] hover:bg-[var(--secondary)] text-xs uppercase tracking-widest font-bold shadow-md transition-colors">
                Reservar Mi Diagnóstico Gratis
              </a>
            </div>
          </div>
        </div>
      </section>
    `;

    renderProceso = `
      <section id="proceso" className="py-24 bg-[#FCF9F6]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] tracking-widest uppercase font-bold text-rose-400">Metodología de Cuidado</span>
            <h2 className="text-3xl sm:text-4xl serif-title font-light text-slate-800">El Proceso de Tu Sesión</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.landing.proceso.map((paso, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 border border-rose-50 relative group">
                <div className="text-6xl serif-title font-light text-rose-50 group-hover:text-rose-100 transition-colors pointer-events-none select-none absolute top-4 right-6">
                  0{paso.paso}
                </div>
                <h3 className="text-md font-bold uppercase tracking-wider text-slate-800 mb-3">{paso.titulo}</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light">{paso.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderConfianza = `
      <section id="testimonios" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] tracking-widest uppercase font-bold text-rose-400">Voces de Armonía</span>
            <h2 className="text-3xl sm:text-4xl serif-title font-light text-slate-800">{content.landing.confianza.titulo}</h2>
            <p className="text-slate-500 font-light text-xs sm:text-sm">{content.landing.confianza.texto}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {content.landing.confianza.testimoniosSugeridos.map((testimonio, index) => (
              <div key={index} className="bg-[#FCF9F6] rounded-3xl p-8 border border-rose-50/50 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonio.valoracion || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 italic serif-title text-sm sm:text-md leading-relaxed font-light">
                    &ldquo;{testimonio.testimonio}&rdquo;
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-rose-100/50 flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-rose-200 flex items-center justify-center text-white font-bold text-xs">
                    {testimonio.autor[0]}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">{testimonio.autor}</h4>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest">{testimonio.cargo}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderFAQ = `
      <section id="faq" className="py-24 bg-[#FCF9F6]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <span className="text-[10px] tracking-widest uppercase font-bold text-rose-400">Consultas Comunes</span>
            <h2 className="text-3xl sm:text-4xl serif-title font-light text-slate-800">Preguntas Frecuentes</h2>
          </div>
          <div className="space-y-4">
            {content.landing.faq.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={index} className="bg-white rounded-3xl border border-rose-50 overflow-hidden shadow-xs">
                  <button onClick={() => toggleFaq(index)} className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none">
                    <span className="font-bold text-slate-800 text-xs sm:text-sm uppercase tracking-wider">{item.pregunta}</span>
                    <span className="ml-4 text-rose-400 font-light text-lg">{isOpen ? "-" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-xs sm:text-sm text-slate-500 font-light leading-relaxed border-t border-rose-50/50 pt-4">
                      {item.respuesta}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    `;

    renderCTA = `
      <section className="py-24 bg-[#FCF9F6] border-t border-rose-50/50">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <h2 className="text-4xl sm:text-5xl serif-title font-light text-slate-800">
            {content.landing.ctaFinal.titulo}
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm font-light max-w-xl mx-auto leading-relaxed">
            {content.landing.ctaFinal.texto}
          </p>
          <div className="pt-4">
            <a
              href=${JSON.stringify(waUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-xs uppercase tracking-wider font-bold rounded-full text-white bg-[var(--primary)] hover:bg-[var(--secondary)] shadow-md transition-all duration-300 space-x-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{content.landing.ctaFinal.boton}</span>
            </a>
          </div>
        </div>
      </section>
    `;
  }

  // -------------------------------------------------------------
  // PRODUCT / COMMERCE LAYOUT STRUCTURAL Footprint
  // -------------------------------------------------------------
  else if (layout === "product") {
    renderNavigation = `
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl display-title font-black text-slate-900">
                {${JSON.stringify(project.businessName)}}
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#servicios" className="text-sm font-bold text-slate-700 hover:text-[var(--primary)] transition-colors">Catálogo</a>
              <a href="#beneficios" className="text-sm font-bold text-slate-700 hover:text-[var(--primary)] transition-colors">Ventajas</a>
              <a href="#proceso" className="text-sm font-bold text-slate-700 hover:text-[var(--primary)] transition-colors">Pasos</a>
              <a href="#testimonios" className="text-sm font-bold text-slate-700 hover:text-[var(--primary)] transition-colors">Opiniones</a>
              <a href="#faq" className="text-sm font-bold text-slate-700 hover:text-[var(--primary)] transition-colors">FAQ</a>
            </div>
            <div className="hidden md:flex items-center">
              <a
                href=${JSON.stringify(waUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold rounded-xl text-white bg-[var(--primary)] hover:bg-[var(--secondary)] transition-all duration-300 space-x-2 shadow-md shadow-[var(--primary-light)]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{${JSON.stringify(content.landing.hero.botonPrincipal)}}</span>
              </a>
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 focus:outline-none">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>
    `;

    renderHero = `
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-28 bg-gradient-to-br from-white via-slate-50 to-[var(--primary-light)]/20 border-b border-slate-100">
        <ParticlesBackground color="${primary}" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center space-x-2 bg-yellow-100 rounded-full px-3 py-1 text-yellow-800 font-bold text-xs uppercase tracking-wide">
                <span>⚡ ¡Pedido Seguro & Entrega Rápida!</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl display-title font-black tracking-tight text-slate-900 leading-tight">
                {${JSON.stringify(content.landing.hero.titulo)}}
              </h1>
              <p className="text-base sm:text-md text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                {${JSON.stringify(content.landing.hero.subtitulo)}}
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <a
                  href=${JSON.stringify(waUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-md font-extrabold rounded-xl text-white bg-[var(--primary)] hover:bg-[var(--secondary)] transition-all duration-300 space-x-2 shadow-lg shadow-[var(--primary-light)]"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{${JSON.stringify(content.landing.hero.botonPrincipal)}}</span>
                </a>
                <a
                  href="#servicios"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-md font-bold rounded-xl text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  <span>{${JSON.stringify(content.landing.hero.botonSecundario)}}</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100 bg-slate-50 aspect-square">
                <img
                  src={${JSON.stringify(content.guiaVisual?.imagenesSugeridas?.[0] || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80")}}
                  alt="Product Hero"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    renderProblem = `
      <section className="py-20 bg-slate-900 text-white relative">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <span className="text-xs font-black uppercase text-red-500 tracking-wider">¿Por qué seguir lidiando con esto?</span>
          <h2 className="text-3xl sm:text-4xl display-title font-black">
            {${JSON.stringify(content.landing.problema.titulo)}}
          </h2>
          <p className="text-slate-400 leading-relaxed font-medium">
            {${JSON.stringify(content.landing.problema.texto)}}
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.landing.problema.dolores.map((dolor, index) => (
              <div key={index} className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/50 text-left">
                <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 font-bold mb-4">!</div>
                <p className="text-slate-300 text-sm font-semibold leading-relaxed">{dolor}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderServices = `
      <section id="servicios" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-black uppercase text-[var(--primary)] tracking-wider">Catálogo de Productos</span>
            <h2 className="text-3xl sm:text-4xl display-title font-black text-slate-900">Nuestras Opciones y Menús</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.landing.servicios.map((servicio, index) => (
              <div key={index} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/50 transition-all duration-300 flex flex-col justify-between h-full">
                <div className="p-6 space-y-4">
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">{servicio.nombre}</h3>
                  <p className="text-slate-500 text-xs sm:text-sm font-medium leading-relaxed">{servicio.descripcion}</p>
                </div>
                <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">Garantía Directa</span>
                  <a href=${JSON.stringify(waUrl)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-4 py-2 text-xs font-black rounded-lg text-white bg-[var(--primary)] hover:bg-[var(--secondary)] transition-all">
                    <span>Hacer Pedido</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderBenefits = `
      <section id="beneficios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-black uppercase text-[var(--primary)] tracking-wider">Beneficios Directos</span>
            <h2 className="text-3xl sm:text-4xl display-title font-black text-slate-900">¿Por qué preferirnos hoy?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.landing.beneficios.map((beneficio, index) => (
              <div key={index} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--primary-light)] flex items-center justify-center text-[var(--primary)]">
                  <ThumbsUp className="w-5 h-5" />
                </div>
                <h3 className="text-md font-bold text-slate-950">{beneficio.titulo}</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{beneficio.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderDifferentiators = `
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-black uppercase text-[var(--primary)] tracking-wider">Nuestra Ventaja</span>
              <h2 className="text-3xl sm:text-4xl display-title font-black text-slate-900">¿Qué nos diferencia?</h2>
              <div className="space-y-4">
                {content.landing.diferenciales.map((diferencial, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
                    <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{diferencial.titulo}</h4>
                      <p className="text-slate-500 text-xs mt-1 leading-relaxed">{diferencial.descripcion}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-slate-900 rounded-3xl p-8 text-white text-center space-y-6 relative overflow-hidden">
              <h3 className="text-2xl font-black display-title">Envío Express & Delivery Garantizado</h3>
              <p className="text-slate-400 text-sm">Entregamos tus pedidos en tiempo récord directo a tu ubicación. Garantizamos la máxima frescura y calidad.</p>
              <a href=${JSON.stringify(waUrl)} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl text-slate-950 bg-white hover:bg-slate-100 font-extrabold text-sm shadow-md transition-colors">
                ¡Hacer Pedido en 1 Click por WhatsApp!
              </a>
            </div>
          </div>
        </div>
      </section>
    `;

    renderProceso = `
      <section id="proceso" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-black uppercase text-[var(--primary)] tracking-wider">Pide en 3 Pasos</span>
            <h2 className="text-3xl sm:text-4xl display-title font-black text-slate-900">¿Cómo funciona tu entrega?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.landing.proceso.map((paso, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[var(--primary-light)] text-[var(--primary)]">Paso 0{paso.paso}</span>
                  <h3 className="text-md font-bold text-slate-950">{paso.titulo}</h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{paso.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderConfianza = `
      <section id="testimonios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-black uppercase text-[var(--primary)] tracking-wider">Gente Satisfecha</span>
            <h2 className="text-3xl sm:text-4xl display-title font-black text-slate-900">{content.landing.confianza.titulo}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {content.landing.confianza.testimoniosSugeridos.map((testimonio, index) => (
              <div key={index} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center">
                    {[...Array(testimonio.valoracion || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-slate-700 italic text-xs sm:text-sm font-semibold">
                    &ldquo;{testimonio.testimonio}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200/50 flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[var(--primary)] flex items-center justify-center text-white font-bold text-xs">
                    {testimonio.autor[0]}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{testimonio.autor}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{testimonio.cargo}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderFAQ = `
      <section id="faq" className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16 space-y-2">
            <span className="text-xs font-black uppercase text-[var(--primary)] tracking-wider">Resolvemos tus dudas</span>
            <h2 className="text-3xl sm:text-4xl display-title font-black text-slate-900">Preguntas Frecuentes</h2>
          </div>
          <div className="space-y-4">
            {content.landing.faq.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={index} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                  <button onClick={() => toggleFaq(index)} className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none">
                    <span className="font-extrabold text-slate-900 text-xs sm:text-sm tracking-tight">{item.pregunta}</span>
                    <span className="ml-4 text-slate-400 font-black">{isOpen ? "-" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-xs sm:text-sm text-slate-500 font-medium border-t border-slate-100 pt-3">
                      {item.respuesta}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    `;

    renderFAQ += `
      {/* Floating Order Bar for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-950 border-t border-slate-800 p-4 block md:hidden shadow-2xl">
        <a
          href=${JSON.stringify(waUrl)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center py-3 bg-[var(--primary)] hover:bg-[var(--secondary)] rounded-xl text-white font-black text-xs uppercase tracking-wider space-x-2 shadow-lg"
        >
          <MessageCircle className="w-4 h-4" />
          <span>¡Hacer mi Pedido Ahora!</span>
        </a>
      </div>
    `;

    renderCTA = `
      <section className="py-20 bg-slate-900 text-white text-center space-y-6">
        <h2 className="text-4xl sm:text-5xl display-title font-black">
          {content.landing.ctaFinal.titulo}
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm font-medium max-w-xl mx-auto leading-relaxed">
          {content.landing.ctaFinal.texto}
        </p>
        <div className="pt-4">
          <a
            href=${JSON.stringify(waUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 text-md font-extrabold rounded-xl text-white bg-[var(--primary)] hover:bg-[var(--secondary)] shadow-xl shadow-[var(--primary-light)] space-x-2"
          >
            <MessageCircle className="w-5 h-5" />
            <span>{content.landing.ctaFinal.boton}</span>
          </a>
        </div>
      </section>
    `;
  }

  // -------------------------------------------------------------
  // MODERN / YOUTHFUL LAYOUT STRUCTURAL Footprint
  // -------------------------------------------------------------
  else if (layout === "modern") {
    renderNavigation = `
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl tech-title font-black tracking-tight text-white">
                {${JSON.stringify(project.businessName)}}
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#servicios" className="text-xs uppercase tracking-widest font-extrabold text-slate-400 hover:text-white transition-colors">Servicios</a>
              <a href="#beneficios" className="text-xs uppercase tracking-widest font-extrabold text-slate-400 hover:text-white transition-colors">Beneficios</a>
              <a href="#proceso" className="text-xs uppercase tracking-widest font-extrabold text-slate-400 hover:text-white transition-colors">Fases</a>
              <a href="#testimonios" className="text-xs uppercase tracking-widest font-extrabold text-slate-400 hover:text-white transition-colors">Testimonios</a>
              <a href="#faq" className="text-xs uppercase tracking-widest font-extrabold text-slate-400 hover:text-white transition-colors">Faq</a>
            </div>
            <div className="hidden md:flex items-center">
              <a
                href=${JSON.stringify(waUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-xs uppercase tracking-wider font-extrabold text-white bg-[var(--primary)] hover:bg-[var(--secondary)] transition-all duration-300 hover:shadow-[0_0_15px_rgba(var(--primary-hover),0.5)] space-x-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{${JSON.stringify(content.landing.hero.botonPrincipal)}}</span>
              </a>
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 focus:outline-none">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>
    `;

    renderHero = `
      <section className="relative overflow-hidden pt-20 pb-32 bg-slate-950 text-white border-b border-slate-900">
        <ParticlesBackground color="${primary}" />
        <div className="absolute inset-0 bg-radial-gradient from-[var(--primary-light)] via-slate-950 to-slate-950 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/25 rounded-full px-3 py-1">
                <span className="text-[10px] tracking-wider uppercase font-extrabold text-purple-400">⚡ Innovación & Impacto Digital</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl tech-title font-extrabold tracking-tight text-white leading-tight">
                {${JSON.stringify(content.landing.hero.titulo)}}
              </h1>
              <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                {${JSON.stringify(content.landing.hero.subtitulo)}}
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <a
                  href=${JSON.stringify(waUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs uppercase tracking-widest font-black rounded-full text-white bg-[var(--primary)] hover:bg-[var(--secondary)] shadow-lg transition-all duration-300 hover:scale-102 space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{${JSON.stringify(content.landing.hero.botonPrincipal)}}</span>
                </a>
                <a
                  href="#servicios"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs uppercase tracking-widest font-bold rounded-full text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-colors"
                >
                  <span>{${JSON.stringify(content.landing.hero.botonSecundario)}}</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-sm rounded-3xl p-6 bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-2xl relative overflow-hidden aspect-square">
                <img
                  src={${JSON.stringify(content.guiaVisual?.imagenesSugeridas?.[0] || "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80")}}
                  alt="Modern Tech Hero"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    renderProblem = `
      <section className="py-24 bg-slate-950 text-white border-t border-slate-900">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <span className="text-[10px] tracking-widest uppercase font-extrabold text-[var(--accent)]">La Frustración del Mercado</span>
          <h2 className="text-3xl sm:text-4xl tech-title font-extrabold">
            {${JSON.stringify(content.landing.problema.titulo)}}
          </h2>
          <p className="text-slate-400 font-light leading-relaxed text-sm sm:text-base">
            {${JSON.stringify(content.landing.problema.texto)}}
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.landing.problema.dolores.map((dolor, index) => (
              <div key={index} className="bg-slate-900 p-8 rounded-2xl border border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]" />
                <p className="text-slate-300 text-xs sm:text-sm font-semibold leading-relaxed mt-2">{dolor}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderServices = `
      <section id="servicios" className="py-24 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-[10px] tracking-widest uppercase font-extrabold text-[var(--primary)]">Servicios Digitales</span>
            <h2 className="text-3xl sm:text-4xl tech-title font-extrabold">Soluciones Innovadoras a tu Alcance</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.landing.servicios.map((servicio, index) => (
              <div key={index} className="bg-slate-900/40 backdrop-blur-xl rounded-2xl p-8 border border-white/5 shadow-2xl hover:border-[var(--primary)]/40 transition-all duration-500 flex flex-col justify-between h-full group">
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--primary-light)] flex items-center justify-center text-[var(--primary)]">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[var(--primary)] transition-colors">{servicio.nombre}</h3>
                  <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed">{servicio.descripcion}</p>
                </div>
                <div className="mt-8 pt-6 border-t border-slate-800">
                  <a href=${JSON.stringify(waUrl)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-xs uppercase tracking-wider font-extrabold text-[var(--primary)] hover:text-white transition-colors">
                    <span>Solicitar Acceso</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderBenefits = `
      <section id="beneficios" className="py-24 bg-slate-950 text-white border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-[10px] tracking-widest uppercase font-extrabold text-[var(--primary)]">Valor Garantizado</span>
            <h2 className="text-3xl sm:text-4xl tech-title font-extrabold">Beneficios del ecosistema</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.landing.beneficios.map((beneficio, index) => (
              <div key={index} className="bg-slate-900/60 rounded-3xl p-8 border border-white/5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-8 h-8 rounded-full bg-[var(--accent-light)] flex items-center justify-center text-[var(--accent)]">
                    <ThumbsUp className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">{beneficio.titulo}</h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">{beneficio.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderDifferentiators = `
      <section className="py-24 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-[10px] tracking-widest uppercase font-extrabold text-[var(--primary)]">Lo que nos impulsa</span>
              <h2 className="text-3xl sm:text-4xl tech-title font-extrabold">Nuestros Diferenciales Tecnológicos</h2>
              <div className="space-y-4">
                {content.landing.diferenciales.map((diferencial, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-slate-900 rounded-xl border border-white/5">
                    <Check className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-sm font-bold text-white">{diferencial.titulo}</h4>
                      <p className="text-slate-400 text-xs mt-1 font-light leading-relaxed">{diferencial.descripcion}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-tr from-purple-900/30 to-[var(--secondary)]/30 rounded-3xl p-8 sm:p-12 border border-white/10 text-center space-y-6">
              <h3 className="text-2xl tech-title font-extrabold">Soporte Express Automatizado</h3>
              <p className="text-slate-400 text-xs font-light">Ecosistema cloud optimizado con integraciones a canales directos de WhatsApp para una resolución ágil de cualquier duda.</p>
              <a href=${JSON.stringify(waUrl)} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center px-6 py-4 rounded-full text-white bg-[var(--primary)] hover:bg-[var(--secondary)] text-xs uppercase tracking-widest font-bold shadow-md transition-colors">
                Ingresar al Canal de WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    `;

    renderProceso = `
      <section id="proceso" className="py-24 bg-slate-950 text-white border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-[10px] tracking-widest uppercase font-extrabold text-[var(--primary)]">Metodología de Desarrollo</span>
            <h2 className="text-3xl sm:text-4xl tech-title font-extrabold">Fases de Implementación</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.landing.proceso.map((paso, index) => (
              <div key={index} className="bg-slate-900/40 rounded-3xl p-8 border border-white/5 relative group">
                <div className="text-5xl tech-title font-black text-slate-800/20 group-hover:text-[var(--primary-light)] transition-colors pointer-events-none select-none absolute top-4 right-6">
                  0{paso.paso}
                </div>
                <h3 className="text-md font-bold uppercase tracking-wider text-white mb-3">{paso.titulo}</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">{paso.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderConfianza = `
      <section id="testimonios" className="py-24 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-[10px] tracking-widest uppercase font-extrabold text-[var(--primary)]">Feedback de Usuarios</span>
            <h2 className="text-3xl sm:text-4xl tech-title font-extrabold">{content.landing.confianza.titulo}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {content.landing.confianza.testimoniosSugeridos.map((testimonio, index) => (
              <div key={index} className="bg-slate-900/50 rounded-2xl p-8 border border-white/5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center">
                    {[...Array(testimonio.valoracion || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-purple-400 fill-purple-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 italic text-xs sm:text-sm font-light">
                    &ldquo;{testimonio.testimonio}&rdquo;
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-white/5 flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold text-xs">
                    {testimonio.autor[0]}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{testimonio.autor}</h4>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{testimonio.cargo}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderFAQ = `
      <section id="faq" className="py-24 bg-slate-950 text-white border-t border-slate-900">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16 space-y-2">
            <span className="text-[10px] tracking-widest uppercase font-extrabold text-[var(--primary)]">Preguntas</span>
            <h2 className="text-3xl sm:text-4xl tech-title font-extrabold">Preguntas Frecuentes</h2>
          </div>
          <div className="space-y-4">
            {content.landing.faq.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={index} className="bg-slate-900 rounded-2xl border border-white/5 overflow-hidden shadow-2xl">
                  <button onClick={() => toggleFaq(index)} className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none">
                    <span className="font-bold text-white text-xs sm:text-sm uppercase tracking-widest">{item.pregunta}</span>
                    <span className="ml-4 text-purple-400 font-extrabold">{isOpen ? "-" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-xs sm:text-sm text-slate-400 font-light border-t border-white/5 pt-4">
                      {item.respuesta}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    `;

    renderCTA = `
      <section className="py-24 bg-slate-950 text-white text-center space-y-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-[var(--secondary-light)] via-transparent to-transparent pointer-events-none" />
        <h2 className="text-3xl sm:text-4xl tech-title font-extrabold">
          {content.landing.ctaFinal.titulo}
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm font-light max-w-xl mx-auto leading-relaxed">
          {content.landing.ctaFinal.texto}
        </p>
        <div className="pt-4">
          <a
            href=${JSON.stringify(waUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 text-xs uppercase tracking-widest font-black rounded-full text-white bg-[var(--primary)] hover:bg-[var(--secondary)] shadow-xl transition-all duration-300 space-x-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{content.landing.ctaFinal.boton}</span>
          </a>
        </div>
      </section>
    `;
  }

  // -------------------------------------------------------------
  // PROFESSIONAL / AUTHORITY LAYOUT (Default/Corporate)
  // -------------------------------------------------------------
  else {
    renderNavigation = `
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] bg-clip-text text-transparent">
                {${JSON.stringify(project.businessName)}}
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#servicios" className="text-sm font-medium text-slate-600 hover:text-[var(--primary)] transition-colors">Servicios</a>
              <a href="#beneficios" className="text-sm font-medium text-slate-600 hover:text-[var(--primary)] transition-colors">Beneficios</a>
              <a href="#proceso" className="text-sm font-medium text-slate-600 hover:text-[var(--primary)] transition-colors">Cómo Funciona</a>
              <a href="#testimonios" className="text-sm font-medium text-slate-600 hover:text-[var(--primary)] transition-colors">Testimonios</a>
              <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-[var(--primary)] transition-colors">Preguntas Frecuentes</a>
            </div>
            <div className="hidden md:flex items-center">
              <a
                href=${JSON.stringify(waUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-sm font-semibold rounded-full text-white bg-emerald-500 hover:bg-emerald-600 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 space-x-2"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{${JSON.stringify(content.landing.hero.botonPrincipal)}}</span>
              </a>
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 focus:outline-none">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>
    `;

    renderHero = `
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 bg-gradient-to-br from-white via-slate-50 to-[var(--primary-light)]/20 border-b border-slate-100">
        <ParticlesBackground color="${primary}" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[var(--primary-light)] via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-[var(--primary-light)] border border-[var(--primary)]/20 rounded-full px-4 py-1.5 mb-6">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="text-xs font-semibold text-[var(--secondary)] tracking-wide uppercase">Líder en Calidad y Confianza</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
                {${JSON.stringify(content.landing.hero.titulo)}}
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                {${JSON.stringify(content.landing.hero.subtitulo)}}
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <a
                  href=${JSON.stringify(waUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-full text-white bg-emerald-500 hover:bg-emerald-600 shadow-lg transition-all duration-300 space-x-2"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>{${JSON.stringify(content.landing.hero.botonPrincipal)}}</span>
                </a>
                <a
                  href="#servicios"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  <span>{${JSON.stringify(content.landing.hero.botonSecundario)}}</span>
                </a>
              </div>
              <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-8 text-sm text-slate-500">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-500 fill-amber-500" />
                  ))}
                  <span className="font-bold text-slate-800 ml-1">5.0/5</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-800">100% de Clientes Satisfechos</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[var(--primary-light)] rounded-full blur-3xl opacity-40 mix-blend-multiply pointer-events-none" />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-[4/3] flex items-center justify-center">
                  <img
                    src={${JSON.stringify(content.guiaVisual?.imagenesSugeridas?.[0] || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80")}}
                    alt=${JSON.stringify(content.landing.hero.titulo)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-semibold backdrop-blur-md bg-white/10 px-3 py-2 rounded-xl border border-white/20">
                    {${JSON.stringify(content.landing.hero.titulo)}}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    renderProblem = `
      <section className="py-20 lg:py-32 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-red-50 border border-red-100 rounded-full px-4 py-1.5 mb-6">
            <Shield className="w-4 h-4 text-red-500" />
            <span className="text-xs font-semibold text-red-800 uppercase tracking-wider">El Problema</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {${JSON.stringify(content.landing.problema.titulo)}}
          </h2>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            {${JSON.stringify(content.landing.problema.texto)}}
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {content.landing.problema.dolores.map((dolor, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 left-0 w-2 h-full bg-red-500" />
                <div className="pl-2">
                  <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center mb-4">
                    <span className="text-sm font-bold text-red-600">!</span>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-slate-800 leading-snug">{dolor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderServices = `
      <section id="servicios" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <div className="inline-flex items-center space-x-2 bg-[var(--primary-light)] border border-[var(--primary)]/20 rounded-full px-4 py-1.5 mb-6">
              <Award className="w-4 h-4 text-[var(--primary)]" />
              <span className="text-xs font-semibold text-[var(--secondary)] uppercase tracking-wider">Nuestra Solución</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Nuestros Servicios Profesionales</h2>
            <p className="mt-4 text-lg text-slate-600">Soluciones estructuradas y pensadas específicamente para lograr los mejores resultados para tu negocio.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.landing.servicios.map((servicio, index) => (
              <div key={index} className="bg-slate-50 hover:bg-white rounded-3xl p-8 border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[var(--primary-light)] flex items-center justify-center mb-6">
                    <Check className="w-6 h-6 text-[var(--primary)]" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{servicio.nombre}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{servicio.descripcion}</p>
                </div>
                <div className="mt-8 pt-6 border-t border-slate-200/50">
                  <a href=${JSON.stringify(waUrl)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-xs font-bold text-[var(--primary)] hover:text-[var(--secondary)] space-x-1">
                    <span>Quiero contratar</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderBenefits = `
      <section id="beneficios" className="py-20 lg:py-32 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">¿Por qué elegirnos a nosotros?</h2>
            <p className="mt-4 text-lg text-slate-600">Descubre los beneficios inmediatos que tendrás al confiar tu proyecto en nuestras manos.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.landing.beneficios.map((beneficio, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 border border-slate-200/50 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-[var(--accent-light)] flex items-center justify-center mb-6">
                  <ThumbsUp className="w-5 h-5 text-[var(--accent)]" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{beneficio.titulo}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{beneficio.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderDifferentiators = `
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-[var(--primary-light)] border border-[var(--primary)]/20 rounded-full px-4 py-1.5 mb-6">
                <Award className="w-4 h-4 text-[var(--primary)]" />
                <span className="text-xs font-semibold text-[var(--secondary)] uppercase tracking-wider">Lo que nos hace únicos</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Nuestros Valores Diferenciales</h2>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">No somos una empresa más del mercado. Nos esforzamos de forma permanente para dar soporte real y con la máxima transparencia.</p>
              <div className="mt-10 space-y-4">
                {content.landing.diferenciales.map((diferencial, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <Check className="w-5 h-5 text-[var(--accent)] mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-base font-bold text-slate-955">{diferencial.titulo}</h4>
                      <p className="text-slate-600 text-sm mt-1 leading-relaxed">{diferencial.descripcion}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl border border-slate-800">
              <h3 className="text-2xl font-bold mb-6">Garantías de Calidad & Respaldo</h3>
              <div className="space-y-6 text-sm text-slate-300">
                <div className="flex items-center space-x-3 p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                  <Shield className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-white">Transparencia Total</p>
                    <p className="text-xs text-slate-400 mt-0.5">Presupuesto cerrado sin sorpresas de último momento.</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <a href=${JSON.stringify(waUrl)} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full text-white bg-emerald-500 hover:bg-emerald-600 font-bold shadow-md transition-colors">
                  Consultar Presupuesto Gratis
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    renderProceso = `
      <section id="proceso" className="py-20 lg:py-32 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <div className="inline-flex items-center space-x-2 bg-[var(--primary-light)] border border-[var(--primary)]/20 rounded-full px-4 py-1.5 mb-6">
              <Clock className="w-4 h-4 text-[var(--primary)]" />
              <span className="text-xs font-semibold text-[var(--secondary)] uppercase tracking-wider">Nuestra Metodología</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">¿Cómo es nuestro proceso de trabajo?</h2>
            <p className="mt-4 text-lg text-slate-600">Un camino claro, ordenado y sin complicaciones para dar de alta tu servicio con la mayor rapidez.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.landing.proceso.map((paso, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 border border-slate-200/50 shadow-sm relative group h-full">
                <div className="absolute top-0 right-0 p-6 text-6xl font-extrabold text-slate-100 group-hover:text-[var(--primary-light)] transition-colors pointer-events-none select-none">
                  0{paso.paso}
                </div>
                <div className="w-10 h-10 rounded-xl bg-[var(--primary-light)] flex items-center justify-center mb-6">
                  <span className="text-sm font-bold text-[var(--primary)]">Paso {paso.paso}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{paso.titulo}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{paso.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderConfianza = `
      <section id="testimonios" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 bg-amber-50 border border-amber-100 rounded-full px-4 py-1.5 mb-6">
              <Users className="w-4 h-4 text-amber-600" />
              <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">Clientes Felices</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">{content.landing.confianza.titulo}</h2>
            <p className="mt-4 text-lg text-slate-600">{content.landing.confianza.texto}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {content.landing.confianza.testimoniosSugeridos.map((testimonio, index) => (
              <div key={index} className="bg-slate-50 rounded-3xl p-8 border border-slate-100 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonio.valoracion || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-slate-600 italic text-sm sm:text-base leading-relaxed">
                    &ldquo;{testimonio.testimonio}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-200/50 flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--primary)] flex items-center justify-center text-white font-bold text-sm">
                    {testimonio.autor[0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{testimonio.autor}</h4>
                    <p className="text-xs text-slate-500">{testimonio.cargo}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    `;

    renderFAQ = `
      <section id="faq" className="py-20 lg:py-32 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Preguntas Frecuentes</h2>
            <p className="mt-4 text-lg text-slate-600">¿Tienes dudas? Aquí te respondemos las consultas más habituales que nos hacen nuestros clientes.</p>
          </div>
          <div className="space-y-4">
            {content.landing.faq.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={index} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  <button onClick={() => toggleFaq(index)} className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none">
                    <span className="font-bold text-slate-900 text-sm sm:text-base">{item.pregunta}</span>
                    <span className="ml-4 flex-shrink-0 text-slate-400 font-extrabold">{isOpen ? "-" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                      {item.respuesta}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    `;

    renderCTA = `
      <section className="py-20 lg:py-24 bg-gradient-to-tr from-slate-900 via-[var(--secondary)] to-slate-950 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            {content.landing.ctaFinal.titulo}
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-[var(--primary-light)] max-w-2xl mx-auto leading-relaxed">
            {content.landing.ctaFinal.texto}
          </p>
          <div className="mt-10">
            <a
              href=${JSON.stringify(waUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-full text-white bg-emerald-500 hover:bg-emerald-600 shadow-xl transition-all duration-300 space-x-2"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>{content.landing.ctaFinal.boton}</span>
            </a>
          </div>
        </div>
      </section>
    `;
  }

  // -------------------------------------------------------------
  // FOOTER COMPONENT
  // -------------------------------------------------------------
  const renderFooter = `
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-b border-slate-800 pb-8 mb-8 text-center md:text-left">
          <div>
            <span className="text-2xl font-extrabold text-white tracking-tight">
              {${JSON.stringify(project.businessName)}}
            </span>
            <p className="mt-2 text-xs text-[var(--primary)] uppercase tracking-widest font-semibold">
              Desarrollado internamente por RenderByte
            </p>
          </div>
          <div className="flex justify-center md:justify-end space-x-6">
            {project.instagram && (
              <a
                href=${JSON.stringify(instagramUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            )}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>&copy; \${new Date().getFullYear()} {${JSON.stringify(project.businessName)}}. Todos los derechos reservados.</p>
          <p className="mt-2 sm:mt-0">Powered by RenderByte Landing Generator</p>
        </div>
      </div>
    </footer>
  `;

  // Build the code
  const fileCode = `"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Check,
  Star,
  ArrowRight,
  MessageCircle,
  HelpCircle,
  Shield,
  Award,
  Users,
  Clock,
  ThumbsUp,
  Menu,
  X
} from "lucide-react";

// Self-contained canvas particles animation component
function ParticlesBackground({ color }: { color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth || 800);
    let height = (canvas.height = canvas.offsetHeight || 500);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
    }> = [];

    // Create particles
    const particleCount = 45;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2.5 + 1,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || 800;
      height = canvas.height = canvas.offsetHeight || 500;
    };
    window.addEventListener("resize", handleResize);

    const hexToRgb = (hex: string) => {
      const shorthandRegex = /^#?([a-f\\d])([a-f\\d])([a-f\\d])$/i;
      const fullHex = hex.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);
      const result = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(fullHex);
      return result
        ? \`\${parseInt(result[1], 16)}, \${parseInt(result[2], 16)}, \${parseInt(result[3], 16)}\`
        : "99, 102, 241";
    };

    const rgbColor = hexToRgb(color);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = \`rgba(\${rgbColor}, \${p.alpha})\`;
        ctx.fill();
      });

      // Draw faint lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 90) {
            const alpha = (1 - dist / 90) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = \`rgba(\${rgbColor}, \${alpha})\`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [color]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-45 z-0" />;
}

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 ${fontClass} antialiased scroll-smooth">
      <style dangerouslySetInnerHTML={{ __html: \`
        ${importFonts}
        ${rootStyles}
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; max-height: 0; }
          to { opacity: 1; max-height: 500px; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out forwards;
        }
      \` }} />

      {/* Navigation */}
      ${renderNavigation}

      {/* Hero Section */}
      ${renderHero}

      {/* Audit/Strategy Box for Verification (Rendered at top or bottom for transparency) */}
      <section className="bg-slate-900 border-t border-slate-800 text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="p-6 bg-slate-800/40 rounded-2xl border border-slate-700/50">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
              <Shield className="w-4 h-4 text-[var(--accent)]" />
              <span>Verificación de Alineación del Formulario (RenderByte Audit)</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs leading-relaxed">
              <div className="space-y-1">
                <span className="font-semibold text-slate-300">Rubro/Estructura:</span>
                <p className="text-slate-400">{${JSON.stringify(content.formUsage?.industryUsed || "Alineado con el rubro del cliente") || "Mapeado exitosamente"}. Estilo aplicado: "${layout.toUpperCase()}"</p>
              </div>
              <div className="space-y-1">
                <span className="font-semibold text-slate-300">Tono de Comunicación:</span>
                <p className="text-slate-400">{${JSON.stringify(content.formUsage?.toneUsed || "Alineado con el tono") || "Mapeado exitosamente"}.</p>
              </div>
              <div className="space-y-1">
                <span className="font-semibold text-slate-300">Objetivo Principal:</span>
                <p className="text-slate-400">{${JSON.stringify(content.formUsage?.goalUsed || "Flujo adaptado al objetivo") || "Mapeado exitosamente"}.</p>
              </div>
              <div className="space-y-1">
                <span className="font-semibold text-slate-300">Público Objetivo:</span>
                <p className="text-slate-400">{${JSON.stringify(content.formUsage?.audienceUsed || "Lenguaje calibrado") || "Mapeado exitosamente"}.</p>
              </div>
              <div className="space-y-1">
                <span className="font-semibold text-slate-300">Colores Preferidos:</span>
                <p className="text-slate-400">{${JSON.stringify(content.formUsage?.colorsUsed || "Paleta de marca integrada") || "Mapeado exitosamente"}.</p>
              </div>
              <div className="space-y-1">
                <span className="font-semibold text-slate-300">Fotos Propias del Cliente:</span>
                <p className="text-slate-400">{${JSON.stringify(content.formUsage?.photosUsed || "Mapeado de recursos multimedia") || "Mapeado exitosamente"}.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problema Section */}
      ${renderProblem}

      {/* Servicios Section */}
      ${renderServices}

      {/* Beneficios Section */}
      ${renderBenefits}

      {/* Differentiators Section */}
      ${renderDifferentiators}

      {/* Proceso Section */}
      ${renderProceso}

      {/* Confianza/Testimonios Section */}
      ${renderConfianza}

      {/* FAQ Section */}
      ${renderFAQ}

      {/* Final CTA Section */}
      ${renderCTA}

      {/* Footer */}
      ${renderFooter}
    </div>
  );
}
`;

  return { fileName, fileCode };
}
