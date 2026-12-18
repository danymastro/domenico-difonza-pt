import { NextResponse } from "next/server";
import type { R2Bucket } from "@cloudflare/workers-types";
import { getCloudflareContext } from "@opennextjs/cloudflare";

interface R2Env {
  BUCKET?: R2Bucket;
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ key: string[] }> }
) {
  try {
    const { key: segments } = await context.params;
    if (!segments || segments.length === 0) {
      return NextResponse.json({ error: "Chiave file mancante" }, { status: 400 });
    }

    // Prevent path traversal
    if (segments.some((s) => s === ".." || s === "." || s.includes("\\"))) {
      return NextResponse.json({ error: "Percorso non valido" }, { status: 400 });
    }

    const objectKey = segments.join("/");
    const { env } = await getCloudflareContext({ async: true });
    const bucket = (env as unknown as R2Env).BUCKET;

    if (!bucket) {
      return NextResponse.json({ error: "Storage R2 non disponibile" }, { status: 503 });
    }

    const object = await bucket.get(objectKey);
    if (!object) {
      return NextResponse.json({ error: "Immagine non trovata" }, { status: 404 });
    }

    const headers = new Headers();
    headers.set(
      "content-type",
      object.httpMetadata?.contentType || "application/octet-stream"
    );
    if (object.httpMetadata?.contentDisposition) {
      headers.set("content-disposition", object.httpMetadata.contentDisposition);
    }
    headers.set("etag", object.httpEtag);
    headers.set(
      "cache-control",
      object.httpMetadata?.cacheControl || "public, max-age=31536000, immutable"
    );

    return new NextResponse(object.body as ReadableStream, {
      status: 200,
      headers,
    });
  } catch (err) {
    console.error("R2 media read error:", err);
    return NextResponse.json({ error: "Errore lettura media" }, { status: 500 });
  }
}
