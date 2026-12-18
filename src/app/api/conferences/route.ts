import { NextResponse } from "next/server";
import { getConferences } from "@/lib/store";

export async function GET() {
  const conferences = await getConferences();
  return NextResponse.json(conferences);
}
