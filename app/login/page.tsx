import { SiteFooter } from "@/components/site-footer";
import LoginForm from "./login-form";
import { accountDestination } from "@/lib/auth-redirect";
import { getPublicSupabaseConfig } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Metadata } from "next";
import { BrandLink } from "@/components/brand-mark";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Sign in",
  description:
    "Sign in to download MuteVault for Android. The website account does not sync the vault.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  const nextPath = accountDestination(params.next);
  const supabase = await createClient();
  const user = supabase ? (await supabase.auth.getUser()).data.user : null;
  if (user) redirect(nextPath);

  return (
    <div className="document-shell">
    <main className="auth-page">
      <BrandLink className="auth-wordmark" />
      <section className="auth-certificate">
        <div className="auth-copy">
          <span className="document-serial">Access document · MV-FREE</span>
          <h1>Claim your free copy.</h1>
          <p>
            Sign in with Google or your email and password to download MuteVault.
            Your account records the download and gives you
            an optional place to protect your recovery key. It does not sync
            or contain your Android vault.
          </p>
          <ul>
            <li>Free APK access</li>
            <li>Download history</li>
            <li>Encrypted recovery-key storage</li>
          </ul>
        </div>
        <div className="auth-stub">
          <p className="claim-label">Verify access</p>
          {params.error ? (
            <p className="auth-message auth-message-error">
              Sign-in could not be completed. Please try again.
            </p>
          ) : null}
          <LoginForm
            nextPath={nextPath}
            configured={Boolean(getPublicSupabaseConfig())}
          />
          <p className="auth-footnote">
            By continuing, you agree to the <Link href="/terms">Terms</Link>{" "}
            and acknowledge the <Link href="/privacy">Privacy policy</Link>.
            This creates a website account only. The Android app stays offline
            and does not sign in here.
          </p>
        </div>
      </section>
    </main>
    <SiteFooter />
    </div>
  );
}
