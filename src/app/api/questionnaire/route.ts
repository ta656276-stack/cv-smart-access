import { NextRequest, NextResponse } from "next/server";
import type { QuestionnaireData } from "@/types";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as QuestionnaireData & { userId?: string };

    const { fullName, age, location, yearsExp, lastRole, targetArea, availability } = body;

    // Basic validation
    if (!fullName?.trim() || !age || !location?.trim()) {
      return NextResponse.json(
        { error: "Faltan datos obligatorios: nombre, edad y ciudad." },
        { status: 400 }
      );
    }

    if (age < 16 || age > 100) {
      return NextResponse.json(
        { error: "La edad debe estar entre 16 y 100 años." },
        { status: 400 }
      );
    }

    // TODO: Save to database via Prisma
    // const response = await prisma.questionnaireResponse.upsert({...})

    // Placeholder response
    return NextResponse.json({
      success: true,
      message: "Cuestionario guardado correctamente.",
      data: {
        fullName: fullName.trim(),
        age,
        location: location.trim(),
        yearsExp,
        lastRole: lastRole?.trim(),
        targetArea,
        availability,
        completedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("[Questionnaire] Error:", error);
    return NextResponse.json(
      { error: "Error interno del servidor. Inténtalo de nuevo." },
      { status: 500 }
    );
  }
}

export async function GET() {
  // TODO: Fetch questionnaire response for authenticated user
  return NextResponse.json(
    { message: "GET /api/questionnaire — Autenticación requerida." },
    { status: 401 }
  );
}
