import { NextRequest, NextResponse } from "next/server";
import { getLandingProjectById } from "@/lib/renderbyte/landingProjectsRepository";
import { slugify } from "@/lib/renderbyte/slugify";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const type = searchParams.get("type"); // 'tsx' or 'json'

    if (!id) {
      return new Response("Falta el ID del proyecto", { status: 400 });
    }

    const project = await getLandingProjectById(id);
    if (!project) {
      return new Response("Proyecto no encontrado", { status: 404 });
    }

    const slug = slugify(project.businessName);

    if (type === "json") {
      const jsonContent = typeof project.generatedContent === "string"
        ? project.generatedContent
        : JSON.stringify(project.generatedContent, null, 2);

      return new Response(jsonContent, {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Content-Disposition": `attachment; filename="contenido-${slug}.json"`,
        },
      });
    }

    // Default: download Compiled TSX file
    const fileCode = project.generatedFileCode || "// Código de landing no disponible.";
    const fileName = project.generatedFileName || `landing-${slug}.tsx`;

    return new Response(fileCode, {
      status: 200,
      headers: {
        "Content-Type": "text/typescript; charset=utf-8",
        "Content-Disposition": `attachment; filename="${fileName}"`,
      },
    });
  } catch (err: any) {
    console.error("Error al descargar el archivo del proyecto:", err);
    return new Response(`Error interno al procesar la descarga: ${err.message}`, { status: 500 });
  }
}
