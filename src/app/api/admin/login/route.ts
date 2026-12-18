import { NextResponse } from "next/server";
import { SESSION_COOKIE, SESSION_MAX_AGE, checkCredentials, createSessionToken } from "@/lib/auth";

export async function POST(req: Request) {
  let body: { username?: string; password?: string } = {};
  try {
    body = await req.json();
  } catch {
    /* body vuoto */
  }

  const ok = await checkCredentials(String(body.username ?? ""), String(body.password ?? ""));
  if (!ok) {
    await new Promise((r) => setTimeout(r, 600)); // rallenta i tentativi a raffica
    return NextResponse.json({ error: "Credenziali non valide" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}
