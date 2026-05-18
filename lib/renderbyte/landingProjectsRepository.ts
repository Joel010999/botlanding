import { prisma } from "@/lib/prisma";
import { LandingFormInput } from "./landingGeneratorSchemas";
import { Prisma } from "@prisma/client";

// Persistent in-memory store attached to node global context for Next.js dev hot-reload safety
const tempStore = (global as any)._tempLandingProjects || new Map<string, any>();
if (!(global as any)._tempLandingProjects) {
  (global as any)._tempLandingProjects = tempStore;
}

export async function createLandingProject(input: LandingFormInput) {
  try {
    return await prisma.landingProject.create({
      data: {
        businessName: input.businessName,
        industry: input.industry,
        zone: input.zone || null,
        whatsapp: input.whatsapp || null,
        instagram: input.instagram || null,
        currentWebsite: input.currentWebsite || null,
        targetAudience: input.targetAudience || null,
        productsServices: input.productsServices,
        mainProblem: input.mainProblem || null,
        differentiators: input.differentiators || null,
        tone: input.tone,
        colors: input.colors || null,
        visualStyle: input.visualStyle || null,
        mainGoal: input.mainGoal,
        hasPhotos: input.hasPhotos,
        hasTestimonials: input.hasTestimonials,
        hasPrices: input.hasPrices,
        extraComments: input.extraComments || null,
        status: "Generado",
      },
    });
  } catch (dbErr: any) {
    console.warn("PostgreSQL connection failed during project creation. Switching to In-Memory session.", dbErr.message || dbErr);
    const tempId = `temp-${Date.now()}`;
    const tempProject = {
      id: tempId,
      businessName: input.businessName,
      industry: input.industry,
      zone: input.zone || null,
      whatsapp: input.whatsapp || null,
      instagram: input.instagram || null,
      currentWebsite: input.currentWebsite || null,
      targetAudience: input.targetAudience || null,
      productsServices: input.productsServices,
      mainProblem: input.mainProblem || null,
      differentiators: input.differentiators || null,
      tone: input.tone,
      colors: input.colors || null,
      visualStyle: input.visualStyle || null,
      mainGoal: input.mainGoal,
      hasPhotos: input.hasPhotos,
      hasTestimonials: input.hasTestimonials,
      hasPrices: input.hasPrices,
      extraComments: input.extraComments || null,
      status: "Generado",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    tempStore.set(tempId, tempProject);
    return tempProject;
  }
}

export async function getLandingProjects() {
  let dbProjects: any[] = [];
  try {
    dbProjects = await prisma.landingProject.findMany({
      orderBy: {
        updatedAt: "desc",
      },
    });
  } catch (err: any) {
    console.warn("DB connection refused when retrieving project list. Showing in-memory temporary projects:", err.message || err);
  }
  
  const tempProjects = Array.from(tempStore.values());
  return [...tempProjects, ...dbProjects].sort((a: any, b: any) => {
    const timeB = new Date(b.updatedAt || b.createdAt).getTime();
    const timeA = new Date(a.updatedAt || a.createdAt).getTime();
    return timeB - timeA;
  });
}

export async function getLandingProjectById(id: string) {
  if (id.startsWith("temp-")) {
    return tempStore.get(id) || null;
  }
  try {
    return await prisma.landingProject.findUnique({
      where: { id },
    });
  } catch (err: any) {
    console.warn("DB Connection failed retrieving project by ID, falling back to tempStore:", err.message || err);
    return tempStore.get(id) || null;
  }
}

export async function updateLandingProject(id: string, data: Partial<Prisma.LandingProjectUpdateInput>) {
  if (id.startsWith("temp-")) {
    const project = tempStore.get(id);
    if (project) {
      const updated = { ...project, ...data, updatedAt: new Date() };
      tempStore.set(id, updated);
      return updated;
    }
    return null;
  }
  try {
    return await prisma.landingProject.update({
      where: { id },
      data,
    });
  } catch (err: any) {
    console.warn("Prisma update failed, applying update in-memory fallback:", err.message || err);
    const project = tempStore.get(id);
    if (project) {
      const updated = { ...project, ...data, updatedAt: new Date() };
      tempStore.set(id, updated);
      return updated;
    }
    throw err;
  }
}

export async function deleteLandingProject(id: string) {
  if (id.startsWith("temp-")) {
    tempStore.delete(id);
    return true;
  }
  try {
    return await prisma.landingProject.delete({
      where: { id },
    });
  } catch (err: any) {
    console.warn("Prisma delete failed, applying delete in-memory fallback:", err.message || err);
    tempStore.delete(id);
    return true;
  }
}

export async function updateLandingGeneratedContent(
  id: string,
  generatedContent: any,
  generatedFileName: string,
  generatedFileCode: string
) {
  if (id.startsWith("temp-")) {
    const project = tempStore.get(id);
    if (project) {
      const updated = {
        ...project,
        generatedContent,
        generatedJson: generatedContent,
        generatedFileName,
        generatedFileCode,
        status: "Generado",
        updatedAt: new Date(),
      };
      tempStore.set(id, updated);
      return updated;
    }
    return null;
  }
  try {
    return await prisma.landingProject.update({
      where: { id },
      data: {
        generatedContent: generatedContent as Prisma.InputJsonValue,
        generatedJson: generatedContent as Prisma.InputJsonValue,
        generatedFileName,
        generatedFileCode,
        status: "Generado",
      },
    });
  } catch (err: any) {
    console.warn("Prisma generated content update failed, applying in-memory fallback:", err.message || err);
    const project = tempStore.get(id);
    if (project) {
      const updated = {
        ...project,
        generatedContent,
        generatedJson: generatedContent,
        generatedFileName,
        generatedFileCode,
        status: "Generado",
        updatedAt: new Date(),
      };
      tempStore.set(id, updated);
      return updated;
    }
    throw err;
  }
}
