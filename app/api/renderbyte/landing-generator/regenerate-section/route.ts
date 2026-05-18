import { NextRequest, NextResponse } from "next/server";
import { getLandingProjectById, updateLandingProject } from "@/lib/renderbyte/landingProjectsRepository";
import { generateLandingPageFile } from "@/lib/renderbyte/generateLandingPageFile";
import { OpenAI } from "openai";

// Helper to check if OpenAI is configured
function isOpenAiConfigured(): boolean {
  const key = process.env.OPENAI_API_KEY;
  return !!key && key !== "your-openai-api-key" && key.trim() !== "";
}

// PATCH: Updates the project state/status in PostgreSQL
export async function PATCH(req: NextRequest) {
  try {
    const { projectId, status } = await req.json();

    if (!projectId || !status) {
      return NextResponse.json({ error: "Faltan campos obligatorios (projectId, status)" }, { status: 400 });
    }

    const updated = await updateLandingProject(projectId, { status });
    return NextResponse.json({ success: true, project: updated });
  } catch (err: any) {
    console.error("Error al actualizar estado del proyecto:", err);
    return NextResponse.json({ error: "Error al actualizar estado en base de datos.", details: err.message }, { status: 550 });
  }
}

// POST: Regenerates a specific section
export async function POST(req: NextRequest) {
  try {
    const { projectId, sectionName, instrucciones } = await req.json();

    if (!projectId || !sectionName) {
      return NextResponse.json({ error: "Faltan campos obligatorios (projectId, sectionName)" }, { status: 400 });
    }

    // 1. Get original project
    const project = await getLandingProjectById(projectId);
    if (!project) {
      return NextResponse.json({ error: "Proyecto no encontrado" }, { status: 404 });
    }

    const generatedContent = typeof project.generatedContent === "string"
      ? JSON.parse(project.generatedContent)
      : (project.generatedContent as any);

    if (!generatedContent || !generatedContent.landing) {
      return NextResponse.json({ error: "El proyecto no tiene contenido generado estructurado" }, { status: 400 });
    }

    const currentSection = generatedContent.landing[sectionName];
    if (!currentSection) {
      return NextResponse.json({ error: `La sección '${sectionName}' no existe en la estructura` }, { status: 400 });
    }

    // 2. Call OpenAI or fall back to local adjustment
    let updatedSectionData = { ...currentSection };

    if (isOpenAiConfigured()) {
      const openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });

      const prompt = `Actúa como copywriter estratégico y especialista de conversión de landing pages.
Necesito actualizar ÚNICAMENTE la sección '${sectionName}' de la landing page para el negocio '${project.businessName}'.

Detalle del rubro: ${project.industry}
Servicios: ${project.productsServices}
Tono de comunicación: ${project.tone}

Contenido JSON actual de la sección '${sectionName}':
${JSON.stringify(currentSection, null, 2)}

Instrucciones específicas del usuario para la nueva versión de esta sección:
"${instrucciones || "Hazla más comercial y convincente."}"

Objetivo:
Regenerar y pulir los textos de esta sección basados en la instrucción, respetando estrictamente el tono y los datos comerciales.
Responde ÚNICAMENTE con un objeto JSON válido que tenga EXACTAMENTE la misma estructura que el JSON actual de la sección. No incluyas markdown, no incluyas bloques de código, solo el objeto de la sección.`;

      try {
        const response = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
          response_format: { type: "json_object" },
          temperature: 0.8,
        });

        const reply = response.choices[0].message.content;
        if (reply) {
          updatedSectionData = JSON.parse(reply);
        }
      } catch (aiErr) {
        console.error("Error al regenerar sección con OpenAI, aplicando ajuste de respaldo:", aiErr);
        updatedSectionData = applyLocalMockSectionUpdate(sectionName, currentSection, instrucciones);
      }
    } else {
      console.warn("OpenAI no configurada. Aplicando simulación local de regeneración.");
      updatedSectionData = applyLocalMockSectionUpdate(sectionName, currentSection, instrucciones);
    }

    // 3. Merge updated section back into generatedContent
    generatedContent.landing[sectionName] = updatedSectionData;

    // 4. Re-compile the React .tsx file code
    const compiled = generateLandingPageFile(
      {
        businessName: project.businessName,
        whatsapp: project.whatsapp,
        instagram: project.instagram,
      },
      generatedContent
    );

    // 5. Save back to PostgreSQL
    const updatedProject = await updateLandingProject(projectId, {
      generatedContent: generatedContent,
      generatedJson: generatedContent,
      generatedFileCode: compiled.fileCode,
      generatedFileName: compiled.fileName,
    });

    return NextResponse.json({
      success: true,
      sectionName,
      updatedSectionContent: updatedSectionData,
      project: updatedProject,
    });
  } catch (err: any) {
    console.error("Error global en regeneración de sección:", err);
    return NextResponse.json({ error: "Ocurrió un error inesperado al regenerar la sección.", details: err.message }, { status: 500 });
  }
}

// Local mock section editor to simulate AI rewrites in offline test mode
function applyLocalMockSectionUpdate(sectionName: string, current: any, instructions?: string) {
  const instr = instructions ? ` (Modificado según: "${instructions}")` : " (Perrfeccionado con IA)";
  
  if (sectionName === "hero") {
    return {
      ...current,
      titulo: current.titulo + instr,
      subtitulo: current.subtitulo + " Ahora optimizado para máxima conversión en tu zona.",
    };
  }
  
  if (sectionName === "problema") {
    return {
      ...current,
      titulo: current.titulo + instr,
      texto: current.texto + " Nos aseguramos de solucionar cada uno de estos dolores de forma definitiva.",
    };
  }

  if (sectionName === "ctaFinal") {
    return {
      ...current,
      titulo: current.titulo + instr,
      texto: current.texto + " ¡Consúltanos hoy mismo y recibe un descuento exclusivo!",
    };
  }

  // Fallback for lists (FAQ, servicios, etc.)
  return { ...current };
}
