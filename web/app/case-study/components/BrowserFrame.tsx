"use client";

import { Lock } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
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
}

/**
 * A browser window shell: dots, address bar, and an open-in-new-tab link.
 */
export default function BrowserFrame({
  url,
  label,
  className = "",
  children,
}: BrowserFrameProps) {
  const address = label || safeHostname(url) || "Live site";

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_30px_80px_-20px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-gray-900 ${className}`}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-100 px-3 py-2.5 sm:px-4 dark:border-white/10 dark:bg-gray-800">
        <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57] sm:h-3 sm:w-3" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e] sm:h-3 sm:w-3" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840] sm:h-3 sm:w-3" />
        </div>

        <div className="mx-auto flex min-w-0 flex-1 items-center gap-2 rounded-md bg-white px-2.5 py-1 text-[11px] text-gray-500 ring-1 ring-black/5 sm:max-w-md sm:px-3 sm:text-xs dark:bg-gray-900 dark:text-gray-400 dark:ring-white/10">
          <Lock aria-hidden="true" className="shrink-0" size={11} />
          <span className="truncate">{address}</span>
        </div>

        {url && (
          <a
            aria-label="Open the live site in a new tab"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-gray-600 transition-colors hover:bg-white hover:text-gray-900 sm:text-xs dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
            href={url}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="hidden sm:inline">Open in new tab</span>
            <span className="sm:hidden">Open</span>
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        )}
      </div>

      {children}
    </div>
  );
}
