"use client";

import { useActionState } from "react";
import { updatePassword, type ResetState } from "./actions";

const initialState: ResetState = { status: "idle" };

export default function ResetForm() {
  const [state, action, pending] = useActionState(updatePassword, initialState);

  return (
    <div className="login-controls">
    <form action={action}>
      <label htmlFor="password">New password</label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        minLength={8}
      />
      <label htmlFor="confirmation">Confirm password</label>
      <input
        id="confirmation"
        name="confirmation"
        type="password"
        autoComplete="new-password"
        required
        minLength={8}
      />
      <button className="button button-primary" disabled={pending}>
        {pending ? "Saving…" : "Save password"}
      </button>
      {state.message ? (
        <p className="auth-message auth-message-error" role="status">
          {state.message}
        </p>
      ) : null}
    </form>
    </div>
  );
}
