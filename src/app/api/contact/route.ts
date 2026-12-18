import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getContacts, addContact, updateContactStatus } from "@/lib/store";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const contacts = await getContacts();
  return NextResponse.json(contacts);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.name || !body.email) {
      return NextResponse.json({ error: "Nome ed email sono obbligatori" }, { status: 400 });
    }
    const newContact = await addContact({
      name: body.name,
      email: body.email,
      phone: body.phone || "",
      goal: body.goal || "",
      message: body.message || "",
    });
    return NextResponse.json(newContact, { status: 201 });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Errore durante l'invio del messaggio";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const body = await req.json();
    if (!body.id || !body.status) {
      return NextResponse.json({ error: "ID e stato sono obbligatori" }, { status: 400 });
    }
    const updated = await updateContactStatus(Number(body.id), body.status);
    return NextResponse.json({ success: updated });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Errore durante l'aggiornamento";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
