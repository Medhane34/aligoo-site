"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  FileText,
  Mail,
  MessageCircle,
  Palette,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";

import { trackEvent } from "@/lib/analytics";
import { WHATSAPP_NUMBER } from "@/lib/navigation";

const copyByLang = {
  en: {
    badge: "Error 404",
    title: "Oops, you've lost in space.",
    text: "We can't find the page you're looking for. It may have moved, or the link may be broken.",
    home: "Back to home",
    contact: "Contact us",
    quickTitle: "Try one of these pages",
    quickText: "Here are some helpful places to continue.",
    whatsapp: "Need help? Chat with us on WhatsApp",
    whatsappMessage: "Hi Aligoo, I need help finding a page on your website.",
    quickLinks: {
      strategy: "Free Strategy Session",
      works: "Our Work",
      webDesign: "Web Design",
      about: "About Us",
      blog: "Blog",
      contact: "Contact Us",
    },
  },
  am: {
    badge: "ስህተት 404",
    title: "እሱ! ገጹን ማግኘት አልቻልንም።",
    text: "የፈለጉትን ገጽ ማግኘት አልቻልንም። ተዛውሮ ሊሆን ይችላል፣ ወይም አድራሻው ስህተት ሊሆን ይችላል።",
    home: "ወደ መነሻ ገጽ",
    contact: "አግኙን",
    quickTitle: "እነዚህን ገጾች ይሞክሩ",
    quickText: "ለመቀጠል እነዚህ ጠቃሚ አገናኞች ናቸው።",
    whatsapp: "እርዳታ ይፈልጋሉ? በዋትስአፕ ያገኙን",
    whatsappMessage: "ሰላም አሊጎ፣ በዌብሳይትዎ ላይ አንድ ገጽ ለማግኘት እርዳታ እፈልጋለሁ።",
    quickLinks: {
      strategy: "ነጻ የስትራቴጂ ክፍለ ጊዜ",
      works: "ስራዎቻችን",
      webDesign: "ዌብ ዲዛይን",
      about: "ስለ እኛ",
      blog: "ብሎግ",
      contact: "አግኙን",
    },
  },
} as const;

export default function NotFoundContent() {
  const pathname = usePathname();
  const lang: "en" | "am" = pathname?.startsWith("/am") ? "am" : "en";
  const isAmharic = lang === "am";
  const copy = copyByLang[lang];

  useEffect(() => {
    trackEvent("page_not_found", {
      event_category: "navigation",
      event_label: pathname || "unknown",
      source: "404_page",
      language: lang,
      link_url: pathname || "/404",
    });
  }, [lang, pathname]);

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    copy.whatsappMessage,
  )}`;

  const quickLinks = [
    {
      label: copy.quickLinks.strategy,
      href: `/${lang}/strategy-session`,
      Icon: Sparkles,
      highlight: true,
    },
    {
      label: copy.quickLinks.works,
      href: `/${lang}/works`,
      Icon: Rocket,
      highlight: false,
    },
    {
      label: copy.quickLinks.webDesign,
      href: `/${lang}/services/web-design`,
      Icon: Palette,
      highlight: false,
    },
    {
      label: copy.quickLinks.about,
      href: `/${lang}/about`,
      Icon: Users,
      highlight: false,
    },
    {
      label: copy.quickLinks.blog,
      href: `/${lang}/blog`,
      Icon: FileText,
      highlight: false,
    },
    {
      label: copy.quickLinks.contact,
      href: `/${lang}/contact`,
      Icon: Mail,
      highlight: false,
    },
  ];

  return (
    <main
      className={`relative flex min-h-[65vh] items-center overflow-hidden bg-background-light px-4 py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24 ${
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

      <div className="container relative mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Text */}
          <div className="animate-fade-up lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/25 bg-brand-primary/[0.07] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
              />
              {copy.badge}
            </span>

            <p
              aria-hidden="true"
              className="mt-4 bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-7xl font-black leading-none tracking-tight text-transparent sm:text-8xl md:text-9xl"
            >
              404
            </p>

            <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight text-foreground md:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
              {copy.text}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_34px_-14px_rgba(255,89,94,0.8)] transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background-dark"
                href={`/${lang}`}
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                {copy.home}
              </Link>
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/15 bg-foreground/[0.03] px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-brand-primary/45 hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                href={`/${lang}/contact`}
              >
                <Mail aria-hidden="true" className="size-4" />
                {copy.contact}
              </Link>
            </div>

            <a
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground underline-offset-4 transition-colors hover:text-brand-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              href={whatsappHref}
              rel="noopener noreferrer"
              target="_blank"
              onClick={() =>
                trackEvent("whatsapp_chat_click", {
                  event_category: "navigation",
                  event_label: "404_whatsapp",
                  source: "404_page",
                  language: lang,
                  link_url: whatsappHref,
                })
              }
            >
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from/15 to-brand-gradient-to/15 text-brand-primary transition-transform duration-300 group-hover:scale-105">
                <MessageCircle aria-hidden="true" className="size-4" />
              </span>
              {copy.whatsapp}
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* Quick links */}
          <div className="animate-fade-up lg:col-span-6">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-foreground/10 bg-white/80 p-6 shadow-2xl shadow-brand-primary/5 backdrop-blur-xl dark:bg-white/5 sm:p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
              />

              <h2 className="text-xl font-black tracking-tight text-foreground md:text-2xl">
                {copy.quickTitle}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {copy.quickText}
              </p>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {quickLinks.map(({ label, href, Icon, highlight }) => (
                  <Link
                    key={href}
                    className={`group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                      highlight
                        ? "border-brand-primary/25 bg-gradient-to-r from-brand-gradient-from/10 to-brand-gradient-to/10 hover:border-brand-primary/50"
                        : "border-foreground/10 bg-foreground/[0.03] hover:-translate-y-0.5 hover:border-brand-primary/40 hover:bg-foreground/[0.05]"
                    }`}
                    href={href}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from/15 to-brand-gradient-to/15 text-brand-primary transition-transform duration-200 group-hover:scale-105">
                        <Icon aria-hidden="true" className="size-4" />
                      </span>
                      <span className="text-sm font-semibold text-foreground">
                        {label}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-primary"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
