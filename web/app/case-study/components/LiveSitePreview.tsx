"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  ExternalLink,
  Loader2,
  Monitor,
  MousePointerClick,
  RotateCcw,
  Smartphone,
  Tablet,
  X,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

import Container from "@/components/ui/Container";

import BrowserFrame from "./BrowserFrame";

type DeviceKey = "desktop" | "tablet" | "mobile";

const DEVICES: {
  key: DeviceKey;
  label: string;
  width: number;
  icon: typeof Monitor;
}[] = [
  { key: "desktop", label: "Desktop", width: 1280, icon: Monitor },
  { key: "tablet", label: "Tablet", width: 834, icon: Tablet },
  { key: "mobile", label: "Mobile", width: 390, icon: Smartphone },
];

/** If the site never reports "load", it most likely blocks embedding. */
const LOAD_TIMEOUT_MS = 8000;

/** Space kept free on each side so the device never touches the edge. */
const STAGE_GUTTER = 24;

type FrameStatus = "idle" | "loading" | "ready" | "blocked";

function safeHostname(url?: string): string | undefined {
  if (!url) return undefined;

  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}

interface LiveSitePreviewProps {
  url?: string;
  posterUrl?: string;
  posterAlt?: string;
  label?: string;
  /** false = screenshot only, never embed the site. */
  useLiveFrame?: boolean;
  heading?: string;
}

