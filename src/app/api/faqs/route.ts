import { NextResponse } from "next/server";
import { getFaqs, addFaq, updateFaq, deleteFaq } from "@/lib/store";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    const items = await getFaqs();
    return NextResponse.json(items);
  } catch (err) {
    console.error("GET /api/faqs error:", err);
    return NextResponse.json({ error: "Errore nel recupero delle FAQ" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const body = await request.json();
    if (!body.question || !body.answer) {
      return NextResponse.json(
        { error: "Domanda e risposta sono obbligatorie" },
        { status: 400 }
      );
    }
    const created = await addFaq({
      question: String(body.question).trim(),
      answer: String(body.answer).trim(),
    });
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("POST /api/faqs error:", err);
    return NextResponse.json({ error: "Errore nella creazione della FAQ" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const body = await request.json();
    const id = Number(body.id);
    if (!id) {
      return NextResponse.json({ error: "ID FAQ mancante" }, { status: 400 });
    }
    const updated = await updateFaq(id, {
      question: typeof body.question === "string" ? body.question.trim() : undefined,
      answer: typeof body.answer === "string" ? body.answer.trim() : undefined,
      sortOrder: typeof body.sortOrder === "number" ? body.sortOrder : undefined,
    });
    if (!updated) {
      return NextResponse.json({ error: "FAQ non trovata" }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (err) {
    console.error("PATCH /api/faqs error:", err);
    return NextResponse.json({ error: "Errore nell'aggiornamento della FAQ" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));
    if (!id) {
      return NextResponse.json({ error: "ID FAQ mancante" }, { status: 400 });
    }
    const ok = await deleteFaq(id);
    if (!ok) {
      return NextResponse.json({ error: "FAQ non trovata" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/faqs error:", err);
    return NextResponse.json({ error: "Errore durante l'eliminazione" }, { status: 500 });
  }
}
