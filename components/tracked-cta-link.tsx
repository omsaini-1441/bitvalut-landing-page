"use client";

import { trackEvent } from "@/lib/analytics";
import Link from "next/link";
import type { ReactNode } from "react";

export function TrackedCtaLink({
  href,
  className,
  location,
  eventName = "cta_click",
  children,
}: {
  href: string;
  className?: string;
  location: string;
  eventName?: string;
  children: ReactNode;
}) {
  return (
    <Link
      className={className}
      href={href}
      onClick={() => trackEvent(eventName, { location, destination: href })}
    >
      {children}
    </Link>
  );
}
