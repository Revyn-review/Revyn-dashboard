import { NextResponse } from "next/server";
import { serverFetch } from "@/lib/server-api";

export async function DELETE() {
  try {
    const res = await serverFetch("/api/installations", { method: "DELETE" });
    return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
}