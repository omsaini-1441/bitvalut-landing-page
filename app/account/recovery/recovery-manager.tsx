"use client";

import { ChangeEvent, useActionState, useState } from "react";
import {
  parseRecoveryKeyFile,
  recoveryKeyFileContents,
  RECOVERY_KEY_FILENAME,
} from "@/lib/recovery-key-file";
import {
  deleteRecoveryKey,
  revealRecoveryKey,
  saveRecoveryKey,
  type RecoveryActionState,
} from "./actions";

const initialState: RecoveryActionState = { status: "idle" };

function Status({ state }: { state: RecoveryActionState }) {
  return state.message ? (
    <p
      className={`auth-message ${state.status === "error" ? "auth-message-error" : ""}`}
      role="status"
    >
      {state.message}
    </p>
  ) : null;
}

function downloadKeyFile(recoveryKey: string) {
  const contents = recoveryKeyFileContents(recoveryKey);
  if (!contents) return false;
  const url = URL.createObjectURL(
    new Blob([contents], { type: "text/plain;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = RECOVERY_KEY_FILENAME;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

export default function RecoveryManager({
  hasKey,
  updatedAt,
  integrity,
  configured,
}: {
  hasKey: boolean;
  updatedAt: string | null;
  integrity: "ok" | "failed" | null;
  configured: boolean;
}) {
  const [mode, setMode] = useState<"status" | "save" | "delete">(
    hasKey ? "status" : "save",
  );
  const [saveState, saveAction, saving] = useActionState(
    saveRecoveryKey,
    initialState,
  );
  const [revealState, revealAction, revealing] = useActionState(
    revealRecoveryKey,
    initialState,
  );
  const [deleteState, deleteAction, deleting] = useActionState(
    deleteRecoveryKey,
    initialState,
  );
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [keyText, setKeyText] = useState("");
  const [fileNote, setFileNote] = useState("");

  async function readKeyFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setKeyText("");
    const parsed = parseRecoveryKeyFile(await file.text(), file.size);
    if (parsed.status === "error") {
      setFileNote(parsed.error);
      return;
    }
    setKeyText(parsed.recoveryKey);
    setFileNote(file.name);
  }

  function exportKeyFile(recoveryKey: string) {
    if (!downloadKeyFile(recoveryKey)) return;
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2000);
  }

  if (!configured) {
    return (
      <div className="auth-message auth-message-error">
        Recovery-key storage is temporarily unavailable. Please try again later.
      </div>
    );
  }

  if (mode === "save") {
    return (
      <form action={saveAction} className="recovery-form">
        <label htmlFor="recoveryKey">Recovery key from the app</label>
        <textarea
          id="recoveryKey"
          name="recoveryKey"
          rows={5}
          required
          minLength={16}
          maxLength={512}
          autoComplete="off"
          spellCheck={false}
          placeholder="Paste the key MuteVault showed during setup"
          value={keyText}
          onChange={(event) => setKeyText(event.target.value)}
        />
        <div className="file-key-row">
          <label className="file-key" htmlFor="recovery-file">
            Or choose the text file you saved
            <input
              id="recovery-file"
              type="file"
              accept=".txt,.key,text/plain"
              onChange={readKeyFile}
            />
          </label>
          <button
            className="text-button"
            type="button"
            disabled={!keyText}
            onClick={() => exportKeyFile(keyText)}
          >
            {downloaded ? "Downloaded" : "Download as file"}
          </button>
        </div>
        {fileNote ? (
          <p
            className={`auth-message ${fileNote.startsWith("That file") ? "auth-message-error" : ""}`}
          >
            {fileNote}
          </p>
        ) : null}
        <p className="auth-footnote file-key-note">
          Download saves a plain <code>{RECOVERY_KEY_FILENAME}</code> file. The
          same file can be chosen later in this form.
        </p>
        <label htmlFor="save-confirmation">
          Type <strong>SAVE</strong> to confirm
        </label>
        <input
          id="save-confirmation"
          name="confirmation"
          autoComplete="off"
          required
        />
        <div className="form-actions">
          <button className="button button-primary" disabled={saving}>
            {saving ? "Encrypting…" : hasKey ? "Replace saved key" : "Save to this account"}
          </button>
          {hasKey ? (
            <button
              className="text-button"
              type="button"
              onClick={() => setMode("status")}
            >
              Cancel
            </button>
          ) : null}
        </div>
        <Status state={saveState} />
      </form>
    );
  }

  if (mode === "delete") {
    return (
      <form action={deleteAction} className="recovery-form danger-form">
        <p>
          This removes the encrypted recovery key from your account. It does not
          change anything inside the Android app.
        </p>
        <label htmlFor="delete-confirmation">
          Type <strong>DELETE</strong> to confirm
        </label>
        <input id="delete-confirmation" name="confirmation" required />
        <div className="form-actions">
          <button className="button button-alarm" disabled={deleting}>
            {deleting ? "Deleting…" : "Delete saved key"}
          </button>
          <button
            className="text-button"
            type="button"
            onClick={() => setMode("status")}
          >
            Cancel
          </button>
        </div>
        <Status state={deleteState} />
      </form>
    );
  }

  return (
    <div className="recovery-status">
      <div className="key-status-line">
        <span>Stored state</span>
        <strong>
          {integrity === "ok"
            ? "Encrypted copy checks out"
            : integrity === "failed"
              ? "Saved copy failed its integrity check"
              : "Encrypted copy saved"}
        </strong>
      </div>
      <div className="key-status-line">
        <span>Last updated</span>
        <strong>
          {updatedAt
            ? new Intl.DateTimeFormat(undefined, {
                dateStyle: "medium",
                timeStyle: "short",
              }).format(new Date(updatedAt))
            : "Just now"}
        </strong>
      </div>
      {integrity === "failed" ? (
        <p className="auth-message auth-message-error">
          This account cannot open the saved copy. Replace it with the key
          from the phone, or delete it.
        </p>
      ) : revealState.recoveryKey ? (
        <div className="revealed-key">
          <span>Recovery key</span>
          <code>{revealState.recoveryKey}</code>
          <div className="form-actions">
            <button
              className="text-button"
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(revealState.recoveryKey ?? "");
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              }}
            >
              {copied ? "Copied" : "Copy key"}
            </button>
            <button
              className="text-button"
              type="button"
              onClick={() => exportKeyFile(revealState.recoveryKey ?? "")}
            >
              {downloaded ? "Downloaded" : "Download as file"}
            </button>
          </div>
        </div>
      ) : (
        <form action={revealAction}>
          <button className="button button-primary" disabled={revealing}>
            {revealing ? "Checking…" : "Reveal saved key"}
          </button>
          <p className="auth-footnote">
            Reveal stays available for 10 minutes after you sign in.
          </p>
        </form>
      )}
      <Status state={revealState} />
      <div className="form-actions">
        <button className="text-button" type="button" onClick={() => setMode("save")}>
          Replace key
        </button>
        <button
          className="text-button danger-link"
          type="button"
          onClick={() => setMode("delete")}
        >
          Delete key
        </button>
      </div>
    </div>
  );
}
