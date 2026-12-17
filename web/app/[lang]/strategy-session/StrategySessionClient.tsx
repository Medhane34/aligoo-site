"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  MessageCircle,
  RotateCcw,
  Sparkles,
} from "lucide-react";

import BadgeAtom from "@/components/atoms/BadgeAtom";
import ButtonAtom from "@/components/atoms/ButtonAtom";
import { trackEvent } from "@/lib/analytics";
import type {
  StrategySessionData,
  StrategyStep,
} from "@/lib/strategySessionFallbacks";

const inputClasses =
  "w-full rounded-xl border border-foreground/15 bg-foreground/[0.04] px-4 py-3.5 text-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-transparent transition-all dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/30";

const secondaryButtonClasses =
  "inline-flex items-center justify-center gap-1.5 rounded-full border border-foreground/15 px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-brand-primary/50 hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary disabled:pointer-events-none disabled:opacity-40";

function validateField(
  step: StrategyStep,
  value: string,
  copy: StrategySessionData["copy"],
): string {
  const v = (value || "").trim();

  if (!v) return step.required ? copy.form.requiredError : "";

  if (step.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
    return copy.form.invalidEmail;
  }

  if (step.type === "phone" && v.replace(/\D/g, "").length < 7) {
    return copy.form.invalidPhone;
  }

  return "";
}

