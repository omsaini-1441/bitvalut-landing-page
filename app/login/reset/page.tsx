import { SiteFooter } from "@/components/site-footer";
import ResetForm from "./reset-form";
import { createClient } from "@/lib/supabase/server";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false, follow: false },
};

export default async function ResetPasswordPage() {
  const supabase = await createClient();
  const user = supabase ? (await supabase.auth.getUser()).data.user : null;
  if (!user) redirect("/login?next=/login/reset");

  return (
    <div className="document-shell">
      <main className="auth-page">
        <Link className="auth-wordmark" href="/">
          MuteVault
        </Link>
        <section className="auth-certificate">
          <div className="auth-copy">
            <span className="document-serial">Access document · Password</span>
            <h1>Choose a new password.</h1>
            <p>
              This changes the password for your website account. It does not
              change the master password inside the Android app, and it does
              not unlock the vault.
            </p>
          </div>
          <div className="auth-stub">
            <p className="claim-label">New password</p>
            <ResetForm />
            <p className="auth-footnote">
              The reset link signs you in for this step. Saving, revealing, or
              deleting a recovery key also requires a fresh sign-in.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
