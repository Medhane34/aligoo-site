// app/[lang]/about/OurWaySection.tsx
"use client";

import { useState } from "react";
import NextImage from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Quote, X } from "lucide-react";

import { OurWaySectionData } from "@/lib/about";

type Props = OurWaySectionData & { lang: "en" | "am" };

const OurWaySection = ({
  tabProblem,
  tabOurWay,
  problemHeadline,
  problemText,
  problemPoints = [],
  testimonialQuote,
  testimonialAuthor,
  testimonialRole,
  ourWayPoints = [],
  imageProblemUrl,
  imageOurWay1Url,
  imageOurWay2Url,
  lang,
}: Props) => {
  const [activeTab, setActiveTab] = useState<"problem" | "ourWay">("problem");
  const isAmharic = lang === "am";

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      {/* Brand glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 size-80 rounded-full bg-gradient-to-br from-brand-gradient-from/15 to-brand-gradient-to/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 size-80 rounded-full bg-gradient-to-br from-brand-gradient-to/15 to-brand-gradient-from/5 blur-3xl"
      />
      {/* Faded dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_70%)]"
      />

      <div className="relative container mx-auto px-4">
        {/* Segmented tab switcher */}
        <div className="flex justify-center">
          <div
            aria-label="Problem or our way"
            className="relative inline-flex items-center rounded-full border border-foreground/10 bg-foreground/[0.03] p-1.5"
            role="tablist"
          >
            {(
              [
                { key: "problem", label: tabProblem, icon: X },
                { key: "ourWay", label: tabOurWay, icon: Check },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.key;
              const Icon = tab.icon;

              return (
                <button
                  key={tab.key}
                  aria-selected={isActive}
                  className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary md:px-7 md:text-base ${
                    isActive
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground"
                  } ${isAmharic ? "font-amharicBody" : ""}`}
                  role="tab"
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                >
                  {isActive && (
                    <motion.span
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to shadow-[0_10px_25px_-8px_rgba(255,89,94,0.7)]"
                      layoutId="about-ourway-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Icon aria-hidden="true" className="relative size-4" />
                  <span className="relative">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 md:mt-14">
          <AnimatePresence mode="wait">
            {activeTab === "problem" ? (
              <motion.div
                key="problem"
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16"
                exit={{ opacity: 0, y: -16 }}
                initial={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                {/* Left: framed image + quote panel */}
                <div className="relative mx-auto w-full max-w-md pb-0 sm:pb-10 lg:mx-0">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-gradient-from/20 to-brand-gradient-to/10 blur-2xl"
                  />
                  <div className="relative rounded-[1.75rem] bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to p-[3px] shadow-2xl">
                    <div className="relative aspect-square overflow-hidden rounded-[calc(1.75rem-3px)] bg-foreground/5">
                      <NextImage
                        fill
                        alt={testimonialAuthor || "Problem" }
                        className="object-cover transition-transform duration-700 hover:scale-105"
                        sizes="(min-width: 1024px) 28rem, 90vw"
                        src={
                          imageProblemUrl ||
                          "/page-content-images/david-2.jpeg"
                        }
                      />
                    </div>
                  </div>

                  {(testimonialQuote || testimonialAuthor) && (
                    <div className="relative mt-4 rounded-2xl border border-foreground/10 bg-background-light/95 p-5 shadow-xl backdrop-blur md:p-6 sm:absolute sm:-bottom-0 sm:left-4 sm:right-4 sm:mt-0 dark:bg-background-dark/95">
                      <Quote
                        aria-hidden="true"
                        className="size-6 fill-brand-primary/20 text-brand-primary"
                      />
                      {testimonialQuote && (
                        <p
                          className={`mt-2 text-base italic leading-relaxed text-foreground ${
                            isAmharic ? "font-amharicBody text-lg" : ""
                          }`}
                        >
                          “{testimonialQuote}”
                        </p>
                      )}
                      {testimonialAuthor && (
                        <p className="mt-3 text-sm font-bold text-foreground">
                          {testimonialAuthor}
                          {testimonialRole && (
                            <span className="block text-xs font-medium text-muted-foreground">
                              {testimonialRole}
                            </span>
                          )}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Right: text + problem points */}
                <div>
                  <h2
                    className={`text-3xl font-black leading-tight tracking-tight text-foreground md:text-4xl ${
                      isAmharic ? "font-amharicHeading" : ""
                    }`}
                  >
                    {problemHeadline}
                  </h2>
                  {problemText && (
                    <p
                      className={`mt-4 text-base leading-relaxed text-muted-foreground md:text-lg ${
                        isAmharic ? "font-amharicBody text-lg" : ""
                      }`}
                    >
                      {problemText}
                    </p>
                  )}

                  <div className="mt-8 border-t border-foreground/10">
                    {(Array.isArray(problemPoints) ? problemPoints : []).map(
                      (point, i) => (
                        <motion.div
                          key={i}
                          className="group flex items-start gap-3 border-b border-foreground/10 py-4 transition-transform duration-300 hover:translate-x-1"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: i * 0.07 }}
                        >
                          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
                            <X aria-hidden="true" className="size-3.5" />
                          </span>
                          <span
                            className={`text-base font-semibold text-foreground md:text-lg ${
                              isAmharic ? "font-amharicBody" : ""
                            }`}
                          >
                            {String(point)}
                          </span>
                        </motion.div>
                      ),
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="ourWay"
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16"
                exit={{ opacity: 0, y: -16 }}
                initial={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                {/* Left: overlapping images with gradient glow */}
                <div className="relative mx-auto flex w-full max-w-md items-center justify-center py-6 lg:mx-0">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-br from-brand-gradient-from/25 to-brand-gradient-to/20 blur-3xl"
                  />
                  <motion.div
                    className="relative z-10 w-[58%] -rotate-3 transition-transform duration-500 hover:-rotate-1"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="rounded-2xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to p-[3px] shadow-2xl">
                      <div className="relative aspect-square overflow-hidden rounded-[calc(1rem-3px)] bg-foreground/5">
                        <NextImage
                          fill
                          alt="Our way visual one"
                          className="object-cover"
                          sizes="(min-width: 1024px) 16rem, 45vw"
                          src={
                            imageOurWay1Url ||
                            "/page-content-images/about-us-ourway-1.png"
                          }
                        />
                      </div>
                    </div>
                  </motion.div>
                  <motion.div
                    className="relative z-0 -ml-10 mt-12 w-[52%] rotate-3 transition-transform duration-500 hover:rotate-1"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.12 }}
                  >
                    <div className="rounded-2xl border border-foreground/10 bg-background-light p-1.5 shadow-xl dark:bg-background-dark">
                      <div className="relative aspect-square overflow-hidden rounded-xl bg-foreground/5">
                        <NextImage
                          fill
                          alt="Our way visual two"
                          className="object-cover"
                          sizes="(min-width: 1024px) 14rem, 40vw"
                          src={
                            imageOurWay2Url ||
                            "/page-content-images/about-us-ourway-2.png"
                          }
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Right: numbered way points */}
                <div className="border-t border-foreground/10">
                  {(Array.isArray(ourWayPoints) ? ourWayPoints : []).map(
                    (point, index) => (
                      <motion.div
                        key={index}
                        className="group flex items-start gap-4 border-b border-foreground/10 py-5 md:gap-6 md:py-6"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.08 }}
                      >
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to font-mono text-sm font-extrabold text-white shadow-[0_10px_25px_-10px_rgba(255,89,94,0.8)] transition-transform duration-300 group-hover:scale-110 md:size-12 md:text-base">
                          {point?.number}
                        </span>
                        <div className="min-w-0">
                          <h3
                            className={`text-lg font-bold text-foreground md:text-xl ${
                              isAmharic ? "font-amharicHeading" : ""
                            }`}
                          >
                            {point?.heading}
                          </h3>
                          <p
                            className={`mt-1.5 text-sm leading-relaxed text-muted-foreground md:text-base ${
                              isAmharic ? "font-amharicBody text-base" : ""
                            }`}
                          >
                            {point?.description}
                          </p>
                        </div>
                      </motion.div>
                    ),
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default OurWaySection;
