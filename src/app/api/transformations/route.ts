import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import {
  getTransformations,
  addTransformation,
  updateTransformation,
  deleteTransformation,
} from "@/lib/store";

function clampNum(val: unknown, min: number, max: number, fallback: number): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export async function GET() {
  const list = await getTransformations();
  return NextResponse.json(list);
}

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const body = await req.json();
    if (!body.beforeImg || !body.afterImg) {
      return NextResponse.json(
        { error: "Immagine prima e immagine dopo sono obbligatorie" },
        { status: 400 }
      );
    }

    const payload = {
      title: typeof body.title === "string" && body.title.trim() ? body.title.trim() : "Trasformazione DFD",
      client: typeof body.client === "string" && body.client.trim() ? body.client.trim() : "Cliente DFD",
      duration:
        typeof body.duration === "string" && body.duration.trim()
          ? body.duration.trim()
          : "Percorso Personalizzato",
      details: typeof body.details === "string" ? body.details.trim() : "",
      beforeImg: String(body.beforeImg).trim(),
      afterImg: String(body.afterImg).trim(),
      beforePosX: clampNum(body.beforePosX, 0, 100, 50),
      beforePosY: clampNum(body.beforePosY, 0, 100, 50),
      beforeZoom: clampNum(body.beforeZoom, 1, 3, 1),
      afterPosX: clampNum(body.afterPosX, 0, 100, 50),
      afterPosY: clampNum(body.afterPosY, 0, 100, 50),
      afterZoom: clampNum(body.afterZoom, 1, 3, 1),
      stats: Array.isArray(body.stats) ? body.stats : [],
    };

    if (body.id) {
      const updated = await updateTransformation(Number(body.id), payload);
      revalidatePath("/");
      return NextResponse.json(updated);
    }

    const newItem = await addTransformation(payload);
    revalidatePath("/");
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
    revalidatePath("/");
    return NextResponse.json({ success });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Errore durante l'eliminazione";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
