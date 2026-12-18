import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getTransformations, addTransformation, updateTransformation, deleteTransformation } from "@/lib/store";

export async function GET() {
  const list = await getTransformations();
  return NextResponse.json(list);
}

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const body = await req.json();
    if (!body.title || !body.beforeImg || !body.afterImg) {
      return NextResponse.json(
        { error: "Titolo, immagine prima e immagine dopo sono obbligatori" },
        { status: 400 }
      );
    }

    if (body.id) {
      const updated = await updateTransformation(Number(body.id), {
        title: body.title,
        client: body.client || "Cliente DFD",
        duration: body.duration || "Percorso Personalizzato",
        details: body.details || "",
        beforeImg: body.beforeImg,
        afterImg: body.afterImg,
        stats: body.stats || [],
      });
      return NextResponse.json(updated);
    }

    const newItem = await addTransformation({
      title: body.title,
      client: body.client || "Cliente DFD",
      duration: body.duration || "Percorso Personalizzato",
      details: body.details || "",
      beforeImg: body.beforeImg,
      afterImg: body.afterImg,
      stats: body.stats || [],
    });
    return NextResponse.json(newItem, { status: 201 });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Errore interno del server";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID mancante" }, { status: 400 });
    }
    const success = await deleteTransformation(Number(id));
    return NextResponse.json({ success });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Errore durante l'eliminazione";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
