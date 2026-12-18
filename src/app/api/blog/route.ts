import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { getBlogPosts, addBlogPost, updateBlogPost, deleteBlogPost } from "@/lib/store";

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
  const posts = await getBlogPosts();
  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const body = await req.json();
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const content = typeof body.content === "string" ? body.content.trim() : "";
    if (!title || !content) {
      return NextResponse.json({ error: "Titolo e contenuto sono obbligatori" }, { status: 400 });
    }
    const slug =
      typeof body.slug === "string" && body.slug.trim()
        ? normalizeSlug(body.slug)
        : normalizeSlug(title);
    const newPost = await addBlogPost({
      title,
      slug,
      excerpt: body.excerpt || content.slice(0, 150) + "...",
      content,
      category: body.category || "Allenamento",
      readTime: body.readTime || "5 min",
      imageUrl: body.imageUrl || "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
      isPublished: body.isPublished !== undefined ? Boolean(body.isPublished) : true,
    });
    revalidatePath("/blog");
    revalidatePath(`/blog/${newPost.slug}`);
    return NextResponse.json(newPost, { status: 201 });
  } catch (err: unknown) {
    if (isSlugConflict(err)) {
      return NextResponse.json({ error: "Esiste già un articolo con questo slug URL" }, { status: 409 });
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
      return NextResponse.json({ error: "ID articolo mancante" }, { status: 400 });
    }
    if (body.title !== undefined && !String(body.title).trim()) {
      return NextResponse.json({ error: "Titolo e contenuto sono obbligatori" }, { status: 400 });
    }
    if (body.content !== undefined && !String(body.content).trim()) {
      return NextResponse.json({ error: "Titolo e contenuto sono obbligatori" }, { status: 400 });
    }

    const patch: Parameters<typeof updateBlogPost>[1] = {};
    if (typeof body.title === "string") patch.title = body.title.trim();
    if (typeof body.slug === "string") {
      const normalized = normalizeSlug(body.slug);
      if (normalized) patch.slug = normalized;
    }
    if (typeof body.excerpt === "string") patch.excerpt = body.excerpt.trim();
    if (typeof body.content === "string") patch.content = body.content.trim();
    if (typeof body.category === "string") patch.category = body.category.trim();
    if (typeof body.readTime === "string") patch.readTime = body.readTime.trim();
    if (typeof body.imageUrl === "string") patch.imageUrl = body.imageUrl.trim() || undefined;
    if (typeof body.isPublished === "boolean") patch.isPublished = body.isPublished;

    const updated = await updateBlogPost(id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Articolo non trovato" }, { status: 404 });
    }
    revalidatePath("/blog");
    revalidatePath(`/blog/${updated.slug}`);
    return NextResponse.json(updated);
  } catch (err: unknown) {
    if (isSlugConflict(err)) {
      return NextResponse.json({ error: "Esiste già un articolo con questo slug URL" }, { status: 409 });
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
    const success = await deleteBlogPost(Number(id));
    revalidatePath("/blog");
    return NextResponse.json({ success });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Errore durante l'eliminazione";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
