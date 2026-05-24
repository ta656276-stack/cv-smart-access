import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const ACCEPTED_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No se recibió ningún archivo." },
        { status: 400 }
      );
    }

    // Validate type
    if (!ACCEPTED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Tipo de archivo no válido. Usa PDF, DOC o DOCX." },
        { status: 400 }
      );
    }

    // Validate size
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "El archivo supera el límite de 10 MB." },
        { status: 400 }
      );
    }

    // TODO: Upload to storage (S3, Cloudflare R2, etc.)
    // TODO: Save CVFile record to database via Prisma

    // Placeholder response
    return NextResponse.json({
      success: true,
      message: "CV recibido correctamente.",
      file: {
        name: file.name,
        size: file.size,
        type: file.type,
        // url: "https://..." // Real URL after storage upload
      },
    });
  } catch (error) {
    console.error("[CV Upload] Error:", error);
    return NextResponse.json(
      { error: "Error interno del servidor. Inténtalo de nuevo." },
      { status: 500 }
    );
  }
}
