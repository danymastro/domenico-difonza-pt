import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import {
  getConferences,
  addConference,
  updateConference,
  deleteConference,
} from "@/lib/store";
import type { ConferencePresentation } from "@/lib/types";

const VALID_TYPES: ConferencePresentation["type"][] = [
  "Presentazione Orale",
  "Presentazione Poster",
  "Invited Speaker",
];

function sanitizeType(raw: unknown): ConferencePresentation["type"] {
  if (typeof raw === "string" && VALID_TYPES.includes(raw as ConferencePresentation["type"])) {
    return raw as ConferencePresentation["type"];
  }
  return "Presentazione Poster";
}

export async function GET() {
  const conferences = await getConferences();
  return NextResponse.json(conferences);
}

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const body = await req.json();
    const event = typeof body.event === "string" ? body.event.trim() : "";
    const title = typeof body.title === "string" ? body.title.trim() : event;
    const date = typeof body.date === "string" ? body.date.trim() : "";
    const location = typeof body.location === "string" ? body.location.trim() : "";
    if (!event || !date || !location) {
      return NextResponse.json(
        { error: "Nome congresso, luogo e data sono obbligatori" },
        { status: 400 }
      );
    }

    const created = await addConference({
      title: title || event,
      event,
      edition: typeof body.edition === "string" && body.edition.trim() ? body.edition.trim() : `${event} · ${location}`,
      date,
      location,
      type: sanitizeType(body.type),
      authors: typeof body.authors === "string" ? body.authors.trim() : "Domenico Di Fonza",
      topic: typeof body.topic === "string" ? body.topic.trim() : "",
      badge: typeof body.badge === "string" ? body.badge.trim() : date,
      international: Boolean(body.international),
      color: typeof body.color === "string" && body.color.trim() ? body.color.trim() : undefined,
      logoUrl: typeof body.logoUrl === "string" && body.logoUrl.trim() ? body.logoUrl.trim() : undefined,
    });
    revalidatePath("/research");
    return NextResponse.json(created, { status: 201 });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Errore interno del server";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const body = await req.json();
    const id = Number(body.id);
    if (!Number.isFinite(id) || id <= 0) {
      return NextResponse.json({ error: "ID congresso mancante" }, { status: 400 });
    }

    const patch: Partial<Omit<ConferencePresentation, "id">> = {};
    if (typeof body.title === "string") patch.title = body.title.trim();
    if (typeof body.event === "string") patch.event = body.event.trim();
    if (typeof body.edition === "string") patch.edition = body.edition.trim();
    if (typeof body.date === "string") patch.date = body.date.trim();
    if (typeof body.location === "string") patch.location = body.location.trim();
    if (body.type !== undefined) patch.type = sanitizeType(body.type);
    if (typeof body.authors === "string") patch.authors = body.authors.trim();
    if (typeof body.topic === "string") patch.topic = body.topic.trim();
    if (typeof body.badge === "string") patch.badge = body.badge.trim();
    if (typeof body.international === "boolean") patch.international = body.international;
    if (body.color !== undefined) {
      patch.color = typeof body.color === "string" && body.color.trim() ? body.color.trim() : undefined;
    }
    if (body.logoUrl !== undefined) {
      patch.logoUrl = typeof body.logoUrl === "string" && body.logoUrl.trim() ? body.logoUrl.trim() : undefined;
    }

    const updated = await updateConference(id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Congresso non trovato" }, { status: 404 });
    }
    revalidatePath("/research");
    return NextResponse.json(updated);
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Errore durante l'aggiornamento";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}

export const PUT = PATCH;

export async function DELETE(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get("id"));
    if (!Number.isFinite(id) || id <= 0) {
      return NextResponse.json({ error: "ID mancante" }, { status: 400 });
    }
    const success = await deleteConference(id);
    revalidatePath("/research");
    return NextResponse.json({ success });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Errore durante l'eliminazione";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
