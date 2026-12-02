"use server";

import { passwordError } from "@/lib/auth/password";
import { hasRecentSignIn } from "@/lib/auth/recent-sign-in";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type ResetState = {
  status: "idle" | "error";
  message?: string;
};

export async function updatePassword(
  _previous: ResetState,
  formData: FormData,
): Promise<ResetState> {
  const supabase = await createClient();
  const user = supabase ? (await supabase.auth.getUser()).data.user : null;
  if (!supabase || !user) {
    return {
      status: "error",
      message: "Open the reset link from your email, then choose a new password.",
    };
  }
  if (!hasRecentSignIn(user.last_sign_in_at)) {
    return {
      status: "error",
      message: "This sign-in is too old for a password change. Request a new reset link and open it in this browser.",
    };
  }

  const password = String(formData.get("password") ?? "");
  const confirmation = String(formData.get("confirmation") ?? "");
  const rejected = passwordError(password);
  if (rejected) return { status: "error", message: rejected };
  if (password !== confirmation) {
    return { status: "error", message: "The two passwords do not match." };
  }

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    return {
      status: "error",
      message: "The password could not be changed. Request a new reset link and try again.",
    };
  }

  redirect("/account");
}
