import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { getResearchList, addResearch, updateResearch, deleteResearch } from "@/lib/store";

function normalizeSlug(raw: string) {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-|-$/g, "");
}

function isSlugConflict(err: unknown) {
  const msg = err instanceof Error ? err.message : "";
  return /unique|slug/i.test(msg);
}

export async function GET() {
  const list = await getResearchList();
  return NextResponse.json(list);
}

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const body = await req.json();
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const abstract = typeof body.abstract === "string" ? body.abstract.trim() : "";
    if (!title || !abstract) {
      return NextResponse.json({ error: "Titolo e abstract sono obbligatori" }, { status: 400 });
    }
    const slug =
      typeof body.slug === "string" && body.slug.trim()
        ? normalizeSlug(body.slug)
        : normalizeSlug(title);
    const newItem = await addResearch({
      title,
      slug,
      abstract,
      fullContent: body.fullContent || "",
      authors: body.authors || "Domenico Di Fonza",
      journal: body.journal || "",
      year: body.year ? Number(body.year) : new Date().getFullYear(),
      doi: body.doi || "",
      category: body.category || "Biomeccanica",
      keyFindings: body.keyFindings || "",
      pdfUrl: typeof body.pdfUrl === "string" && body.pdfUrl.trim() ? body.pdfUrl.trim() : undefined,
      imageUrl: body.imageUrl || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
      isFeatured: Boolean(body.isFeatured),
      color: typeof body.color === "string" && body.color.trim() ? body.color.trim() : undefined,
    });
    revalidatePath("/");
    revalidatePath("/research");
    revalidatePath(`/research/${newItem.slug}`);
    return NextResponse.json(newItem, { status: 201 });
  } catch (err: unknown) {
    if (isSlugConflict(err)) {
      return NextResponse.json({ error: "Esiste già un paper con questo slug URL" }, { status: 409 });
    }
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
      return NextResponse.json({ error: "ID pubblicazione mancante" }, { status: 400 });
    }
    if (body.title !== undefined && !String(body.title).trim()) {
      return NextResponse.json({ error: "Titolo e abstract sono obbligatori" }, { status: 400 });
    }
    if (body.abstract !== undefined && !String(body.abstract).trim()) {
      return NextResponse.json({ error: "Titolo e abstract sono obbligatori" }, { status: 400 });
    }

    const patch: Parameters<typeof updateResearch>[1] = {};
    if (typeof body.title === "string") patch.title = body.title.trim();
    if (typeof body.slug === "string") {
      const normalized = normalizeSlug(body.slug);
      if (normalized) patch.slug = normalized;
    }
    if (typeof body.abstract === "string") patch.abstract = body.abstract.trim();
    if (typeof body.fullContent === "string") patch.fullContent = body.fullContent.trim();
    if (typeof body.authors === "string") patch.authors = body.authors.trim();
    if (typeof body.journal === "string") patch.journal = body.journal.trim();
    if (body.year !== undefined) {
      const yr = Number(body.year);
      if (Number.isFinite(yr) && yr > 0) patch.year = yr;
    }
    if (typeof body.volume === "string") patch.volume = body.volume.trim();
    if (typeof body.doi === "string") patch.doi = body.doi.trim();
    if (typeof body.doiUrl === "string") patch.doiUrl = body.doiUrl.trim();
    if (typeof body.category === "string") patch.category = body.category.trim();
    if (typeof body.keyFindings === "string") patch.keyFindings = body.keyFindings.trim();
    if (typeof body.citation === "string") patch.citation = body.citation.trim();
    if (typeof body.pmid === "string") patch.pmid = body.pmid.trim();
    if (typeof body.pdfUrl === "string") patch.pdfUrl = body.pdfUrl.trim() || undefined;
    if (typeof body.imageUrl === "string") patch.imageUrl = body.imageUrl.trim() || undefined;
    if (typeof body.isFeatured === "boolean") patch.isFeatured = body.isFeatured;
    if (body.color !== undefined) {
      patch.color = typeof body.color === "string" && body.color.trim() ? body.color.trim() : undefined;
    }

    const updated = await updateResearch(id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Pubblicazione non trovata" }, { status: 404 });
    }
    revalidatePath("/");
    revalidatePath("/research");
    revalidatePath(`/research/${updated.slug}`);
    return NextResponse.json(updated);
  } catch (err: unknown) {
    if (isSlugConflict(err)) {
      return NextResponse.json({ error: "Esiste già un paper con questo slug URL" }, { status: 409 });
    }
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
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID mancante" }, { status: 400 });
    }
    const success = await deleteResearch(Number(id));
    revalidatePath("/");
    revalidatePath("/research");
    return NextResponse.json({ success });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Errore durante l'eliminazione";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
