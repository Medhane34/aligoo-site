// app/[lang]/about/MeaningSection.tsx
"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";

type Props = {
  mainHeading: string;
  pronunciation: string;
  definitionLines: string[];
  tagline: string;
  audioUrl?: string;
  lang: "en" | "am";
};

const MeaningSection = ({
  mainHeading,
  pronunciation,
  definitionLines = [],
  tagline,
  audioUrl,
  lang,
}: Props) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const isAmharic = lang === "am";

  const labels = isAmharic
    ? {
        eyebrow: "ትርጉሙ",
        listen: "አጠራሩን ይስሙ",
        definition: "ትርጓሜ",
      }
    : {
        eyebrow: "The meaning",
        listen: "Hear how we say it",
        definition: "Definition",
      };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      aria-label="Meaning of Aligoo"
      className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24"
    >
      {/* Brand glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 size-80 rounded-full bg-gradient-to-br from-brand-gradient-from/15 to-brand-gradient-to/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 size-80 rounded-full bg-gradient-to-br from-brand-gradient-to/15 to-brand-gradient-from/5 blur-3xl"
      />
      {/* Faded dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_70%)]"
      />

      <div className="relative container mx-auto px-4">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: dictionary headword */}
          <motion.div
            className="lg:sticky lg:top-28 lg:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/25 bg-brand-primary/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-primary">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
              />
              {labels.eyebrow}
            </span>

            <h2
              className={`mt-5 bg-gradient-to-r from-brand-gradient-from via-brand-primary to-brand-gradient-to bg-clip-text text-3xl font-black leading-[1.15] tracking-tight text-transparent sm:text-4xl lg:text-5xl ${
                isAmharic ? "font-amharicHeading leading-snug" : ""
              }`}
              dangerouslySetInnerHTML={{ __html: mainHeading }}
            />

            {/* Pronunciation play button */}
            <button
              aria-label={labels.listen}
              aria-pressed={isPlaying}
              className="group mt-6 inline-flex items-center gap-3 rounded-full border border-foreground/10 bg-foreground/[0.03] px-5 py-3 text-left transition-colors duration-300 hover:border-brand-primary/40 hover:bg-brand-primary/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              type="button"
              onClick={toggleAudio}
            >
              <span className="flex h-5 w-6 items-end justify-center gap-[3px]">
                {isPlaying ? (
                  [0, 1, 2].map((bar) => (
                    <motion.span
                      key={bar}
                      animate={{ height: [6, 18, 8, 16, 6] }}
                      className="w-[3px] rounded-full bg-gradient-to-t from-brand-gradient-from to-brand-gradient-to"
                      transition={{
                        duration: 0.9,
                        repeat: Infinity,
                        delay: bar * 0.12,
                        ease: "easeInOut",
                      }}
                    />
                  ))
                ) : (
                  <Volume2
                    aria-hidden="true"
                    className="size-5 text-brand-primary transition-transform duration-300 group-hover:scale-110"
                  />
                )}
              </span>
              <span className="min-w-0">
                <span
                  className={`block text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground ${
                    isAmharic ? "font-amharicBody text-xs" : ""
                  }`}
                >
                  {labels.listen}
                </span>
                <span
                  className={`block text-base font-semibold text-foreground underline decoration-brand-primary/50 decoration-2 underline-offset-4 ${
                    isAmharic ? "font-amharicBody" : ""
                  }`}
                >
                  {pronunciation}
                </span>
              </span>
            </button>

            {tagline && (
              <p
                className={`mt-8 border-l-2 border-brand-primary/40 pl-4 text-sm italic leading-relaxed text-muted-foreground md:text-base ${
                  isAmharic ? "font-amharicBody text-base md:text-lg" : ""
                }`}
              >
                {tagline}
              </p>
            )}

            <audio
              ref={audioRef}
              preload="auto"
              src={audioUrl || "/aligoo-pro.mp4"}
              onEnded={() => setIsPlaying(false)}
              onPause={() => setIsPlaying(false)}
            >
              <track kind="captions" />
            </audio>
          </motion.div>

          {/* Right: dictionary definition rows, no cards */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span
                className={`text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground ${
                  isAmharic ? "font-amharicBody text-xs" : ""
                }`}
              >
                {labels.definition}
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-brand-primary/40 to-transparent"
              />
            </div>

            <div className="mt-4 border-t border-foreground/10">
              {definitionLines.map((line, index) => {
                const isLast = index === definitionLines.length - 1;
                const isPunch = index >= definitionLines.length - 2;

                return (
                  <motion.div
                    key={index}
                    className="flex items-start gap-4 border-b border-foreground/10 py-5 md:gap-6 md:py-6"
                    initial={{ opacity: 0, x: 20 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.06,
                      ease: "easeOut",
                    }}
                    viewport={{ once: true, amount: 0.4 }}
                    whileInView={{ opacity: 1, x: 0 }}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 font-mono text-xs font-bold tabular-nums text-brand-primary md:text-sm"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p
                      className={`min-w-0 flex-1 leading-relaxed ${
                        isLast
                          ? "bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-xl font-black text-transparent md:text-3xl"
                          : isPunch
                            ? "text-lg font-bold text-foreground md:text-2xl"
                            : "text-base text-foreground/75 md:text-lg"
                      } ${isAmharic ? "font-amharicBody" : ""}`}
                      dangerouslySetInnerHTML={{ __html: line }}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeaningSection;
