"use client";

import { trackEvent } from "@/lib/analytics";
import { passwordError } from "@/lib/auth/password";
import { createClient } from "@/lib/supabase/client";
import { FormEvent, useState } from "react";

export default function LoginForm({
  nextPath,
  configured,
}: {
  nextPath: string;
  configured: boolean;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"password" | "forgot">("password");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  function rememberDestination(path: string) {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `bv-next=${encodeURIComponent(path)}; Path=/; Max-Age=3600; SameSite=Lax${secure}`;
    return `${window.location.origin}/auth/callback`;
  }

  async function signInWithGoogle() {
    const supabase = createClient();
    if (!supabase) return;
    trackEvent("auth_start", { method: "google" });
    setStatus("loading");
    setMessage("");
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: rememberDestination(nextPath),
        skipBrowserRedirect: true,
      },
    });
    if (error || !data.url) {
      setStatus("error");
      setMessage(error?.message ?? "Google sign-in did not start.");
      return;
    }
    window.location.assign(data.url);
  }

  async function signInWithPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    trackEvent("auth_start", { method: "email_signin" });
    setStatus("loading");
    setMessage("");
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (error || !data.session) {
      setStatus("error");
      setMessage(
        error?.code === "email_not_confirmed"
          ? "Confirm the link in your inbox, then sign in with your password."
          : "That email and password did not match an account.",
      );
      return;
    }
    window.location.assign(nextPath);
  }

  async function createAccount() {
    const supabase = createClient();
    if (!supabase) return;
    trackEvent("auth_start", { method: "email_signup" });
    setStatus("loading");
    setMessage("");
    const rejected = passwordError(password);
    if (rejected) {
      setStatus("error");
      setMessage(rejected);
      return;
    }
    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: { emailRedirectTo: rememberDestination(nextPath) },
    });
    if (error) {
      setStatus("error");
      setMessage("Account creation could not be completed. Try signing in or try again later.");
      return;
    }
    if (!data.session) {
      setStatus("idle");
      setMessage("Check your inbox for a confirmation link, or sign in if you already have an account.");
      return;
    }
    window.location.assign(nextPath);
  }

  async function sendResetLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    setStatus("loading");
    setMessage("");
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: rememberDestination("/login/reset"),
    });
    if (error) {
      setStatus("error");
      setMessage("The reset link could not be sent. Wait a moment and try again.");
      return;
    }
    setStatus("idle");
    setMessage("If that email has an account, a reset link is on the way. Open it in this browser.");
  }

  if (!configured) {
    return (
      <div className="auth-message auth-message-error">
        Sign-in is temporarily unavailable. Please try again later.
      </div>
    );
  }

  if (mode === "forgot") {
    return (
      <div className="login-controls">
        <form onSubmit={sendResetLink}>
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
          />
          <button className="button button-stamp" disabled={status === "loading"}>
            {status === "loading" ? "Working…" : "Send reset link"}
          </button>
          <button
            className="text-button"
            type="button"
            onClick={() => {
              setMode("password");
              setMessage("");
              setStatus("idle");
            }}
          >
            Back to sign in
          </button>
        </form>
        {message ? (
          <p
            className={`auth-message ${status === "error" ? "auth-message-error" : ""}`}
            role="status"
          >
            {message}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="login-controls">
      <button
        className="auth-provider"
        type="button"
        onClick={signInWithGoogle}
        disabled={status === "loading"}
      >
        <span className="google-g">G</span>
        Continue with Google
      </button>
      <div className="auth-divider">
        <span>or use a password</span>
      </div>
      <form onSubmit={signInWithPassword}>
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="At least 8 characters"
        />
        <div className="email-row">
          <button className="button button-stamp" disabled={status === "loading"}>
            {status === "loading" ? "Working…" : "Sign in"}
          </button>
          <button
            className="button button-primary"
            type="button"
            disabled={status === "loading"}
            onClick={createAccount}
          >
            Create account
          </button>
        </div>
        <button
          className="text-button"
          type="button"
          onClick={() => {
            setMode("forgot");
            setMessage("");
            setStatus("idle");
          }}
        >
          Forgot password?
        </button>
        <p className="auth-footnote">
          When you create an account, you may need to confirm your email
          before signing in with your password.
        </p>
      </form>
      {message ? (
        <p
          className={`auth-message ${status === "error" ? "auth-message-error" : ""}`}
          role="status"
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
