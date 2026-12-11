"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Globe,
  Layers,
  MousePointerClick,
  Users,
} from "lucide-react";

import HeadingAtom from "@/components/atoms/HeadingAtom";
import BadgeAtom from "@/components/atoms/BadgeAtom";
import ButtonAtom from "@/components/atoms/ButtonAtom";
import Container from "@/components/ui/Container";

interface CaseStudyHeroProps {
  title: string;
  subtitle?: string; // Client Name
  mainImageUrl?: string;
  liveSiteUrl?: string;
  servicesList?: string[];
  projectDuration?: string;
  /** "web" = light, product-style hero with a browser mockup. */
  variant?: "default" | "web";
  clientName?: string;
  excerpt?: string;
  browserLabel?: string;
}

function safeHostname(url?: string): string | undefined {
  if (!url) return undefined;

  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}

function WebHero({
  title,
  subtitle,
  mainImageUrl,
  liveSiteUrl,
  servicesList,
  projectDuration,
  clientName,
  excerpt,
  browserLabel,
}: CaseStudyHeroProps) {
  const address = browserLabel || safeHostname(liveSiteUrl) || "client website";

  return (
    <section className="relative overflow-hidden bg-white pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24 dark:bg-gray-950">
      {/* Soft brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-gradient-to-b from-rose-500/10 via-rose-300/5 to-transparent dark:from-rose-500/20 dark:via-rose-900/10"
      />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Copy */}
          <div>
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-gray-500 uppercase backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-gray-400">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                {clientName || subtitle || "Web Design Case Study"}
              </span>
            </motion.div>

            <motion.h1
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-4xl leading-[1.05] font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white"
              initial={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              {title}
            </motion.h1>

            {excerpt && (
              <motion.p
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-300"
                initial={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                {excerpt}
              </motion.p>
            )}

            {/* Meta chips */}
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500 dark:text-gray-400"
              initial={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              {projectDuration && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock aria-hidden="true" size={14} />
                  {projectDuration}
                </span>
              )}
              {servicesList && servicesList.length > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <Layers aria-hidden="true" size={14} />
                  {servicesList.join(" · ")}
                </span>
              )}
            </motion.div>

            {/* Actions */}
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
              initial={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <a
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gray-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
                href="#live-preview"
              >
                <MousePointerClick aria-hidden="true" size={16} />
                Browse the website
              </a>
              {liveSiteUrl && (
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 px-6 py-3.5 text-sm font-semibold text-gray-900 transition-colors hover:border-gray-900 dark:border-white/20 dark:text-white dark:hover:border-white"
                  href={liveSiteUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Visit live site
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              )}
            </motion.div>
          </div>

          {/* Browser mockup */}
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="relative"
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-tr from-rose-500/25 via-fuchsia-400/10 to-amber-300/25 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_40px_90px_-30px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-gray-900">
              <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-100 px-4 py-2.5 dark:border-white/10 dark:bg-gray-800">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 truncate rounded bg-white px-2 py-0.5 text-[10px] text-gray-500 dark:bg-gray-900 dark:text-gray-400">
                  {address}
                </span>
              </div>
              <div className="relative aspect-[4/3] w-full">
                {mainImageUrl ? (
                  <Image
                    alt={title}
                    className="object-cover object-top"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 560px"
                    src={mainImageUrl}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-rose-100 to-amber-50 text-sm text-gray-400 dark:from-gray-800 dark:to-gray-900">
                    Website preview
                  </div>
                )}
              </div>
            </div>
            {liveSiteUrl && (
              <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-gray-200 bg-white px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-gray-500 uppercase shadow-sm dark:border-white/10 dark:bg-gray-900 dark:text-gray-400">
                Scroll it below ↓
              </span>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default function CaseStudyHero({
  title,
  subtitle,
  mainImageUrl,
  liveSiteUrl,
  servicesList,
  projectDuration,
  variant = "default",
  clientName,
  excerpt,
  browserLabel,
}: CaseStudyHeroProps) {
  if (variant === "web") {
    return (
      <WebHero
        browserLabel={browserLabel}
        clientName={clientName}
        excerpt={excerpt}
        liveSiteUrl={liveSiteUrl}
        mainImageUrl={mainImageUrl}
        projectDuration={projectDuration}
        servicesList={servicesList}
        subtitle={subtitle}
        title={title}
      />
    );
  }

  return (
    <div className="relative w-full h-[90vh] min-h-[600px] flex flex-col justify-end overflow-hidden bg-gray-900 text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {mainImageUrl && (
          <Image
            fill
            priority
            alt={title}
            className="object-cover opacity-60"
            src={mainImageUrl}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      <Container className="relative z-10 pb-12 sm:pb-24">
        <div className="max-w-4xl space-y-6">
          {/* Badge: Client Name or Service */}
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <BadgeAtom
              className="border-white/20 text-white/80 backdrop-blur-md"
              variant="outline"
            >
              {subtitle || "Case Study"}
            </BadgeAtom>
          </motion.div>

          {/* Title */}
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <HeadingAtom
              as="h1"
              className="text-white drop-shadow-lg leading-tight"
              size="2xl"
              title={title}
            />
          </motion.div>

          {/* Action Button */}
          {liveSiteUrl && (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <a href={liveSiteUrl} rel="noopener noreferrer" target="_blank">
                <ButtonAtom
                  className="mt-4"
                  icon={<ArrowRight size={20} />}
                  iconPosition="right"
                  size="lg"
                  variant="primary"
                >
                  Visit Live Site
                </ButtonAtom>
              </a>
            </motion.div>
          )}
        </div>

        {/* Project At A Glance Bar */}
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 sm:mt-20 p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Services */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-white/60 text-sm uppercase tracking-wider font-medium">
              <Layers size={16} /> Services
            </div>
            <div className="text-white font-medium">
              {servicesList && servicesList.length > 0
                ? servicesList.join(", ")
                : "Digital Service"}
            </div>
          </div>

          {/* Duration */}
          {projectDuration && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/60 text-sm uppercase tracking-wider font-medium">
                <Clock size={16} /> Duration
              </div>
              <div className="text-white font-medium">{projectDuration}</div>
            </div>
          )}

          {/* Live Link (Text version) */}
          {liveSiteUrl && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/60 text-sm uppercase tracking-wider font-medium">
                <Globe size={16} /> Live Site
              </div>
              <a
                className="text-brand-primary-light hover:underline font-medium truncate block"
                href={liveSiteUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                {new URL(liveSiteUrl).hostname}
              </a>
            </div>
          )}

          {/* Team (Subtitle fallback if no team data yet) */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-white/60 text-sm uppercase tracking-wider font-medium">
              <Users size={16} /> Team
            </div>
            <div className="text-white font-medium">Aligoo Digital Team</div>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}
