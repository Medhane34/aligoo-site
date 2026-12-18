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
import { webCaseStudyUi, type WebCaseStudyUi } from "@/content/webCaseStudy";
import { splitLastWord } from "@/app/case-study/web/shared";

import BrowserFrame from "./BrowserFrame";

type DeviceKey = "desktop" | "tablet" | "mobile";

const DEVICES: {
  key: DeviceKey;
  width: number;
  icon: typeof Monitor;
}[] = [
  { key: "desktop", width: 1280, icon: Monitor },
  { key: "tablet", width: 834, icon: Tablet },
  { key: "mobile", width: 390, icon: Smartphone },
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
  copy?: WebCaseStudyUi["preview"];
}

export default function LiveSitePreview({
  url,
  posterUrl,
  posterAlt,
  label,
  useLiveFrame = true,
  heading,
  copy,
}: LiveSitePreviewProps) {
  const t = copy ?? webCaseStudyUi.en.preview;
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
  const displayHeading = heading || t.heading;

  const deviceLabel =
    device === "desktop" ? t.desktop : device === "tablet" ? t.tablet : t.mobile;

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

  const { lead, accent } = splitLastWord(displayHeading);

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
          alt={posterAlt || t.homeAlt}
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
            title={t.previewOf.replace("{label}", label || host || t.addressFallback)}
          />
        </div>
      )}

      {/* Loading hint, click-through so the site stays usable */}
      {canEmbed && isActive && status === "loading" && (
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-gray-900/80 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur">
            <Loader2 aria-hidden="true" className="animate-spin" size={12} />
            {t.loading}
          </span>
        </div>
      )}

      {/* Click to browse overlay */}
      {canEmbed && !isActive && status !== "blocked" && (
        <div
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 p-6 text-center ${
            posterUrl
              ? "bg-gradient-to-t from-black/65 via-black/20 to-black/40"
              : "bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900"
          }`}
        >
          {!posterUrl && (
            <div className="mb-1 flex flex-col items-center gap-1">
              <span className="text-[10px] font-semibold tracking-[0.18em] text-gray-400 uppercase dark:text-gray-500">
                {deviceLabel}
              </span>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                {host || label || t.addressFallback}
              </span>
            </div>
          )}

          <button
            className={`hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-xl ring-1 ring-black/10 transition-transform hover:scale-[1.03] sm:inline-flex ${
              posterUrl
                ? "bg-white text-gray-900"
                : "bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to text-white"
            }`}
            onClick={startBrowsing}
            type="button"
          >
            <MousePointerClick aria-hidden="true" size={16} />
            {t.browseInside}
          </button>
          <a
            className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-xl ring-1 ring-black/10 sm:hidden ${
              posterUrl
                ? "bg-white text-gray-900"
                : "bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to text-white"
            }`}
            href={url}
            rel="noopener noreferrer"
            target="_blank"
          >
            {t.openLiveSite}
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <span
            className={`text-[11px] font-medium tracking-wide ${
              posterUrl ? "text-white/85" : "text-gray-500 dark:text-gray-400"
            }`}
          >
            {t.scrollInside}
          </span>
        </div>
      )}

      {/* Blocked by the site itself */}
      {canEmbed && status === "blocked" && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-gray-950/85 p-8 text-center text-white">
          <p className="max-w-sm text-sm font-medium">{t.blockedText}</p>
          <a
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-4 py-2.5 text-sm font-semibold text-white"
            href={url}
            rel="noopener noreferrer"
            target="_blank"
          >
            {t.openInNewTab}
            <ExternalLink aria-hidden="true" size={15} />
          </a>
          <button
            className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white"
            onClick={() => setStatus("loading")}
            type="button"
          >
            <RotateCcw aria-hidden="true" size={12} />
            {t.tryAgain}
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
              {t.visit}
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          )}
        </div>
      )}
    </div>
  );

  return (
    <section
      className="scroll-mt-32 border-y border-brand-primary/10 bg-gradient-to-b from-brand-primary/[0.04] via-transparent to-brand-gradient-to/[0.04] py-16 sm:py-20"
      id="live-preview"
    >
      <Container>
        {/* Header */}
        <div className="mx-auto mb-8 flex max-w-3xl flex-col items-center gap-3 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/25 bg-brand-primary/[0.07] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary">
            <span
              aria-hidden
              className="size-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
            />
            {t.eyebrow}
          </span>
          <h2 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            {lead ? (
              <>
                {lead}{" "}
                <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
                  {accent}
                </span>
              </>
            ) : (
              <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
                {accent}
              </span>
            )}
          </h2>
          {canEmbed && (
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {t.description}
            </p>
          )}
        </div>

        {/* Controls */}
        <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
            <span className="hidden sm:inline">
              {posterUrl ? t.homePage : t.liveSite}
            </span>
            {canEmbed && isActive && (
              <button
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/25 bg-background-light px-2.5 py-1 text-[11px] font-semibold text-neutral-700 transition-colors hover:border-brand-primary/50 hover:text-brand-primary dark:bg-white/5 dark:text-neutral-200"
                onClick={stopBrowsing}
                type="button"
              >
                <X aria-hidden="true" size={12} />
                {t.exitFrame}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {canEmbed && (
              <div
                aria-label={t.deviceLabel}
                className="hidden items-center gap-0.5 rounded-full border border-black/10 bg-background-light p-1 sm:flex dark:border-white/10 dark:bg-white/[0.04]"
                role="group"
              >
                {DEVICES.map((item) => {
                  const Icon = item.icon;
                  const isCurrent = item.key === device;
                  const itemLabel =
                    item.key === "desktop"
                      ? t.desktop
                      : item.key === "tablet"
                        ? t.tablet
                        : t.mobile;

                  return (
                    <button
                      aria-pressed={isCurrent}
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                        isCurrent
                          ? "bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_6px_16px_-6px_rgba(255,89,94,0.7)]"
                          : "text-neutral-500 hover:text-brand-primary dark:text-neutral-400"
                      }`}
                      key={item.key}
                      onClick={() => setDevice(item.key)}
                      title={itemLabel}
                      type="button"
                    >
                      <Icon aria-hidden="true" size={13} />
                      <span className="hidden md:inline">{itemLabel}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {url && (
              <a
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-3.5 py-2 text-xs font-bold text-white shadow-[0_8px_20px_-8px_rgba(255,89,94,0.65)] transition-transform hover:-translate-y-0.5"
                href={url}
                rel="noopener noreferrer"
                target="_blank"
              >
                {t.visit}
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Stage: browser window on desktop, device shell on tablet and mobile */}
        <div ref={stageRef} className="relative w-full">
          {isDesktop ? (
            <BrowserFrame
              addressFallback={t.addressFallback}
              label={label}
              openLabel={t.openNewTab}
              openShortLabel={t.openShort}
              url={url}
            >
              {body}
            </BrowserFrame>
          ) : (
            <div className="flex justify-center">
              <div
                className={`overflow-hidden bg-gray-900 shadow-[0_30px_80px_-20px_rgba(255,89,94,0.45)] ring-[10px] ring-gray-900 dark:ring-gray-700 ${
                  device === "mobile" ? "rounded-[2.5rem]" : "rounded-[1.75rem]"
                }`}
                style={{ width: Math.round(deviceWidth * scale) }}
              >
                {body}
              </div>
            </div>
          )}
        </div>

        <p className="mt-3 text-center text-[11px] text-neutral-400 sm:hidden dark:text-neutral-500">
          {t.smallScreenNote}
        </p>
      </Container>
    </section>
  );
}
