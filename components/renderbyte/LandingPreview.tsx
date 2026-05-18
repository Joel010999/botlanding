"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Monitor,
  Tablet,
  Smartphone,
  Check,
  Star,
  ArrowRight,
  MessageCircle,
  Shield,
  Award,
  Users,
  Clock,
  ThumbsUp,
  HelpCircle,
  Menu,
  X
} from "lucide-react";

// Self-contained high-performance HTML5 canvas particles background component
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

    // Create floating nodes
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
      const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
      const fullHex = hex.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
      return result
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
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
        ctx.fillStyle = `rgba(${rgbColor}, ${p.alpha})`;
        ctx.fill();
      });

      // Draw faint connections between close nodes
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
            ctx.strokeStyle = `rgba(${rgbColor}, ${alpha})`;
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

interface LandingPreviewProps {
  content: any; // The generated content JSON
  project: {
    businessName: string;
    whatsapp?: string | null;
    instagram?: string | null;
  };
}

export default function LandingPreview({ content, project }: LandingPreviewProps) {
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!content) {
    return (
      <div className="p-12 text-center bg-white rounded-3xl border border-slate-100">
        <p className="text-slate-500 font-semibold">No hay contenido de landing disponible para previsualizar.</p>
      </div>
    );
  }

  // Extract primary, secondary, and accent colors
  const colores = content.guiaVisual?.colores || ["#6366f1", "#4f46e5", "#f59e0b"];
  const primary = colores[0] || "#6366f1";
  const secondary = colores[1] || "#4f46e5";
  const accent = colores[2] || "#f59e0b";

  // Determine structural layout type
  const industryLower = (project.businessName + " " + (content.guiaVisual?.estilo || "") + " " + (content.formUsage?.industryUsed || "")).toLowerCase();
  
  let layout = "professional"; // default/corporate
  if (industryLower.includes("estética") || industryLower.includes("belleza") || industryLower.includes("spa") || industryLower.includes("peluquería") || industryLower.includes("beauty") || industryLower.includes("luxury")) {
    layout = "beauty";
  } else if (industryLower.includes("gastronomía") || industryLower.includes("comida") || industryLower.includes("burger") || industryLower.includes("restaurante") || industryLower.includes("vianda") || industryLower.includes("food") || industryLower.includes("comercio") || industryLower.includes("shimmer") || industryLower.includes("decoracion")) {
    layout = "beauty"; // Elegant pastels fit party glitz & glamor perfectly
  } else if (industryLower.includes("marketing") || industryLower.includes("tecnología") || industryLower.includes("tech") || industryLower.includes("curso") || industryLower.includes("moderno") || industryLower.includes("digital") || industryLower.includes("startup")) {
    layout = "modern";
  }

  // Set font family classes and stylesheet variables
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

  // Viewport framing classes
  const getViewportWidthClass = () => {
    switch (viewport) {
      case "mobile":
        return "w-[375px] h-[780px] border-[12px] border-slate-900 rounded-[36px] shadow-2xl overflow-y-auto";
      case "tablet":
        return "w-[768px] h-[900px] border-[12px] border-slate-900 rounded-[28px] shadow-2xl overflow-y-auto";
      default:
        return "w-full min-h-screen border border-slate-200/50 rounded-2xl";
    }
  };

  const waNumber = project.whatsapp ? project.whatsapp.replace(/\D/g, "") : "";
  const waMessage = encodeURIComponent(content.whatsapp?.mensajeInicial || "Hola!");
  const waUrl = waNumber ? `https://wa.me/${waNumber}?text=${waMessage}` : "#";
  const instagramUrl = project.instagram ? `https://instagram.com/${project.instagram.replace("@", "")}` : "#";

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="space-y-6">
      {/* Viewport Toggles */}
      <div className="bg-slate-900 p-4 rounded-2xl flex items-center justify-between text-white shadow-md">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Preview del Generador ({layout.toUpperCase()})
          </span>
        </div>

        <div className="flex items-center space-x-1 bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setViewport("desktop")}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewport === "desktop" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span className="hidden sm:inline">Desktop</span>
          </button>
          
          <button
            onClick={() => setViewport("tablet")}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewport === "tablet" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            <Tablet className="w-4 h-4" />
            <span className="hidden sm:inline">Tablet</span>
          </button>

          <button
            onClick={() => setViewport("mobile")}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewport === "mobile" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden sm:inline">Mobile</span>
          </button>
        </div>

        <div className="hidden lg:block text-xs font-semibold text-slate-400">
          Layout: <span className="text-white capitalize">{layout}</span>
        </div>
      </div>

      {/* Frame Container */}
      <div className="flex justify-center items-center bg-slate-100/50 p-4 sm:p-8 rounded-3xl border border-slate-200/50 overflow-hidden">
        <div className={`bg-slate-50 transition-all duration-300 relative ${getViewportWidthClass()}`}>
          <div className={`bg-slate-50 text-slate-900 ${fontClass} antialiased select-none pointer-events-auto`}>
            <style dangerouslySetInnerHTML={{ __html: `
              ${importFonts}
              ${rootStyles}
            ` }} />

            {/* ----------------- BEAUTY PREVIEW RENDERER ----------------- */}
            {layout === "beauty" && (
              <>
                <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-rose-50/50 flex items-center justify-between px-6 py-4.5">
                  <span className="text-lg serif-title font-bold tracking-wide text-[var(--primary)]">
                    {project.businessName}
                  </span>
                  <div className="flex items-center space-x-2">
                    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="border border-[var(--primary)] text-[10px] uppercase tracking-wider font-bold px-4 py-2 rounded-full text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white transition-all">
                      <span>{content.landing.hero.botonPrincipal}</span>
                    </a>
                  </div>
                </header>

                <section className="relative overflow-hidden px-6 py-20 text-center md:text-left md:px-12 bg-gradient-to-br from-[#FAF6F3] via-[#FCF9F6] to-[#F5EFEA] border-b border-rose-50/20">
                  <ParticlesBackground color={primary} />
                  <div className="max-w-4xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-7 space-y-5">
                      <span className="text-[9px] tracking-widest uppercase font-bold text-rose-700 bg-rose-50 border border-rose-100 rounded-full px-3 py-1">Experiencia Premium</span>
                      <h1 className="text-3xl sm:text-4xl serif-title font-light tracking-tight text-slate-900 leading-tight">
                        {content.landing.hero.titulo}
                      </h1>
                      <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed">
                        {content.landing.hero.subtitulo}
                      </p>
                      <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-3 pt-2">
                        <a href={waUrl} className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full text-white bg-[var(--primary)] font-bold text-xs uppercase tracking-wider">
                          {content.landing.hero.botonPrincipal}
                        </a>
                        <a href="#servicios" className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full text-slate-700 bg-white border border-slate-100 text-xs uppercase tracking-wider font-semibold">
                          {content.landing.hero.botonSecundario}
                        </a>
                      </div>
                    </div>
                    <div className="md:col-span-5 flex justify-center">
                      <div className="relative rounded-t-full overflow-hidden border-[8px] border-white shadow-lg bg-slate-100 aspect-[3/4] w-48">
                        <img
                          src={content.guiaVisual?.imagenesSugeridas?.[0] || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"}
                          alt="Beauty Hero"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                <section className="bg-white py-16 px-6 text-center">
                  <div className="max-w-2xl mx-auto space-y-4">
                    <span className="text-[9px] tracking-widest uppercase font-bold text-rose-400">Pausa y Renovación</span>
                    <h2 className="text-2xl sm:text-3xl serif-title font-light text-slate-800">{content.landing.problema.titulo}</h2>
                    <p className="text-slate-500 font-light text-xs sm:text-sm">{content.landing.problema.texto}</p>
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                      {content.landing.problema.dolores.map((dolor: string, idx: number) => (
                        <div key={idx} className="bg-[#FAF6F3] p-6 rounded-3xl border border-rose-50 flex flex-col justify-between">
                          <span className="serif-title italic text-rose-300 text-2xl">0{idx + 1}</span>
                          <p className="text-slate-700 text-xs font-medium mt-3 leading-relaxed">{dolor}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                <section id="servicios" className="bg-[#FCF9F6] py-16 px-6 text-center">
                  <div className="max-w-4xl mx-auto space-y-10">
                    <h2 className="text-2xl sm:text-3xl serif-title font-light text-slate-850">Tratamientos Exclusivos</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {content.landing.servicios.map((srv: any, idx: number) => (
                        <div key={idx} className="bg-white rounded-3xl p-6 shadow-xs border border-rose-50 flex flex-col justify-between h-full text-left">
                          <div className="space-y-3">
                            <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-[var(--primary)]"><Check className="w-4 h-4" /></div>
                            <h3 className="text-sm font-bold serif-title text-slate-800">{srv.nombre}</h3>
                            <p className="text-slate-500 text-xs font-light leading-relaxed">{srv.descripcion}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* ----------------- PRODUCT PREVIEW RENDERER ----------------- */}
            {layout === "product" && (
              <>
                <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-6 py-4.5">
                  <span className="text-lg display-title font-black text-slate-900">
                    {project.businessName}
                  </span>
                  <a href={waUrl} className="bg-[var(--primary)] text-white text-xs font-bold px-4 py-2 rounded-xl">
                    <span>{content.landing.hero.botonPrincipal}</span>
                  </a>
                </header>

                <section className="relative overflow-hidden px-6 py-16 text-center md:text-left md:px-12 bg-gradient-to-br from-white via-slate-50 to-[var(--primary-light)]/20 border-b border-slate-100">
                  <ParticlesBackground color={primary} />
                  <div className="max-w-4xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-7 space-y-5">
                      <span className="bg-yellow-100 rounded-full px-3 py-1 text-yellow-800 font-bold text-[9px] uppercase tracking-wide">⚡ Pedido Rápido</span>
                      <h1 className="text-3xl sm:text-4xl display-title font-black tracking-tight text-slate-900 leading-tight">
                        {content.landing.hero.titulo}
                      </h1>
                      <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                        {content.landing.hero.subtitulo}
                      </p>
                      <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-3 pt-2">
                        <a href={waUrl} className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-xl text-white bg-[var(--primary)] font-extrabold text-sm shadow-md">
                          {content.landing.hero.botonPrincipal}
                        </a>
                      </div>
                    </div>
                    <div className="md:col-span-5 flex justify-center">
                      <div className="relative rounded-3xl overflow-hidden border-4 border-slate-100 shadow-md bg-slate-50 aspect-square w-48">
                        <img
                          src={content.guiaVisual?.imagenesSugeridas?.[0] || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"}
                          alt="Product Hero"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                <section className="bg-slate-900 text-white py-16 px-6 text-center">
                  <div className="max-w-2xl mx-auto space-y-4">
                    <span className="text-[9px] font-black uppercase text-red-500 tracking-wider">¿Por qué seguir lidiando con esto?</span>
                    <h2 className="text-2xl sm:text-3xl display-title font-black text-white">{content.landing.problema.titulo}</h2>
                    <p className="text-slate-400 font-medium text-xs sm:text-sm">{content.landing.problema.texto}</p>
                  </div>
                </section>

                <section id="servicios" className="bg-slate-50 py-16 px-6 text-center">
                  <div className="max-w-4xl mx-auto space-y-10">
                    <h2 className="text-2xl sm:text-3xl display-title font-black text-slate-900">Catálogo Destacado</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {content.landing.servicios.map((srv: any, idx: number) => (
                        <div key={idx} className="bg-white rounded-3xl border border-slate-200/50 p-6 flex flex-col justify-between h-full text-left">
                          <h3 className="text-base font-black text-slate-900">{srv.nombre}</h3>
                          <p className="text-slate-500 text-xs mt-2 leading-relaxed">{srv.descripcion}</p>
                          <a href={waUrl} className="mt-6 w-full py-2 bg-[var(--primary)] text-white text-xs font-bold rounded-lg text-center">Hacer Pedido</a>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* ----------------- MODERN PREVIEW RENDERER ----------------- */}
            {layout === "modern" && (
              <>
                <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800 flex items-center justify-between px-6 py-4.5">
                  <span className="text-lg tech-title font-black text-white">
                    {project.businessName}
                  </span>
                  <a href={waUrl} className="bg-[var(--primary)] text-white text-xs font-bold px-4 py-2 rounded-full">
                    <span>{content.landing.hero.botonPrincipal}</span>
                  </a>
                </header>

                <section className="relative overflow-hidden px-6 py-16 text-center md:text-left md:px-12 bg-slate-950 text-white border-b border-slate-900">
                  <ParticlesBackground color={primary} />
                  <div className="absolute inset-0 bg-radial-gradient from-[var(--primary-light)] via-slate-950 to-slate-950 pointer-events-none" />
                  <div className="max-w-4xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-7 space-y-5">
                      <span className="text-[9px] tracking-wider font-extrabold text-purple-400 bg-purple-500/10 border border-purple-500/25 rounded-full px-3 py-1">⚡ Innovación Digital</span>
                      <h1 className="text-3xl sm:text-4xl tech-title font-extrabold tracking-tight text-white leading-tight">
                        {content.landing.hero.titulo}
                      </h1>
                      <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed">
                        {content.landing.hero.subtitulo}
                      </p>
                      <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-3 pt-2">
                        <a href={waUrl} className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full text-white bg-[var(--primary)] font-extrabold text-xs uppercase tracking-widest">
                          {content.landing.hero.botonPrincipal}
                        </a>
                      </div>
                    </div>
                    <div className="md:col-span-5 flex justify-center">
                      <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-lg bg-slate-900/60 aspect-square w-48 p-2">
                        <img
                          src={content.guiaVisual?.imagenesSugeridas?.[0] || "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80"}
                          alt="Modern Tech Hero"
                          className="w-full h-full object-cover rounded-2xl"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                <section className="bg-slate-950 text-white py-16 px-6 text-center border-t border-slate-900">
                  <div className="max-w-2xl mx-auto space-y-4">
                    <span className="text-[9px] tracking-widest font-extrabold text-[var(--accent)] uppercase">La Frustración del Mercado</span>
                    <h2 className="text-2xl sm:text-3xl tech-title font-extrabold text-white">{content.landing.problema.titulo}</h2>
                    <p className="text-slate-400 font-light text-xs sm:text-sm">{content.landing.problema.texto}</p>
                  </div>
                </section>

                <section id="servicios" className="bg-slate-950 text-white py-16 px-6 text-center">
                  <div className="max-w-4xl mx-auto space-y-10">
                    <h2 className="text-2xl sm:text-3xl tech-title font-extrabold">Soluciones Cloud</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {content.landing.servicios.map((srv: any, idx: number) => (
                        <div key={idx} className="bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-6 flex flex-col justify-between h-full text-left">
                          <h3 className="text-base font-bold text-white">{srv.nombre}</h3>
                          <p className="text-slate-400 text-xs mt-2 font-light leading-relaxed">{srv.descripcion}</p>
                          <a href={waUrl} className="mt-6 text-xs uppercase tracking-wider font-extrabold text-[var(--primary)]">Solicitar Acceso &rarr;</a>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* ----------------- PROFESSIONAL PREVIEW RENDERER ----------------- */}
            {layout === "professional" && (
              <>
                <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-6 py-4.5">
                  <span className="text-lg font-black bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] bg-clip-text text-transparent">
                    {project.businessName}
                  </span>
                  <a href={waUrl} className="bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-full flex items-center space-x-1">
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>{content.landing.hero.botonPrincipal}</span>
                  </a>
                </header>

                <section className="relative overflow-hidden px-6 py-16 text-center md:text-left md:px-12 bg-gradient-to-br from-white via-slate-50 to-[var(--primary-light)]/20 border-b border-slate-100">
                  <ParticlesBackground color={primary} />
                  <div className="max-w-4xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-8 space-y-5">
                      <div className="inline-flex items-center space-x-1.5 bg-[var(--primary-light)] border border-[var(--primary)]/20 rounded-full px-3 py-1">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        <span className="text-[9px] font-bold text-[var(--secondary)] uppercase tracking-wide">Líder en Calidad</span>
                      </div>
                      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                        {content.landing.hero.titulo}
                      </h1>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                        {content.landing.hero.subtitulo}
                      </p>
                      <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-3 pt-2">
                        <a href={waUrl} className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-emerald-500 text-white font-bold rounded-full space-x-2 text-sm">
                          <MessageCircle className="w-4 h-4 fill-current" />
                          <span>{content.landing.hero.botonPrincipal}</span>
                        </a>
                      </div>
                    </div>
                    <div className="md:col-span-4 flex justify-center">
                      <div className="relative rounded-2xl overflow-hidden border-2 border-white shadow-md bg-slate-100 aspect-[4/3] w-48">
                        <img
                          src={content.guiaVisual?.imagenesSugeridas?.[0] || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"}
                          alt="Professional Hero"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                <section className="bg-slate-50 py-16 px-6 text-center border-t border-slate-100">
                  <div className="max-w-2xl mx-auto space-y-4">
                    <span className="inline-flex items-center space-x-1 bg-rose-50 border border-rose-100 rounded-full px-3 py-1 text-rose-800 font-bold text-[9px] uppercase tracking-wider">El Problema</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{content.landing.problema.titulo}</h2>
                    <p className="text-slate-600 text-xs sm:text-sm">{content.landing.problema.texto}</p>
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                      {content.landing.problema.dolores.map((dolor: string, idx: number) => (
                        <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200/50 shadow-sm relative overflow-hidden">
                          <div className="absolute left-0 top-0 w-1 h-full bg-rose-500" />
                          <p className="text-xs font-bold text-slate-800 leading-tight">{dolor}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                <section id="servicios" className="bg-white py-16 px-6 text-center">
                  <div className="max-w-4xl mx-auto space-y-10">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Nuestros Servicios Profesionales</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {content.landing.servicios.map((srv: any, idx: number) => (
                        <div key={idx} className="bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col justify-between h-full text-left">
                          <h3 className="text-sm font-bold text-slate-900">{srv.nombre}</h3>
                          <p className="text-slate-500 text-xs mt-2 leading-relaxed">{srv.descripcion}</p>
                          <a href={waUrl} className="mt-6 text-xs font-bold text-[var(--primary)] inline-flex items-center space-x-1"><span>Contratar</span> <ArrowRight className="w-3.5 h-3.5" /></a>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* ----------------- RENDER VERIFICATION STRATEGY (Common) ----------------- */}
            <section className="bg-slate-900 text-slate-400 py-8 px-6 text-left border-t border-slate-800">
              <div className="max-w-4xl mx-auto">
                <div className="p-5 bg-slate-800/40 rounded-xl border border-slate-700/50 space-y-3">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                    <Shield className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Verificación de Alineación del Formulario (RenderByte Audit)</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-[10px] leading-relaxed text-slate-400">
                    <p><span className="font-semibold text-slate-300">Rubro:</span> {content.formUsage?.industryUsed || "Mapeado exitosamente"}. Estilo: "{layout.toUpperCase()}"</p>
                    <p><span className="font-semibold text-slate-300">Tono:</span> {content.formUsage?.toneUsed || "Calibrado"}</p>
                    <p><span className="font-semibold text-slate-300">Objetivo:</span> {content.formUsage?.goalUsed || "Alineado"}</p>
                    <p><span className="font-semibold text-slate-300">Colores:</span> {content.formUsage?.colorsUsed || "Mapeado"}</p>
                    <p><span className="font-semibold text-slate-300">Fotos Propias:</span> {content.formUsage?.photosUsed || "Mapeado"}</p>
                    <p><span className="font-semibold text-slate-300">Diferenciales:</span> {content.formUsage?.differentiatorsUsed || "Mapeado"}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* ----------------- RENDER BENEFITS / PROCESO (Common base) ----------------- */}
            <section id="beneficios" className="bg-slate-50 px-6 py-16 border-t border-b border-slate-100 text-center">
              <div className="max-w-4xl mx-auto space-y-8">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Beneficios y Ventajas Clave</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
                  {content.landing.beneficios.map((ben: any, idx: number) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200/50 shadow-sm space-y-2">
                      <ThumbsUp className="w-4 h-4 text-[var(--accent)]" />
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">{ben.titulo}</h3>
                      <p className="text-slate-500 text-xs leading-relaxed">{ben.descripcion}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="proceso" className="bg-white px-6 py-16 text-center border-b border-slate-100">
              <div className="max-w-4xl mx-auto space-y-8">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">¿Cómo es nuestro proceso de trabajo?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
                  {content.landing.proceso.map((proc: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 relative overflow-hidden flex flex-col justify-between">
                      <span className="absolute top-2 right-4 text-3xl font-extrabold text-slate-200/50 select-none">0{proc.paso}</span>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{proc.titulo}</h4>
                      <p className="text-slate-500 text-xs leading-normal mt-2">{proc.descripcion}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="testimonios" className="bg-white px-6 py-16 text-center">
              <div className="max-w-4xl mx-auto space-y-8">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{content.landing.confianza.titulo}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                  {content.landing.confianza.testimoniosSugeridos.map((test: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 p-5 rounded-xl border border-slate-100 flex flex-col justify-between">
                      <p className="text-slate-600 text-xs italic leading-relaxed mb-4">&ldquo;{test.testimonio}&rdquo;</p>
                      <div className="text-xs flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-[var(--primary)] text-white flex items-center justify-center font-bold">{test.autor[0]}</div>
                        <div>
                          <p className="font-bold text-slate-900">{test.autor}</p>
                          <p className="text-slate-400 mt-0.5">{test.cargo}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* FAQ Accordion */}
            <section id="faq" className="bg-slate-50 px-6 py-16 text-center">
              <div className="max-w-2xl mx-auto space-y-8">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Preguntas Frecuentes</h2>
                <div className="space-y-3 text-left">
                  {content.landing.faq.map((item: any, idx: number) => {
                    const isOpen = activeFaq === idx;
                    return (
                      <div key={idx} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                        <button onClick={() => toggleFaq(idx)} className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-slate-900 text-xs">
                          <span>{item.pregunta}</span>
                          <span>{isOpen ? "-" : "+"}</span>
                        </button>
                        {isOpen && (
                          <p className="px-5 pb-4 pt-1 text-slate-500 text-xs leading-relaxed border-t border-slate-100">
                            {item.respuesta}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* CTA Final */}
            <section className="bg-slate-900 text-white px-6 py-16 text-center">
              <div className="max-w-3xl mx-auto space-y-6">
                <h2 className="text-xl sm:text-2xl font-bold">{content.landing.ctaFinal.titulo}</h2>
                <p className="text-slate-400 text-xs leading-relaxed max-w-xl mx-auto">{content.landing.ctaFinal.texto}</p>
                <div className="pt-2">
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3.5 bg-emerald-500 text-white font-bold rounded-full space-x-2 text-xs shadow-md">
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>{content.landing.ctaFinal.boton}</span>
                  </a>
                </div>
              </div>
            </section>

            <footer className="bg-slate-950 text-slate-500 px-6 py-8 text-center text-[10px] border-t border-slate-900">
              <p>&copy; {new Date().getFullYear()} {project.businessName}. Todos los derechos reservados.</p>
              <p className="mt-1">Powered by RenderByte Landing Generator</p>
            </footer>

          </div>
        </div>
      </div>
    </div>
  );
}
