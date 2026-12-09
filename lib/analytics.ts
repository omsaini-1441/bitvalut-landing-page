import { track } from "@vercel/analytics";

type EventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, params?: EventParams) {
  if (typeof window === "undefined") return;

  try {
    track(name, params);
  } catch {
    // Ignore client analytics errors so UX is never interrupted.
  }

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", name, params ?? {});
    }
  } catch {
    // Ignore client analytics errors so UX is never interrupted.
  }
}