export default function LiveSitePreview({
  url,
  posterUrl,
  posterAlt,
  label,
  useLiveFrame = true,
  heading = "Explore the live site",
}: LiveSitePreviewProps) {
  const [isActive, setIsActive] = useState(false);
  const [device, setDevice] = useState<DeviceKey>("desktop");
  const [status, setStatus] = useState<FrameStatus>("idle");
  const [scale, setScale] = useState(1);
  const stageRef = useRef<HTMLDivElement>(null);

  const canEmbed = Boolean(url) && useLiveFrame;
  const deviceInfo = DEVICES.find((item) => item.key === device) ?? DEVICES[0];
  const deviceWidth = deviceInfo.width;
  const isDesktop = device === "desktop";
  const host = safeHostname(url);

  // Shrink the tablet/mobile shell so it always fits the column.
  useEffect(() => {
    const element = stageRef.current;

    if (!element) return;

    const update = () => {
      const available = element.clientWidth - STAGE_GUTTER;

      setScale(Math.min(1, Math.max(0.2, available / deviceWidth)));
    };

    update();

    const observer = new ResizeObserver(update);

    observer.observe(element);

    return () => observer.disconnect();
  }, [deviceWidth]);

  // A blocked iframe stays blank. Show the fallback instead after a wait.
  useEffect(() => {
    if (status !== "loading") return;

    const timer = window.setTimeout(() => setStatus("blocked"), LOAD_TIMEOUT_MS);

    return () => window.clearTimeout(timer);
  }, [status]);

  // Esc releases the mouse from the frame.
  useEffect(() => {
    if (!isActive) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsActive(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isActive]);

  if (!posterUrl && !canEmbed) return null;

  const startBrowsing = () => {
    setIsActive(true);
    setStatus("loading");
  };

  const stopBrowsing = () => {
    setIsActive(false);
    setStatus("idle");
  };

  // The live site renders at the true device width, then scales down to fit.
  const iframeStyle: React.CSSProperties | undefined =
    isDesktop || scale >= 1
      ? undefined
      : {
          height: `${100 / scale}%`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          width: deviceWidth,
        };

  const body = (
    <div
      className={`relative w-full bg-white dark:bg-gray-950 ${
        isDesktop
          ? "h-[65vh] max-h-[780px] min-h-[420px]"
          : "h-[65vh] max-h-[720px] min-h-[380px]"
      }`}
    >
      {/* Screenshot base layer */}
      {posterUrl && (
        <Image
          alt={posterAlt || "Home page of the live website"}
          className="object-cover object-top"
          fill
          priority={false}
          sizes="(max-width: 1024px) 100vw, 1100px"
          src={posterUrl}
        />
      )}

      {/* Live iframe, only after the user clicks */}
      {canEmbed && isActive && (
        <div
          className={`absolute top-0 left-0 overflow-hidden bg-white dark:bg-gray-900 ${
            iframeStyle ? "" : "h-full w-full"
          }`}
          style={iframeStyle}
        >
          <iframe
            className="h-full w-full border-0 bg-white"
            loading="lazy"
            onLoad={() => setStatus("ready")}
            src={url}
            title={`Live preview of ${label || "the client website"}`}
          />
        </div>
      )}

      {/* Loading hint, click-through so the site stays usable */}
      {canEmbed && isActive && status === "loading" && (
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-gray-900/80 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur">
            <Loader2 aria-hidden="true" className="animate-spin" size={12} />
            Loading the site
          </span>
        </div>
      )}

      {/* Click to browse overlay */}
      {canEmbed && !isActive && status !== "blocked" && (
        <div
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 p-6 text-center ${
            posterUrl
              ? "bg-gradient-to-t from-black/60 via-black/20 to-black/40"
              : "bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900"
          }`}
        >
          {!posterUrl && (
            <div className="mb-1 flex flex-col items-center gap-1">
              <span className="text-[10px] font-semibold tracking-[0.18em] text-gray-400 uppercase dark:text-gray-500">
                {deviceInfo.label} preview
              </span>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                {host || label || "Client website"}
              </span>
            </div>
          )}

          <button
            className={`hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-xl ring-1 ring-black/10 transition-transform hover:scale-[1.03] sm:inline-flex ${
              posterUrl
                ? "bg-white text-gray-900"
                : "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
            }`}
            onClick={startBrowsing}
            type="button"
          >
            <MousePointerClick aria-hidden="true" size={16} />
            Browse inside the frame
          </button>
          <a
            className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-xl ring-1 ring-black/10 sm:hidden ${
              posterUrl
                ? "bg-white text-gray-900"
                : "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
            }`}
            href={url}
            rel="noopener noreferrer"
            target="_blank"
          >
            Open the live site
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <span
            className={`text-[11px] font-medium tracking-wide ${
              posterUrl ? "text-white/80" : "text-gray-500 dark:text-gray-400"
            }`}
          >
            Scroll inside the window to see every section
          </span>
        </div>
      )}

      {/* Blocked by the site itself */}
      {canEmbed && status === "blocked" && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-gray-950/85 p-8 text-center text-white">
          <p className="max-w-sm text-sm font-medium">
            This website does not allow other sites to show it inside a frame.
            Open it in a new tab to browse it.
          </p>
          <a
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-gray-900"
            href={url}
            rel="noopener noreferrer"
            target="_blank"
          >
            Open in a new tab
            <ExternalLink aria-hidden="true" size={15} />
          </a>
          <button
            className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white"
            onClick={() => {
              setStatus("loading");
            }}
            type="button"
          >
            <RotateCcw aria-hidden="true" size={12} />
            Try again
          </button>
        </div>
      )}

      {/* No URL, or live frame turned off: screenshot only */}
      {posterUrl && !canEmbed && (
        <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center bg-gradient-to-t from-black/60 to-transparent p-6">
          {url && (
            <a
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-xl"
              href={url}
              rel="noopener noreferrer"
              target="_blank"
            >
              Visit the live site
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          )}
        </div>
      )}
    </div>
  );

  return (
    <section
      className="scroll-mt-24 border-y border-gray-200 bg-gray-50 py-16 sm:py-20 dark:border-white/10 dark:bg-gray-900/40"
      id="live-preview"
    >
      <Container>
        {/* Header */}
        <div className="mx-auto mb-8 flex max-w-3xl flex-col items-center gap-3 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-gray-500 uppercase dark:border-white/10 dark:bg-gray-900 dark:text-gray-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live preview
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-white">
            {heading}
          </h2>
          {canEmbed && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              <span className="hidden sm:inline">
                Click the frame to browse the real site. Press Esc to come back
                to this page.
              </span>
              <span className="sm:hidden">
                Tap the button to open the real site in a new tab.
              </span>
            </p>
          )}
        </div>

        {/* Controls */}
        <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
            <span className="hidden sm:inline">
              {posterUrl ? "Home page" : "Live site"}
            </span>
            {canEmbed && isActive && (
              <button
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-2.5 py-1 text-[11px] text-gray-600 transition-colors hover:text-gray-900 dark:border-white/15 dark:bg-white/5 dark:text-gray-300 dark:hover:text-white"
                onClick={stopBrowsing}
                type="button"
              >
                <X aria-hidden="true" size={12} />
                Exit frame
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {canEmbed && (
              <div
                aria-label="Preview size"
                className="hidden items-center gap-0.5 rounded-lg border border-gray-200 bg-white p-1 sm:flex dark:border-white/10 dark:bg-gray-900"
                role="group"
              >
                {DEVICES.map((item) => {
                  const Icon = item.icon;
                  const isCurrent = item.key === device;

                  return (
                    <button
                      aria-pressed={isCurrent}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                        isCurrent
                          ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                          : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                      }`}
                      key={item.key}
                      onClick={() => setDevice(item.key)}
                      title={`${item.label} view`}
                      type="button"
                    >
                      <Icon aria-hidden="true" size={13} />
                      <span className="hidden md:inline">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {url && (
              <a
                className="inline-flex items-center gap-1.5 rounded-lg bg-gray-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
                href={url}
                rel="noopener noreferrer"
                target="_blank"
              >
                Visit live site
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Stage: browser window on desktop, device shell on tablet and mobile */}
        <div ref={stageRef} className="relative w-full">
          {isDesktop ? (
            <BrowserFrame label={label} url={url}>
              {body}
            </BrowserFrame>
          ) : (
            <div className="flex justify-center">
              <div
                className={`overflow-hidden bg-gray-900 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.5)] ring-[10px] ring-gray-900 dark:ring-gray-700 ${
                  device === "mobile" ? "rounded-[2.5rem]" : "rounded-[1.75rem]"
                }`}
                style={{ width: Math.round(deviceWidth * scale) }}
              >
                {body}
              </div>
            </div>
          )}
        </div>

        <p className="mt-3 text-center text-[11px] text-gray-400 sm:hidden dark:text-gray-500">
          Small screens show a screenshot. Use &quot;Visit live site&quot; to
          open the real page.
        </p>
      </Container>
    </section>
  );
}
