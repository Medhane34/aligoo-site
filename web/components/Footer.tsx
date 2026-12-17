// components/Footer.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";

import {
  FacebookIcon,
  LinkedinIcon,
  XIcon,
  YoutubeIcon,
} from "./icons";
import LanguageSwitcher from "./LanguageSwitcher";
import { trackEvent } from "@/lib/analytics";
import {
  EMAIL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SOCIAL_LINKS,
  TELEGRAM_URL,
  WHATSAPP_NUMBER,
  footerCopy,
  getFooterServices,
} from "@/lib/navigation";

const socialIcons = {
  facebook: FacebookIcon,
  x: XIcon,
  youtube: YoutubeIcon,
  linkedin: LinkedinIcon,
};

export default function Footer() {
  const pathname = usePathname() || "/";
  const lang: "en" | "am" = pathname.startsWith("/am") ? "am" : "en";
  const copy = footerCopy[lang];
  const services = getFooterServices(lang);
  const [servicesOpen, setServicesOpen] = useState(false);

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    copy.whatsappMessage,
  )}`;

  const companyLinks = [
    { label: copy.home, href: `/${lang}` },
    { label: copy.works, href: `/${lang}/works` },
    { label: copy.about, href: `/${lang}/about` },
    { label: copy.contact, href: `/${lang}/contact` },
    {
      label: copy.strategySession,
      href: `/${lang}/strategy-session`,
      highlight: true,
    },
  ];

  const trackClick = (
    name: "button_click" | "whatsapp_chat_click" | "telegram_signup_click",
    label: string,
    url: string,
  ) => {
    trackEvent(name, {
      event_category: "footer",
      event_label: label,
      source: "footer",
      language: lang,
      button_text: label,
      link_url: url,
    });
  };

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";

    // Scroll the page. Also scroll <body> as a fallback for browsers where
    // body can still be the scroll container.
    window.scrollTo({ top: 0, left: 0, behavior });
    document.documentElement.scrollTo({ top: 0, left: 0, behavior });
    document.body.scrollTo({ top: 0, left: 0, behavior });

    trackClick("button_click", "footer_back_to_top", "#top");
  };

  const linkClass =
    "group inline-flex items-center text-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-sm";

  const linkLabel = (label: string) => (
    <span className="relative">
      {label}
      <span
        aria-hidden="true"
        className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to transition-transform duration-300 group-hover:scale-x-100"
      />
    </span>
  );

  return (
    <footer className="relative shrink-0 overflow-hidden border-t border-white/10 bg-[#0b0b10] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-gradient-from to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 size-80 rounded-full bg-gradient-to-br from-brand-gradient-from/15 to-brand-gradient-to/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 size-72 rounded-full bg-gradient-to-tr from-brand-gradient-to/10 to-brand-gradient-from/10 blur-[100px]"
      />

      <div className="container relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              aria-label={lang === "am" ? "አሊጎ መነሻ" : "Aligoo home"}
              className="inline-flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              href={`/${lang}`}
            >
              <span
                aria-hidden="true"
                className="inline-flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_8px_20px_-8px_rgba(255,89,94,0.7)]"
              >
                <Sparkles className="size-5" />
              </span>
              <span className="text-2xl font-black tracking-tight text-white">
                Aligoo
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              {copy.tagline}
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIcons[social.key];

                return (
                  <a
                    key={social.key}
                    aria-label={copy.social[social.key]}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-to-br hover:from-brand-gradient-from hover:to-brand-gradient-to hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    href={social.href}
                    rel="noopener noreferrer"
                    target="_blank"
                    title={copy.social[social.key]}
                    onClick={() =>
                      trackClick(
                        "button_click",
                        `footer_social_${social.key}`,
                        social.href,
                      )
                    }
                  >
                    <Icon className="size-[18px]" />
                  </a>
                );
              })}
            </div>

            <div className="mt-6">
              <LanguageSwitcher tone="dark" />
            </div>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3 lg:gap-8">
            {/* Services */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-white/90">
                <button
                  aria-controls="footer-services"
                  aria-expanded={servicesOpen}
                  className="flex w-full items-center justify-between gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary sm:pointer-events-none sm:cursor-default"
                  type="button"
                  onClick={() => setServicesOpen((open) => !open)}
                >
                  <span>{copy.servicesHeading}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-4 transition-transform duration-200 sm:hidden ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </h2>
              <ul
                id="footer-services"
                className={`${
                  servicesOpen ? "grid" : "hidden sm:grid"
                } mt-4 gap-2`}
              >
                {services.map((service) => (
                  <li key={service.href}>
                    <Link
                      className={linkClass}
                      href={`/${lang}${service.href}`}
                    >
                      {linkLabel(service.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-white/90">
                {copy.companyHeading}
              </h2>
              <ul className="mt-4 grid gap-2">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      className={
                        link.highlight
                          ? "group inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-white transition-colors hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                          : linkClass
                      }
                      href={link.href}
                    >
                      {linkLabel(link.label)}
                      {link.highlight && (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 text-brand-gradient-to transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-white/90">
                {copy.contactHeading}
              </h2>

              <ul className="mt-4 space-y-3.5 text-sm">
                <li>
                  <a
                    className="group flex items-start gap-2.5 rounded-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    href={PHONE_TEL}
                    onClick={() =>
                      trackClick("button_click", "footer_phone", PHONE_TEL)
                    }
                  >
                    <Phone
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-brand-gradient-to"
                    />
                    <span>
                      <span className="block text-[11px] uppercase tracking-wide text-white/40">
                        {copy.phoneLabel}
                      </span>
                      <span className="block" dir="ltr">
                        {PHONE_DISPLAY}
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group flex items-start gap-2.5 rounded-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    href={`mailto:${EMAIL}`}
                    onClick={() =>
                      trackClick("button_click", "footer_email", `mailto:${EMAIL}`)
                    }
                  >
                    <Mail
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-brand-gradient-to"
                    />
                    <span className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-wide text-white/40">
                        {copy.emailLabel}
                      </span>
                      <span className="block break-all" dir="ltr">
                        {EMAIL}
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="group flex items-start gap-2.5 rounded-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    href={MAPS_URL}
                    rel="noopener noreferrer"
                    target="_blank"
                    onClick={() =>
                      trackClick("button_click", "footer_address", MAPS_URL)
                    }
                  >
                    <MapPin
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-brand-gradient-to"
                    />
                    <span>
                      <span className="block text-[11px] uppercase tracking-wide text-white/40">
                        {copy.addressLabel}
                      </span>
                      <span className="block">{copy.address}</span>
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-white/65">
                  <Clock
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-brand-gradient-to"
                  />
                  <span>
                    <span className="block text-[11px] uppercase tracking-wide text-white/40">
                      {copy.hoursLabel}
                    </span>
                    <span className="block">{copy.hours}</span>
                  </span>
                </li>
              </ul>

              <div className="mt-4">
                <a
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:border-brand-primary/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                  href={whatsappHref}
                  rel="noopener noreferrer"
                  target="_blank"
                  onClick={() =>
                    trackClick(
                      "whatsapp_chat_click",
                      "footer_whatsapp",
                      whatsappHref,
                    )
                  }
                >
                  <MessageCircle aria-hidden="true" className="size-4" />
                  {copy.whatsapp}
                </a>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-gradient-to-br from-brand-gradient-from/15 via-white/[0.03] to-brand-gradient-to/10 p-4">
                <p className="text-sm font-bold text-white">
                  {copy.telegramTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/60">
                  {copy.telegramText}
                </p>
                <a
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-4 py-2 text-xs font-bold text-white shadow-[0_8px_20px_-10px_rgba(255,89,94,0.7)] transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                  href={TELEGRAM_URL}
                  rel="noopener noreferrer"
                  target="_blank"
                  onClick={() =>
                    trackClick(
                      "telegram_signup_click",
                      "footer_telegram_join",
                      TELEGRAM_URL,
                    )
                  }
                >
                  <Send aria-hidden="true" className="size-3.5" />
                  {copy.telegramButton}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.copyright.replace("{year}", String(new Date().getFullYear()))}</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{copy.builtIn}</span>
            <button
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/70 transition-colors hover:border-brand-primary/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              type="button"
              onClick={scrollToTop}
            >
              <ArrowUp
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              {copy.backToTop}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
