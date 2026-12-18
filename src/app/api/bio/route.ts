import { NextResponse } from "next/server";
import {
  getBioProfile,
  updateBioProfile,
  getAcademicBio,
  addAcademicDegree,
  updateAcademicDegree,
  deleteAcademicDegree,
} from "@/lib/store";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    const [profile, timeline] = await Promise.all([
      getBioProfile(),
      getAcademicBio(),
    ]);
    return NextResponse.json({ profile, timeline });
  } catch (err) {
    console.error("GET /api/bio error:", err);
    return NextResponse.json({ error: "Errore nel recupero della biografia" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const body = await request.json();
    const updated = await updateBioProfile({
      headline: typeof body.headline === "string" ? body.headline.trim() : undefined,
      shortBio: typeof body.shortBio === "string" ? body.shortBio.trim() : undefined,
      extendedBio: typeof body.extendedBio === "string" ? body.extendedBio.trim() : undefined,
    });
    return NextResponse.json(updated);
  } catch (err) {
    console.error("PUT /api/bio error:", err);
    return NextResponse.json({ error: "Errore nel salvataggio della biografia" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const body = await request.json();
    if (!body.title || !body.institution || !body.period) {
      return NextResponse.json(
        { error: "Titolo, istituzione e periodo sono obbligatori" },
        { status: 400 }
      );
    }
    const created = await addAcademicDegree({
      title: String(body.title).trim(),
      institution: String(body.institution).trim(),
      period: String(body.period).trim(),
      badge: String(body.badge || body.period).trim(),
      grade: body.grade ? String(body.grade).trim() : undefined,
      description: String(body.description || "").trim(),
      highlight: Boolean(body.highlight),
    });
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("POST /api/bio error:", err);
    return NextResponse.json({ error: "Errore nell'aggiunta alla timeline" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ error: "ID elemento mancante" }, { status: 400 });
    }
    const updated = await updateAcademicDegree(String(body.id), {
      title: typeof body.title === "string" ? body.title.trim() : undefined,
      institution: typeof body.institution === "string" ? body.institution.trim() : undefined,
      period: typeof body.period === "string" ? body.period.trim() : undefined,
      badge: typeof body.badge === "string" ? body.badge.trim() : undefined,
      grade: typeof body.grade === "string" ? body.grade.trim() || undefined : undefined,
      description: typeof body.description === "string" ? body.description.trim() : undefined,
      highlight: typeof body.highlight === "boolean" ? body.highlight : undefined,
    });
    if (!updated) {
      return NextResponse.json({ error: "Elemento non trovato" }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (err) {
    console.error("PATCH /api/bio error:", err);
    return NextResponse.json({ error: "Errore nell'aggiornamento timeline" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID mancante" }, { status: 400 });
    }
    const ok = await deleteAcademicDegree(id);
    if (!ok) {
      return NextResponse.json({ error: "Elemento non trovato" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/bio error:", err);
    return NextResponse.json({ error: "Errore durante l'eliminazione" }, { status: 500 });
  }
}
