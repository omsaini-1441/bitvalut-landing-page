const envelopeSteps = [
  ["01", "Phone vault", "Encrypted on your Android device.", "Never leaves the phone"],
  ["02", "Recovery key", "Optional. Shown once during setup.", ""],
  ["03", "AES-256-GCM", "Data key wrapped by the server KEK.", ""],
  ["04", "Database", "Ciphertext only. Not the vault.", ""],
] as const;

export function EnvelopeDiagram() {
  return (
    <ol className="envelope" aria-label="How a saved recovery key is stored">
      {envelopeSteps.map(([serial, title, detail, note]) => (
        <li key={serial}>
          <span className="envelope-serial">{serial}</span>
          <div>
            <strong>{title}</strong>
            <p>{detail}</p>
            {note ? <span className="ledger-status">{note}</span> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