export default function StrategySessionClient({
  data,
  lang,
}: {
  data: StrategySessionData;
  lang: "en" | "am";
}) {
  const { copy, steps } = data;
  const reviewIndex = steps.length;
  const totalSteps = steps.length + 1;
  const storageKey = `aligoo-strategy-session-v1-${lang}`;
  const isAmharic = lang === "am";

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [step, setStep] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [resumed, setResumed] = useState(false);
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [showExitModal, setShowExitModal] = useState(false);
  const [exitSaved, setExitSaved] = useState(false);

  const exitEnabledRef = useRef(false);
  const exitShownRef = useRef(false);
  const formRef = useRef<HTMLDivElement>(null);

  const isReview = step === reviewIndex;
  const current = isReview ? null : steps[step];
  const progress = Math.round(((step + 1) / totalSteps) * 100);

  const currentValue = current ? answers[current.fieldKey] || "" : "";
  const currentError =
    current && hydrated
      ? validateField(current, currentValue, copy)
      : "";
  const showError = Boolean(touched && current && currentError);

  const latestRef = useRef({ answers, step, submitted, progress });
  latestRef.current = { answers, step, submitted, progress };

  const fill = (template: string) => {
    const name =
      (answers.name || "").trim().split(/\s+/)[0] ||
      (isAmharic ? "ወዳጄ" : "friend");

    return (template || "").replace(/\{(\w+)\}/g, (_, key) => {
      if (key === "name") return name;
      if (key === "current") return String(step + 1);
      if (key === "total") return String(totalSteps);
      if (key === "progress") return String(progress);
      return `{${key}}`;
    });
  };

  // Load saved progress and URL step.
  useEffect(() => {
    let restoredAnswers: Record<string, string> = {};
    let restoredStep = 0;

    try {
      const raw = localStorage.getItem(storageKey);

      if (raw) {
        const parsed = JSON.parse(raw);

        if (parsed && typeof parsed.answers === "object") {
          restoredAnswers = Object.fromEntries(
            Object.entries(parsed.answers).map(([k, v]) => [k, String(v ?? "")]),
          );
        }

        if (
          typeof parsed?.step === "number" &&
          parsed.step >= 0 &&
          parsed.step <= reviewIndex
        ) {
          restoredStep = parsed.step;
        }
      }
    } catch {
      // Ignore broken saved data.
    }

    try {
      const urlStep = Number(
        new URLSearchParams(window.location.search).get("step"),
      );

      if (Number.isInteger(urlStep) && urlStep >= 1 && urlStep <= totalSteps) {
        restoredStep = urlStep - 1;
      }
    } catch {
      // Ignore invalid URL.
    }

    const hasProgress =
      Object.values(restoredAnswers).some((v) => v.trim().length > 0) ||
      restoredStep > 0;

    setAnswers(restoredAnswers);
    setStep(restoredStep);
    setResumed(hasProgress);
    setHydrated(true);

    try {
      window.history.replaceState(
        { ...(window.history.state || {}), step: restoredStep },
        "",
      );
    } catch {
      // Ignore history errors.
    }

    if (hasProgress) {
      trackEvent("strategy_session_resume", {
        event_category: "lead_generation",
        event_label: "strategy_session_booking",
        language: lang,
        step_number: restoredStep + 1,
      });
    }
  }, [lang, reviewIndex, storageKey, totalSteps]);

  // Save progress on every answer or step change.
  useEffect(() => {
    if (!hydrated || submitted) return;

    try {
      localStorage.setItem(storageKey, JSON.stringify({ answers, step }));
    } catch {
      // Storage may be full or blocked.
    }
  }, [answers, step, hydrated, submitted, storageKey]);

  // Page view analytics.
  useEffect(() => {
    trackEvent("strategy_session_view", {
      event_category: "lead_generation",
      event_label: "strategy_session_booking",
      source: "strategy_session_page",
      language: lang,
    });
  }, [lang]);

  // Browser back/forward moves between steps.
  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const nextStep = event.state?.step;

      if (typeof nextStep === "number") {
        setStep(Math.min(Math.max(0, nextStep), reviewIndex));
        setTouched(false);
      }
    };

    window.addEventListener("popstate", onPopState);

    return () => window.removeEventListener("popstate", onPopState);
  }, [reviewIndex]);

  // Smart exit intent: desktop mouse leave from the top, mobile fast scroll up.
  useEffect(() => {
    const enableTimer = setTimeout(() => {
      exitEnabledRef.current = true;
    }, 2000);

    const trigger = (source: string) => {
      const state = latestRef.current;

      if (exitShownRef.current || state.submitted) return;
      if (!exitEnabledRef.current) return;

      const hasStarted =
        Object.values(state.answers).some((v) => String(v).trim().length > 0) ||
        state.step > 0;

      if (!hasStarted) return;

      try {
        if (sessionStorage.getItem(storageKey)) {
          exitShownRef.current = true;

          return;
        }
        sessionStorage.setItem(storageKey, "1");
      } catch {
        // Ignore storage errors.
      }

      exitShownRef.current = true;
      setShowExitModal(true);
      trackEvent("strategy_session_exit_intent", {
        event_category: "lead_generation",
        event_label: "strategy_session_booking",
        source,
        language: lang,
        step_number: state.step + 1,
        progress: state.progress,
      });
    };

    const onMouseLeave = (event: MouseEvent) => {
      if (event.clientY <= 40) trigger("desktop_mouseleave");
    };

    // mouseout with no relatedTarget also fires when the pointer leaves the window.
    // Some browsers do not fire mouseleave on document reliably, so listen to both.
    const onMouseOut = (event: MouseEvent) => {
      if (!event.relatedTarget && event.clientY <= 40) {
        trigger("desktop_mouseleave");
      }
    };

    let lastScrollY = typeof window !== "undefined" ? window.scrollY : 0;
    const onScroll = () => {
      const y = window.scrollY;

      if (
        window.matchMedia("(pointer: coarse)").matches &&
        lastScrollY - y > 70 &&
        y < 160
      ) {
        trigger("mobile_scroll_up");
      }

      lastScrollY = y;
    };

    document.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseout", onMouseOut);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearTimeout(enableTimer);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("scroll", onScroll);
    };
  }, [lang, storageKey]);

  // Focus the field when the step changes.
  useEffect(() => {
    if (!hydrated || submitted || isReview) return;

    const timer = setTimeout(() => {
      const el = formRef.current?.querySelector<
        HTMLInputElement | HTMLTextAreaElement | HTMLButtonElement
      >("input, textarea, button[data-option]");

      el?.focus({ preventScroll: true });
    }, 80);

    return () => clearTimeout(timer);
  }, [step, hydrated, submitted, isReview]);

  const goTo = (nextStep: number) => {
    const clamped = Math.min(Math.max(0, nextStep), reviewIndex);

    setStep(clamped);
    setTouched(false);

    try {
      window.history.pushState(
        { step: clamped },
        "",
        clamped === 0 ? window.location.pathname : `?step=${clamped + 1}`,
      );
    } catch {
      // Ignore history errors.
    }

    if (clamped === reviewIndex) {
      trackEvent("strategy_session_review", {
        event_category: "lead_generation",
        event_label: "strategy_session_booking",
        language: lang,
        progress: 100,
      });
    }
  };

  const goNext = () => {
    if (!current) return;

    const error = validateField(current, currentValue, copy);

    if (error) {
      setTouched(true);

      return;
    }

    setTouched(false);
    trackEvent("strategy_session_step_complete", {
      event_category: "lead_generation",
      event_label: "strategy_session_booking",
      language: lang,
      step_number: step + 1,
      step_label: current.fieldKey,
      step_completed: step + 1,
    });
    goTo(step + 1);
  };

  const handleBack = () => {
    if (step > 0) goTo(step - 1);
  };

  const handleSkip = () => {
    if (!current || current.required) return;
    setTouched(false);
    goTo(step + 1);
  };

  const handleStartOver = () => {
    setAnswers({});
    setStep(0);
    setResumed(false);
    setTouched(false);
    setSubmitError("");
    setExitSaved(false);

    try {
      localStorage.removeItem(storageKey);
      window.history.replaceState({ step: 0 }, "", window.location.pathname);
    } catch {
      // Ignore storage errors.
    }
  };

  const handleSubmit = async () => {
    if (submitting) return;

    // Make sure every required step has a valid answer.
    for (let i = 0; i < steps.length; i++) {
      const error = validateField(steps[i], answers[steps[i].fieldKey] || "", copy);

      if (error) {
        setStep(i);
        setTouched(true);
        setSubmitError("");

        return;
      }
    }

    setSubmitting(true);
    setSubmitError("");

    const payloadAnswers = steps
      .map((s) => ({
        fieldKey: s.fieldKey,
        label: s.label.replace(/\{name\}/g, answers.name || ""),
        value: (answers[s.fieldKey] || "").trim(),
      }))
      .filter((item) => item.value.length > 0);

    try {
      const response = await fetch("/api/strategy-session-telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers: payloadAnswers,
          lang,
          source: "strategy-session",
        }),
      });

      let errorData: any = null;

      try {
        const bodyText = await response.text();

        errorData = bodyText ? JSON.parse(bodyText) : null;
      } catch {
        errorData = null;
      }

      if (response.ok) {
        trackEvent("strategy_session_submit", {
          event_category: "lead_generation",
          event_label: "strategy_session_booking",
          language: lang,
          status: "success",
          step_completed: totalSteps,
          has_phone: Boolean(answers.phone),
        });
        setSubmitted(true);

        try {
          localStorage.removeItem(storageKey);
        } catch {
          // Ignore storage errors.
        }

        return;
      }

      trackEvent("strategy_session_submit", {
        event_category: "lead_generation",
        event_label: "strategy_session_booking",
        language: lang,
        status: "error",
        error_message: errorData?.message || "Server error",
      });
      setSubmitError(
        errorData?.message ||
          (isAmharic
            ? "መላክ አልተሳካም። እንደገና ይሞክሩ።"
            : "Something went wrong. Please try again."),
      );
    } catch (error) {
      trackEvent("strategy_session_submit", {
        event_category: "lead_generation",
        event_label: "strategy_session_booking",
        language: lang,
        status: "error",
        error_message: error instanceof Error ? error.message : "Network error",
      });
      setSubmitError(
        isAmharic
          ? "የመስመር ላይ ችግር ተከስቷል። እንደገና ይሞክሩ።"
          : "Network error. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (isReview) {
      handleSubmit();
    } else {
      goNext();
    }
  };

  const displayAnswer = (s: StrategyStep) => {
    const value = (answers[s.fieldKey] || "").trim();

    if (!value) return copy.form.emptyAnswer;

    return s.options?.find((option) => option.value === value)?.label || value;
  };

  const handleStay = () => {
    setShowExitModal(false);
    setExitSaved(false);
    setTimeout(() => {
      const el = formRef.current?.querySelector<
        HTMLInputElement | HTMLTextAreaElement | HTMLButtonElement
      >("input, textarea, button[data-option]");

      el?.focus({ preventScroll: true });
    }, 100);
  };

  const handleSaveFromExit = () => {
    trackEvent("strategy_session_exit_intent_accept", {
      event_category: "lead_generation",
      event_label: "strategy_session_booking",
      language: lang,
      step_number: step + 1,
      progress,
    });
    setExitSaved(true);
  };

  const whatsappExitHref = useMemo(() => {
    const name = (answers.name || "").trim();
    const details = [
      copy.exit.whatsappMessage,
      name ? `${isAmharic ? "ስም" : "Name"}: ${name}` : "",
      `${progress}%`,
    ]
      .filter(Boolean)
      .join(" — ");

    return `https://wa.me/251910584712?text=${encodeURIComponent(details)}`;
  }, [answers.name, copy.exit.whatsappMessage, isAmharic, progress]);

  const successWhatsappHref = `https://wa.me/251910584712?text=${encodeURIComponent(
    isAmharic
      ? "ሰላም አሊጎ፣ የስትራቴጂ ክፍለ ጊዜ ፎርሙን ልቀብያለሁ።"
      : "Hi Aligoo, I just submitted my strategy session form.",
  )}`;

  return (
    <main
      className={`relative min-h-screen overflow-hidden bg-background-light py-10 text-text-light dark:bg-background-dark dark:text-text-dark md:py-16 ${
        isAmharic ? "font-amharicBody" : ""
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[46rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/20 via-brand-primary/10 to-brand-gradient-to/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 translate-x-1/3 translate-y-1/3 rounded-full bg-gradient-to-br from-brand-gradient-from/10 to-brand-gradient-to/10 blur-[110px]"
      />

      <div className="container relative mx-auto max-w-6xl px-4">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Value panel */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            <BadgeAtom
              color="gradient"
              icon={<Sparkles className="h-4 w-4" />}
              variant="filled"
            >
              {copy.badge}
            </BadgeAtom>

            <div className="space-y-3">
              <h1 className="text-3xl font-black leading-tight tracking-tight text-foreground md:text-4xl">
                {copy.heading}
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                {copy.subheading}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-brand-primary/20 bg-brand-primary/10 px-3.5 py-1.5 text-xs font-semibold text-brand-primary">
              <Clock aria-hidden="true" className="size-3.5" />
              {copy.timeEstimate}
            </div>

            <ul className="space-y-4">
              {copy.benefits.map((benefit) => (
                <li key={benefit.title} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from/15 to-brand-gradient-to/15 text-brand-primary">
                    <CheckCircle2 aria-hidden="true" className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-foreground md:text-base">
                      {benefit.title}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <ul className="space-y-2 border-t border-foreground/10 pt-5">
              {copy.trust.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground"
                >
                  <Check aria-hidden="true" className="size-4 text-brand-primary" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <Lock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
              {copy.form.privacyNote}
            </p>
          </aside>

          {/* Right: Form card */}
          <section className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-foreground/10 bg-white/80 p-6 shadow-2xl shadow-brand-primary/5 backdrop-blur-xl dark:bg-white/5 sm:p-8 md:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
              />

              {submitted ? (
                <motion.div
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-8 text-center"
                  initial={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <span className="mb-5 inline-flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_12px_30px_-10px_rgba(255,89,94,0.65)]">
                    <CheckCircle2 aria-hidden="true" className="size-8" />
                  </span>
                  <h2 className="text-2xl font-black tracking-tight text-foreground md:text-3xl">
                    {copy.form.successTitle}
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                    {copy.form.successText}
                  </p>
                  <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
                    <a
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-10px_rgba(255,89,94,0.65)] transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                      href={successWhatsappHref}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <MessageCircle aria-hidden="true" className="size-4" />
                      WhatsApp
                    </a>
                    <Link className={secondaryButtonClasses} href={`/${lang}`}>
                      {isAmharic ? "ወደ መነሻ ገጽ" : "Back to home"}
                    </Link>
                  </div>
                  <p className="mt-5 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Lock aria-hidden="true" className="size-3.5" />
                    {copy.form.privacyNote}
                  </p>
                </motion.div>
              ) : (
                <div ref={formRef}>
                  {/* Progress header */}
                  <div className="mb-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">
                        {fill(copy.form.stepOf)}
                      </p>
                      <div className="flex items-center gap-3">
                        <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-sm font-extrabold text-transparent">
                          {progress}%
                        </span>
                        {resumed && (
                          <button
                            className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground underline-offset-2 transition-colors hover:text-brand-primary hover:underline"
                            type="button"
                            onClick={handleStartOver}
                          >
                            <RotateCcw aria-hidden="true" className="size-3" />
                            {copy.form.startOver}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-1.5" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                      {Array.from({ length: totalSteps }, (_, index) => (
                        <span
                          key={index}
                          className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                            index <= step
                              ? "bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                              : "bg-foreground/10 dark:bg-white/10"
                          }`}
                        />
                      ))}
                    </div>

                    {resumed && (
                      <p className="text-xs text-muted-foreground">
                        {copy.form.savedNotice}
                      </p>
                    )}
                  </div>

                  <form noValidate onSubmit={handleFormSubmit}>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={isReview ? "review" : step}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-5"
                        exit={{ opacity: 0, x: -20 }}
                        initial={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                      >
                        {isReview ? (
                          <div className="space-y-4">
                            <div>
                              <h2 className="text-xl font-black tracking-tight text-foreground md:text-2xl">
                                {copy.form.reviewTitle}
                              </h2>
                              <p className="mt-1 text-sm text-muted-foreground">
                                {copy.form.reviewSubtitle}
                              </p>
                            </div>

                            <div className="max-h-[420px] space-y-2 overflow-y-auto pr-1">
                              {steps.map((s, index) => (
                                <div
                                  key={s.fieldKey}
                                  className="flex items-start justify-between gap-3 rounded-xl border border-foreground/10 bg-foreground/[0.03] px-4 py-3"
                                >
                                  <div className="min-w-0">
                                    <p className="text-xs text-muted-foreground">
                                      {s.label
                                        .split("\n")
                                        .join(" ")
                                        .replace(/\{name\}/g, answers.name || "")}
                                    </p>
                                    <p className="break-words text-sm font-semibold text-foreground">
                                      {displayAnswer(s)}
                                    </p>
                                  </div>
                                  <button
                                    className="shrink-0 text-xs font-semibold text-brand-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                                    type="button"
                                    onClick={() => goTo(index)}
                                  >
                                    {copy.form.edit}
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : current ? (
                          <div className="space-y-3">
                            <label
                              className="block text-xl font-bold leading-snug text-foreground md:text-2xl"
                              htmlFor={`field-${current.fieldKey}`}
                            >
                              {fill(current.label)}
                            </label>

                            {current.helper && (
                              <p className="text-sm text-muted-foreground">
                                {current.helper}
                              </p>
                            )}

                            {(current.type === "text" ||
                              current.type === "email" ||
                              current.type === "phone") && (
                              <input
                                aria-invalid={showError}
                                autoComplete={
                                  current.fieldKey === "name"
                                    ? "name"
                                    : current.type === "email"
                                      ? "email"
                                      : current.type === "phone"
                                        ? "tel"
                                        : "off"
                                }
                                className={inputClasses}
                                id={`field-${current.fieldKey}`}
                                inputMode={
                                  current.type === "phone"
                                    ? "tel"
                                    : current.type === "email"
                                      ? "email"
                                      : "text"
                                }
                                name={current.fieldKey}
                                placeholder={current.placeholder}
                                type={
                                  current.type === "email"
                                    ? "email"
                                    : current.type === "phone"
                                      ? "tel"
                                      : "text"
                                }
                                value={currentValue}
                                onChange={(event) =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    [current.fieldKey]: event.target.value,
                                  }))
                                }
                              />
                            )}

                            {current.type === "textarea" && (
                              <textarea
                                aria-invalid={showError}
                                className={inputClasses}
                                id={`field-${current.fieldKey}`}
                                name={current.fieldKey}
                                placeholder={current.placeholder}
                                rows={4}
                                value={currentValue}
                                onChange={(event) =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    [current.fieldKey]: event.target.value,
                                  }))
                                }
                              />
                            )}

                            {(current.type === "radio" ||
                              current.type === "select") && (
                              <div
                                aria-label={fill(current.label)}
                                className="flex flex-col gap-2.5"
                                role="radiogroup"
                              >
                                {(current.options || []).map((option) => {
                                  const selected = currentValue === option.value;

                                  return (
                                    <button
                                      key={option.value}
                                      aria-checked={selected}
                                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-base font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                                        selected
                                          ? "border-brand-primary bg-brand-primary/10 text-foreground shadow-[0_10px_30px_-18px_rgba(255,89,94,0.65)]"
                                          : "border-foreground/15 bg-foreground/[0.03] text-foreground hover:border-brand-primary/40 hover:bg-foreground/[0.06]"
                                      }`}
                                      data-option="true"
                                      role="radio"
                                      type="button"
                                      onClick={() => {
                                        setAnswers((prev) => ({
                                          ...prev,
                                          [current.fieldKey]: option.value,
                                        }));
                                        setTouched(false);
                                      }}
                                    >
                                      <span>{option.label}</span>
                                      <span
                                        className={`inline-flex size-6 shrink-0 items-center justify-center rounded-full border transition-all ${
                                          selected
                                            ? "border-transparent bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white"
                                            : "border-foreground/20 text-transparent"
                                        }`}
                                      >
                                        <Check
                                          aria-hidden="true"
                                          className="size-3.5"
                                        />
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}

                            {showError && (
                              <p
                                className="flex items-center gap-1.5 text-sm text-red-500 dark:text-red-400"
                                role="alert"
                              >
                                <AlertCircle
                                  aria-hidden="true"
                                  className="size-4 shrink-0"
                                />
                                {currentError}
                              </p>
                            )}
                          </div>
                        ) : null}

                        {isReview && submitError && (
                          <div
                            className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
                            role="alert"
                          >
                            <AlertCircle
                              aria-hidden="true"
                              className="mt-0.5 size-4 shrink-0"
                            />
                            <div className="space-y-1">
                              <p>{submitError}</p>
                              <p className="text-xs">
                                {isAmharic
                                  ? "ወይም በዋትስአፕ / ኢሜይል ያገኙን፡ "
                                  : "Or reach us on WhatsApp / email: "}
                                <a
                                  className="font-semibold underline"
                                  href={whatsappExitHref}
                                  rel="noopener noreferrer"
                                  target="_blank"
                                >
                                  WhatsApp
                                </a>
                                {" · "}
                                <a
                                  className="font-semibold underline"
                                  href="mailto:info@aligoo-digital.agency"
                                >
                                  info@aligoo-digital.agency
                                </a>
                              </p>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {/* Navigation */}
                    <div className="mt-7 flex items-center justify-between gap-3">
                      <button
                        className={secondaryButtonClasses}
                        disabled={step === 0}
                        type="button"
                        onClick={handleBack}
                      >
                        <ArrowLeft aria-hidden="true" className="size-4" />
                        {copy.form.back}
                      </button>

                      <div className="flex items-center gap-2">
                        {!isReview && current && !current.required && (
                          <button
                            className={secondaryButtonClasses}
                            type="button"
                            onClick={handleSkip}
                          >
                            {copy.form.skip}
                          </button>
                        )}

                        {isReview ? (
                          <ButtonAtom
                            icon={
                              submitting ? undefined : (
                                <Sparkles className="size-4" />
                              )
                            }
                            iconPosition="right"
                            isLoading={submitting}
                            size="md"
                            shimmer
                            type="submit"
                            variant="primary"
                          >
                            {submitting
                              ? copy.form.submitting
                              : copy.form.submit}
                          </ButtonAtom>
                        ) : step === reviewIndex - 1 ? (
                          <ButtonAtom
                            icon={<ArrowRight className="size-4" />}
                            iconPosition="right"
                            size="md"
                            shimmer
                            type="submit"
                            variant="primary"
                          >
                            {copy.form.review}
                          </ButtonAtom>
                        ) : (
                          <ButtonAtom
                            icon={<ArrowRight className="size-4" />}
                            iconPosition="right"
                            size="md"
                            shimmer
                            type="submit"
                            variant="primary"
                          >
                            {copy.form.next}
                          </ButtonAtom>
                        )}
                      </div>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Exit intent dialog */}
      <Dialog.Root open={showExitModal} onOpenChange={setShowExitModal}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[61] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.75rem] border border-foreground/10 bg-background-light p-6 text-center text-text-light shadow-2xl dark:bg-[#141414] dark:text-text-dark md:p-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
            />

            <span className="mx-auto mb-4 inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_12px_30px_-10px_rgba(255,89,94,0.65)]">
              <Sparkles aria-hidden="true" className="size-6" />
            </span>

            <Dialog.Title className="text-xl font-black tracking-tight text-foreground md:text-2xl">
              {fill(copy.exit.title)}
            </Dialog.Title>
            <Dialog.Description className="mx-auto mt-2 text-sm leading-relaxed text-muted-foreground">
              {fill(copy.exit.text)}
            </Dialog.Description>

            <div className="mt-5 space-y-2">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/10 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-right text-xs font-semibold text-brand-primary">
                {progress}%
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <ButtonAtom
                fullWidth
                shimmer
                size="md"
                type="button"
                variant="primary"
                onClick={handleStay}
              >
                {copy.exit.stay}
              </ButtonAtom>

              <a
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-foreground/15 px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-brand-primary/50 hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                href={whatsappExitHref}
                rel="noopener noreferrer"
                target="_blank"
                onClick={handleSaveFromExit}
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                {copy.exit.save}
              </a>

              {exitSaved && (
                <p className="text-xs font-semibold text-brand-primary">
                  {copy.exit.saved}
                </p>
              )}

              <Link
                className="mt-1 text-xs font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
                href={`/${lang}`}
                onClick={() => setShowExitModal(false)}
              >
                {copy.exit.leave}
              </Link>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </main>
  );
}
