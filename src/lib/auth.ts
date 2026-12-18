import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const SESSION_COOKIE = "dfd_admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 giorni

const enc = new TextEncoder();

function getConfig() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!username || !password || !secret || secret.length < 16) return null;
  return { username, password, secret };
}

function toHex(buf: ArrayBuffer) {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function hmac(secret: string, data: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  return toHex(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function sha256Hex(input: string) {
  return toHex(await crypto.subtle.digest("SHA-256", enc.encode(input)));
}

/**
 * Confronto a tempo costante.
 * Supporta ADMIN_PASSWORD sia in formato hashato `sha256:<salt>:<hex>`
 * sia in chiaro (retrocompatibilità).
 */
export async function checkCredentials(username: string, password: string) {
  const cfg = getConfig();
  if (!cfg) return false;

  const [u1, u2] = await Promise.all([
    hmac(cfg.secret, "u:" + username),
    hmac(cfg.secret, "u:" + cfg.username),
  ]);
  const userOk = safeEqual(u1, u2);

  let passOk = false;
  if (cfg.password.startsWith("sha256:")) {
    const parts = cfg.password.split(":");
    if (parts.length === 3 && parts[1] && parts[2]) {
      const computed = await sha256Hex(`${parts[1]}:${password}`);
      passOk = safeEqual(computed, parts[2]);
    }
  } else {
    const [p1, p2] = await Promise.all([
      hmac(cfg.secret, "p:" + password),
      hmac(cfg.secret, "p:" + cfg.password),
    ]);
    passOk = safeEqual(p1, p2);
  }

  return userOk && passOk;
}

export async function createSessionToken() {
  const cfg = getConfig();
  if (!cfg) throw new Error("Credenziali admin non configurate");
  const exp = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE;
  const sig = await hmac(cfg.secret, "session:" + exp);
  return `${exp}.${sig}`;
}

export async function verifySessionToken(token: string | undefined) {
  const cfg = getConfig();
  if (!cfg || !token) return false;
  const [expStr, sig] = token.split(".");
  const exp = Number(expStr);
  if (!sig || !Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  return safeEqual(sig, await hmac(cfg.secret, "session:" + exp));
}

export async function isAdmin() {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

/** Da usare nelle route API: restituisce una risposta 401 se non autenticato, altrimenti null. */
export async function requireAdmin() {
  if (await isAdmin()) return null;
  return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
}
