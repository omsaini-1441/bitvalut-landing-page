"use client";

import { Analytics } from "@vercel/analytics/next";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";

function isPrivateRecoveryRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  return pathname.startsWith("/account") || pathname === "/login/reset";
}

function ensureGtagInitialized(gaId: string) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
  window.gtag("js", new Date());
  window.gtag("config", gaId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
}

export function SiteAnalytics({ gaId }: { gaId?: string }) {
  const pathname = usePathname();
  const initializedForId = useRef<string | null>(null);
  const cleanGaId = gaId?.trim();
  const validGaId = cleanGaId && /^G-[A-Z0-9]+$/i.test(cleanGaId) ? cleanGaId : undefined;
  const allowGaOnRoute = Boolean(validGaId) && !isPrivateRecoveryRoute(pathname);

  useEffect(() => {
    if (!allowGaOnRoute || !validGaId) return;
    if (initializedForId.current !== validGaId) {
      ensureGtagInitialized(validGaId);
      initializedForId.current = validGaId;
    }
    window.gtag?.("event", "page_view", {
      page_path: pathname,
      page_location: `${window.location.origin}${pathname}`,
      page_title: document.title,
    });
  }, [allowGaOnRoute, pathname, validGaId]);

  return (
    <>
      <Analytics
        beforeSend={(event) => {
          try {
            const url = new URL(event.url);
            return { ...event, url: `${url.origin}${url.pathname}` };
          } catch {
            return event;
          }
        }}
      />
      {allowGaOnRoute && validGaId ? (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(validGaId)}`}
          strategy="afterInteractive"
        />
      ) : null}
    </>
  );
}
