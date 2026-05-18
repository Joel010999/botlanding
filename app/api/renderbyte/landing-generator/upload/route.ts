import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No se proporcionaron archivos para subir." }, { status: 400 });
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    
    // Ensure upload directory exists
    try {
      await fs.access(uploadDir);
    } catch {
      await fs.mkdir(uploadDir, { recursive: true });
    }

    const urls: string[] = [];

    for (const file of files) {
      if (!file.name) continue;

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Extract extension and generate unique filename
      const originalExt = path.extname(file.name) || ".png";
      const randomToken = Math.random().toString(36).substring(2, 10);
      const uniqueName = `${Date.now()}-${randomToken}${originalExt}`;
      const filePath = path.join(uploadDir, uniqueName);

      await fs.writeFile(filePath, buffer);
      
      // Store relative path URL
      urls.push(`/uploads/${uniqueName}`);
    }

    return NextResponse.json({ urls });
  } catch (error: any) {
    console.error("Error al procesar subida de archivos:", error);
    return NextResponse.json({ error: "Error interno del servidor al procesar la subida." }, { status: 500 });
  }
}
