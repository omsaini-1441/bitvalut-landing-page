const destinations = new Set([
  "/account",
  "/account/recovery",
  "/download",
  "/login/reset",
]);

function readDestination(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function accountDestination(value: unknown): string {
  if (typeof value !== "string" || value.length > 200) return "/account";
  const destination = readDestination(value);
  return destinations.has(destination) ? destination : "/account";
}
