import { NextResponse } from "next/server";
import { siteUrl } from "@/lib/env";
import { unsubscribeByToken } from "@/lib/weekly-report-prefs";

export const dynamic = "force-dynamic";

// Ein-Klick-Abmeldung (RFC 8058): Mailprogramme schicken einen POST an die Adresse aus der
// Kopfzeile List-Unsubscribe. Ein normaler Aufruf im Browser landet auf der Bestätigungsseite.
export async function POST(request: Request) {
  const ok = await unsubscribeByToken(new URL(request.url).searchParams.get("t"));
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
}

export async function GET(request: Request) {
  const t = new URL(request.url).searchParams.get("t") ?? "";
  return NextResponse.redirect(`${siteUrl()}/abbestellen?t=${encodeURIComponent(t)}`);
}
