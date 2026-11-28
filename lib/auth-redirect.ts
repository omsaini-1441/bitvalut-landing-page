const destinations = new Set(["/account", "/account/recovery", "/download"]);

export function accountDestination(value: unknown): string {
  if (typeof value === "string" && destinations.has(value)) return value;
  return "/account";
}
