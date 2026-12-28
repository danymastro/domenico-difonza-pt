import { NextResponse } from "next/server";
import type { R2Bucket } from "@cloudflare/workers-types";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { requireAdmin } from "@/lib/auth";

interface R2Env {
  BUCKET?: R2Bucket;
}

const ALLOWED_MIME_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
  "application/pdf": "pdf",
};

const ALLOWED_FOLDERS = new Set(["transformations", "blog", "papers", "uploads"]);
const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_PDF_SIZE_BYTES = 20 * 1024 * 1024; // 20 MB

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const rawFolder = String(formData.get("folder") || "uploads").toLowerCase();
    const folder = ALLOWED_FOLDERS.has(rawFolder) ? rawFolder : "uploads";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Nessun file immagine ricevuto." }, { status: 400 });
    }

    const ext = ALLOWED_MIME_TYPES[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: "Formato non supportato. Usa JPG, PNG, WebP, AVIF, GIF o PDF." },
        { status: 400 }
      );
    }

    const maxBytes = file.type === "application/pdf" ? MAX_PDF_SIZE_BYTES : MAX_IMAGE_SIZE_BYTES;
    if (file.size === 0 || file.size > maxBytes) {
      return NextResponse.json(
        {
          error:
            file.type === "application/pdf"
              ? "Dimensione PDF non valida (massimo 20 MB)."
              : "Dimensione file non valida (massimo 10 MB).",
        },
        { status: 400 }
      );
    }

    const { env } = await getCloudflareContext({ async: true });
    const bucket = (env as unknown as R2Env).BUCKET;

    if (!bucket) {
      return NextResponse.json(
        {
          error:
            "Binding Cloudflare R2 (BUCKET) non configurato. Verifica wrangler.jsonc e il bucket dfd-studio-assets.",
        },
        { status: 500 }
      );
    }

    const uniqueId = crypto.randomUUID().slice(0, 12);
    const key = `${folder}/${Date.now()}-${uniqueId}.${ext}`;
    const arrayBuffer = await file.arrayBuffer();

    await bucket.put(key, arrayBuffer, {
      httpMetadata: {
        contentType: file.type,
        cacheControl: "public, max-age=31536000, immutable",
      },
      customMetadata: {
        originalName: file.name.slice(0, 120),
      },
    });

    const publicBase = process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.replace(/\/+$/, "");
    const url = publicBase ? `${publicBase}/${key}` : `/api/media/${key}`;

    return NextResponse.json(
      {
        url,
        key,
        size: file.size,
        contentType: file.type,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("R2 upload error:", err);
    return NextResponse.json(
      { error: "Errore durante il caricamento su Cloudflare R2." },
      { status: 500 }
    );
  }
}
