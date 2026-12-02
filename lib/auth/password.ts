export function passwordError(password: string): string | null {
  if (password.length < 8) return "Use a password of at least 8 characters.";
  if (new TextEncoder().encode(password).length > 72) {
    return "Use a password of at most 72 bytes.";
  }
  return null;
}
