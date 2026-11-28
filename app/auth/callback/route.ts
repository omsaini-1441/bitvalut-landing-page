import { createClient } from "@/lib/supabase/server";
import { accountDestination } from "@/lib/auth-redirect";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const jar = await cookies();
  const remembered = jar.get("bv-next")?.value ?? null;
  const nextPath = accountDestination(url.searchParams.get("next") ?? remembered);
  const supabase = await createClient();

  const redirect = (path: string) => {
    const response = NextResponse.redirect(new URL(path, url.origin));
    response.cookies.set("bv-next", "", { path: "/", maxAge: 0 });
    return response;
  };

  if (code && supabase) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return redirect(nextPath);
  }

  const loginUrl = new URL("/login", url.origin);
  loginUrl.searchParams.set("error", "callback");
  loginUrl.searchParams.set("next", nextPath);
  const response = NextResponse.redirect(loginUrl);
  response.cookies.set("bv-next", "", { path: "/", maxAge: 0 });
  return response;
}
