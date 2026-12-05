import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { serverFetch } from "@/lib/server-api";

export async function GET(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.redirect(new URL("/sign-in", req.url));

  const params = req.nextUrl.searchParams;
  const installationId = params.get("installation_id");
  const code = params.get("code");

  // Org installs that need an admin's approval arrive without an installation_id
  if (params.get("setup_action") === "request") {
    return NextResponse.redirect(new URL("/dashboard?pending=true", req.url));
  }
  if (!installationId) {
    return NextResponse.redirect(new URL("/dashboard?error=missing_installation", req.url));
  }

  try {
    const res = await serverFetch("/api/installations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ installationId: Number(installationId), code }),
    });
    if (!res.ok) {
      console.error("Failed to register installation:", res.status, await res.text());
      const reason = res.status === 403 ? "not_authorized" : "registration_failed";
      return NextResponse.redirect(new URL(`/dashboard?error=${reason}`, req.url));
    }
  } catch (err) {
    console.error("Error calling server:", err);
    return NextResponse.redirect(new URL("/dashboard?error=server_unreachable", req.url));
  }

  return NextResponse.redirect(new URL("/dashboard?connected=true", req.url));
}