import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const source = request.headers.get("sec-fetch-site");
  const referrer = request.headers.get("referer");
  const sameOrigin = source ? source === "same-origin" :
    referrer && URL.canParse(referrer) && new URL(referrer).origin === new URL(request.url).origin;
  if (!sameOrigin) return new Response(null, { status: 403 });
  const supabase = await createClient();
  await supabase?.auth.signOut();
  const response = NextResponse.redirect(new URL("/", request.url));
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
