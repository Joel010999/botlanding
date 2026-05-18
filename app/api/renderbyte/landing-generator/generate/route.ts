import { NextRequest, NextResponse } from "next/server";
import { LandingFormSchema } from "@/lib/renderbyte/landingGeneratorSchemas";
import {
  createLandingProject,
  deleteLandingProject,
  updateLandingGeneratedContent
} from "@/lib/renderbyte/landingProjectsRepository";
import { generateLandingContent } from "@/lib/renderbyte/landingGeneratorAi";
import { generateLandingPageFile } from "@/lib/renderbyte/generateLandingPageFile";
import { slugify } from "@/lib/renderbyte/slugify";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Zod Server-side Validation
    const validation = LandingFormSchema.safeParse(body);
    if (!validation.success) {
      console.warn("Error de validación en los datos del formulario:", validation.error.format());
      return NextResponse.json(
        { error: "Los datos enviados son inválidos. Revisa los campos obligatorios.", details: validation.error.format() },
        { status: 400 }
      );
    }

    const inputData = validation.data;

    // 2. Save Draft Project Record in PostgreSQL to get primary ID
    let project;
    try {
      project = await createLandingProject(inputData);
    } catch (dbErr: any) {
      console.error("Error al guardar borrador de proyecto en base de datos:", dbErr);
      return NextResponse.json(
        { error: "Error de conexión o guardado en la base de datos PostgreSQL.", details: dbErr.message },
        { status: 500 }
      );
    }

    // 3. Trigger AI Strategic Content Generation
    let generatedContent;
    try {
      generatedContent = await generateLandingContent(inputData);
    } catch (aiErr: any) {
      console.error("Error crítico durante la generación con OpenAI:", aiErr);
      return NextResponse.json(
        { error: "La IA no pudo procesar la solicitud. Revisa la API Key o logs del servidor.", details: aiErr.message },
        { status: 502 }
      );
    }

    // 4. Trigger TSX Code Compilation
    let fileCode = "";
    let fileName = "";
    try {
      const compiled = generateLandingPageFile(
        {
          businessName: inputData.businessName,
          whatsapp: inputData.whatsapp,
          instagram: inputData.instagram,
        },
        generatedContent
      );
      fileName = compiled.fileName;
      fileCode = compiled.fileCode;
    } catch (fileErr: any) {
      console.error("Error al compilar el archivo React/Tailwind:", fileErr);
      return NextResponse.json(
        { error: "Ocurrió un problema de sintaxis al compilar tu landing page.", details: fileErr.message },
        { status: 500 }
      );
    }

    // 5. Update Project Record in PostgreSQL with the final generated content
    try {
      await updateLandingGeneratedContent(project.id, generatedContent, fileName, fileCode);
    } catch (updateErr: any) {
      console.error("Error al actualizar el proyecto generado en la base de datos:", updateErr);
      return NextResponse.json(
        { error: "No se pudieron persistir los contenidos generados en PostgreSQL.", details: updateErr.message },
        { status: 500 }
      );
    }

    // 6. Return successful results
    return NextResponse.json({
      success: true,
      projectId: project.id,
      fileName,
    });
  } catch (err: any) {
    console.error("Error global en el handler API de generación:", err);
    return NextResponse.json(
      { error: "Ocurrió un error inesperado en el servidor.", details: err.message },
      { status: 500 }
    );
  }
}

// DELETE action handler for listings dashboard
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Falta el ID del proyecto a eliminar" }, { status: 400 });
    }

    await deleteLandingProject(id);
    
    return NextResponse.json({ success: true, message: "Proyecto eliminado correctamente" });
  } catch (err: any) {
    console.error("Error al intentar eliminar el proyecto:", err);
    return NextResponse.json(
      { error: "No se pudo eliminar el proyecto de la base de datos.", details: err.message },
      { status: 500 }
    );
  }
}
