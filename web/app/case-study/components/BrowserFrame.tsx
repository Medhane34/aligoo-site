"use client";

import { ArrowUpRight, Lock } from "lucide-react";
import React from "react";

function safeHostname(url?: string): string | undefined {
  if (!url) return undefined;

  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}

interface BrowserFrameProps {
  url?: string;
  /** Text for the address bar. Falls back to the URL hostname. */
  label?: string;
  className?: string;
  children: React.ReactNode;
  openLabel?: string;
  openShortLabel?: string;
  addressFallback?: string;
}

/**
 * A browser window shell: dots, address bar, and an open-in-new-tab link.
 */
export default function BrowserFrame({
  url,
  label,
  className = "",
  children,
  openLabel = "Open in new tab",
  openShortLabel = "Open",
  addressFallback = "Live site",
}: BrowserFrameProps) {
  const address = label || safeHostname(url) || addressFallback;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-brand-primary/20 bg-white shadow-[0_30px_80px_-24px_rgba(255,89,94,0.45)] dark:bg-neutral-950 ${className}`}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-white/5 bg-neutral-950 px-3 py-2.5 sm:px-4">
        <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57] sm:h-3 sm:w-3" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e] sm:h-3 sm:w-3" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840] sm:h-3 sm:w-3" />
        </div>

        <div className="mx-auto flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-gray-300 sm:max-w-md sm:px-3 sm:text-xs">
          <Lock
            aria-hidden="true"
            className="shrink-0 text-brand-primary"
            size={11}
          />
          <span className="truncate">{address}</span>
        </div>

        {url && (
          <a
            aria-label={openLabel}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-semibold text-gray-300 transition-colors hover:bg-white/10 hover:text-white sm:text-xs"
            href={url}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="hidden sm:inline">{openLabel}</span>
            <span className="sm:hidden">{openShortLabel}</span>
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        )}
      </div>

      {children}
    </div>
  );
}
