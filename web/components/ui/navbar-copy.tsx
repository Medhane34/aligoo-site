"use client";

import React, { useEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Filter,
  Monitor,
  Paintbrush,
  PenTool,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Bars4Icon, XMarkIcon } from "@heroicons/react/24/solid";

import ThemeSwitch from "../theme-switch";
import LanguageSwitcher from "../LanguageSwitcher";
import { FacebookIcon, TikTokIcon } from "../icons";
import { trackEvent } from "@/lib/analytics";
import {
  navCopy,
  type NavServiceItem,
  type ServiceIconKey,
} from "@/lib/navigation";

const iconMap: Record<
  ServiceIconKey,
  ComponentType<{ className?: string }>
> = {
  monitor: Monitor,
  file: FileText,
  filter: Filter,
  paint: Paintbrush,
  pen: PenTool,
  shield: ShieldCheck,
  facebook: FacebookIcon,
  tiktok: TikTokIcon,
  search: Search,
};

export function Navbar() {
  const pathname = usePathname() || "/";
  const lang: "en" | "am" = pathname.startsWith("/am") ? "am" : "en";
  const copy = navCopy[lang];
  const reduceMotion = useReducedMotion();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesMenuOpen, setIsServicesMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const megaPanelRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navItems = [
    { label: copy.home, href: `/${lang}` },
    { label: copy.works, href: `/${lang}/works` },
    { label: copy.about, href: `/${lang}/about` },
    { label: copy.contact, href: `/${lang}/contact` },
  ];

  const isActive = (href: string) =>
    pathname === href || pathname === `${href}/`;

  const servicesActive = copy.groups
    .flatMap((group) => group.items)
    .some((item) => isActive(`/${lang}${item.href}`));

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus when the route changes.
  useEffect(() => {
    setIsServicesMenuOpen(false);
    setIsMobileMenuOpen(false);
    setIsMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Desktop Services menu: close on outside click and Escape.
  useEffect(() => {
    if (!isServicesMenuOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsServicesMenuOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsServicesMenuOpen(false);
        servicesButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isServicesMenuOpen]);

  // Mobile menu: lock page scroll, close on Escape, focus first item.
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        mobileButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const focusTimer = setTimeout(() => {
      mobileMenuRef.current
        ?.querySelector<HTMLElement>("a, button")
        ?.focus({ preventScroll: true });
    }, 80);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      clearTimeout(focusTimer);
    };
  }, [isMobileMenuOpen]);

  const openServicesMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsServicesMenuOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setIsServicesMenuOpen(false), 160);
  };

  const handleServicesKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsServicesMenuOpen(true);
      requestAnimationFrame(() => {
        megaPanelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
      });
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    mobileButtonRef.current?.focus();
  };

  const trackNavCta = (source: string) => {
    trackEvent("button_click", {
      event_category: "navigation",
      event_label: "strategy_session_cta",
      source,
      language: lang,
      button_text: copy.cta,
      link_url: `/${lang}/strategy-session`,
    });
  };

  const staggerContainer: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.06 },
    },
  };
  const staggerColumn: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : -8 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.22, ease: "easeOut" },
    },
  };

  const desktopLinkBase =
    "relative inline-flex items-center rounded-full px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary";
  const desktopLinkClass = (active: boolean) =>
    `${desktopLinkBase} ${
      active
        ? "bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent"
        : "text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
    }`;

  const mobileLinkClass = (active: boolean) =>
    `flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
      active
        ? "bg-gradient-to-r from-brand-gradient-from/10 to-brand-gradient-to/10 text-brand-primary"
        : "text-foreground hover:bg-foreground/5"
    }`;

  const renderServiceLink = (item: NavServiceItem) => {
    const Icon = iconMap[item.icon];
    const href = `/${lang}${item.href}`;
    const active = isActive(href);

    return (
      <Link
        key={item.href}
        aria-current={active ? "page" : undefined}
        className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-foreground/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
          active ? "bg-brand-primary/[0.06]" : ""
        }`}
        href={href}
        onClick={() => setIsServicesMenuOpen(false)}
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from/12 to-brand-gradient-to/12 text-brand-primary shadow-sm transition-all duration-200 group-hover:from-brand-gradient-from group-hover:to-brand-gradient-to group-hover:text-white">
          <Icon className="h-5 w-5" />
        </span>
        <span
          className={`flex-1 text-sm font-medium ${
            active
              ? "bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text font-semibold text-transparent"
              : "text-foreground"
          }`}
        >
          {item.label}
        </span>
        <ArrowRight className="h-4 w-4 shrink-0 text-brand-primary opacity-60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
      </Link>
    );
  };

  return (
    <>
      {/* Desktop Header */}
      <header
        ref={headerRef}
        className={`fixed left-1/2 top-4 z-[9999] hidden w-[calc(100vw_-_2rem)] -translate-x-1/2 items-center justify-between gap-3 rounded-full border border-black/5 bg-white/85 px-3 py-2 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300 dark:border-white/10 dark:bg-[#0b0b10]/85 lg:flex ${
          isScrolled ? "max-w-[980px]" : "max-w-6xl"
        }`}
        onMouseLeave={scheduleCloseServicesMenu}
      >
        <Link
          aria-label={lang === "am" ? "አሊጎ መነሻ" : "Aligoo home"}
          className="group flex shrink-0 items-center gap-2 rounded-full pl-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          href={`/${lang}`}
        >
          <span
            aria-hidden="true"
            className="inline-flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_8px_20px_-8px_rgba(255,89,94,0.7)] transition-transform duration-300 group-hover:scale-105"
          >
            <Sparkles className="size-4" />
          </span>
          <span className="text-xl font-black tracking-tight text-foreground">
            Aligoo
          </span>
        </Link>

        <nav
          aria-label={lang === "am" ? "ዋና ምናሌ" : "Main navigation"}
          className="flex items-center gap-0.5"
        >
          <Link
            aria-current={isActive(`/${lang}`) ? "page" : undefined}
            className={desktopLinkClass(isActive(`/${lang}`))}
            href={`/${lang}`}
          >
            {copy.home}
            {isActive(`/${lang}`) && (
              <span
                aria-hidden="true"
                className="absolute bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
              />
            )}
          </Link>

          <div
            className="relative"
            onMouseEnter={openServicesMenu}
            onMouseLeave={scheduleCloseServicesMenu}
          >
            <button
              ref={servicesButtonRef}
              aria-controls="services-mega-menu"
              aria-expanded={isServicesMenuOpen}
              aria-haspopup="true"
              className={`${desktopLinkClass(servicesActive)} gap-1`}
              type="button"
              onClick={() => setIsServicesMenuOpen((open) => !open)}
              onKeyDown={handleServicesKeyDown}
            >
              {copy.services}
              <svg
                aria-hidden="true"
                className={`size-4 transition-transform duration-200 ${
                  isServicesMenuOpen ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  d="M6 9l6 6 6-6"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
              {servicesActive && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                />
              )}
            </button>
          </div>

          {navItems
            .filter((item) => item.href !== `/${lang}`)
            .map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  aria-current={active ? "page" : undefined}
                  className={desktopLinkClass(active)}
                  href={item.href}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                    />
                  )}
                </Link>
              );
            })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          <ThemeSwitch />
          <Link
            className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-4 py-2.5 text-sm font-bold text-white shadow-[0_10px_26px_-12px_rgba(255,89,94,0.8)] transition-all duration-300 hover:brightness-105 hover:shadow-[0_14px_32px_-12px_rgba(255,89,94,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0b0b10]"
            href={`/${lang}/strategy-session`}
            onClick={() => trackNavCta("navbar")}
          >
            <span>{copy.cta}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Services Mega Menu */}
        <AnimatePresence>
          {isServicesMenuOpen && (
            <motion.div
              key="services-mega-menu"
              ref={megaPanelRef}
              id="services-mega-menu"
              animate={{ opacity: 1, y: 0 }}
              aria-label={copy.services}
              className="absolute left-1/2 top-full w-[calc(100vw_-_2rem)] max-w-[1080px] -translate-x-1/2"
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : -6,
                pointerEvents: "none",
                transition: { duration: 0.12 },
              }}
              initial={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
              role="region"
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  setIsServicesMenuOpen(false);
                }
              }}
              onMouseEnter={openServicesMenu}
              onMouseLeave={scheduleCloseServicesMenu}
            >
              <div className="mt-2 overflow-hidden rounded-[1.75rem] border border-black/10 bg-white/95 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)] ring-1 ring-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#0c0c12]/95">
                <div
                  aria-hidden="true"
                  className="h-px bg-gradient-to-r from-transparent via-brand-gradient-from to-transparent"
                />

                <motion.div
                  animate="show"
                  className="grid grid-cols-1 gap-8 px-8 py-7 md:grid-cols-3 md:gap-6"
                  initial="hidden"
                  variants={staggerContainer}
                >
                  {copy.groups.map((group, groupIndex) => (
                    <motion.div
                      key={group.title}
                      className={
                        groupIndex > 0
                          ? "md:border-l md:border-foreground/10 md:pl-6"
                          : ""
                      }
                      variants={staggerColumn}
                    >
                      <h3 className="text-base font-bold text-foreground">
                        {group.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {group.description}
                      </p>
                      <ul className="mt-4 space-y-1">
                        {group.items.map(renderServiceLink)}
                      </ul>
                    </motion.div>
                  ))}
                </motion.div>

                <div className="mx-6 mb-6 flex flex-col items-start gap-4 rounded-2xl border border-brand-primary/15 bg-gradient-to-r from-brand-gradient-from/10 via-brand-primary/5 to-brand-gradient-to/10 p-5 sm:flex-row sm:items-center sm:justify-between md:mx-8">
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_8px_20px_-10px_rgba(255,89,94,0.7)]"
                    >
                      <Sparkles className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-foreground md:text-base">
                        {copy.megaCtaTitle}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                        {copy.megaCtaText}
                      </p>
                    </div>
                  </div>
                  <Link
                    className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-4 py-2.5 text-sm font-bold text-white shadow-[0_10px_26px_-12px_rgba(255,89,94,0.8)] transition-all duration-300 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    href={`/${lang}/strategy-session`}
                    onClick={() => {
                      setIsServicesMenuOpen(false);
                      trackNavCta("navbar_services_menu");
                    }}
                  >
                    {copy.megaCtaButton}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Header */}
      <header className="fixed inset-x-4 top-4 z-[9999] flex items-center justify-between gap-2 rounded-full border border-black/5 bg-white/85 px-3 py-2.5 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.45)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0b0b10]/85 lg:hidden">
        <Link
          aria-label={lang === "am" ? "አሊጎ መነሻ" : "Aligoo home"}
          className="flex shrink-0 items-center gap-2 rounded-full pl-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          href={`/${lang}`}
        >
          <span
            aria-hidden="true"
            className="inline-flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_8px_20px_-8px_rgba(255,89,94,0.7)]"
          >
            <Sparkles className="size-4" />
          </span>
          <span className="hidden text-lg font-black tracking-tight text-foreground min-[380px]:inline">
            Aligoo
          </span>
        </Link>

        <div className="flex items-center gap-1.5">
          <LanguageSwitcher />
          <ThemeSwitch />
          <button
            ref={mobileButtonRef}
            aria-controls="mobile-menu"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? copy.menuClose : copy.menuOpen}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-foreground/10 bg-foreground/5 text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            type="button"
            onClick={() =>
              isMobileMenuOpen ? closeMobileMenu() : setIsMobileMenuOpen(true)
            }
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className="size-5" />
            ) : (
              <Bars4Icon className="size-5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu-backdrop"
            aria-hidden="true"
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[9998] bg-black/50 backdrop-blur-sm lg:hidden"
            exit={{ opacity: 0, pointerEvents: "none" }}
            initial={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onClick={closeMobileMenu}
          />
        )}

        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu-panel"
            ref={mobileMenuRef}
            id="mobile-menu"
              animate={{ opacity: 1, y: 0, scale: 1 }}
              aria-label={lang === "am" ? "የገጽ ምናሌ" : "Site menu"}
              aria-modal="true"
              className="fixed left-4 right-4 top-[5.25rem] z-[9998] max-h-[calc(100dvh_-_6.5rem)] overflow-y-auto overscroll-contain rounded-[1.75rem] border border-black/10 bg-white p-4 shadow-2xl dark:border-white/10 dark:bg-[#0c0c12] lg:hidden"
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : -8,
                scale: reduceMotion ? 1 : 0.98,
                pointerEvents: "none",
              }}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : -12,
                scale: reduceMotion ? 1 : 0.98,
              }}
              role="dialog"
              transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
            >
              <nav
                aria-label={lang === "am" ? "የሞባይል ምናሌ" : "Mobile navigation"}
                className="flex flex-col gap-1"
              >
                {navItems.slice(0, 1).map((item) => {
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      aria-current={active ? "page" : undefined}
                      className={mobileLinkClass(active)}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                        />
                      )}
                    </Link>
                  );
                })}

                {/* Services Accordion */}
                <button
                  aria-controls="mobile-services"
                  aria-expanded={isMobileServicesOpen}
                  className={mobileLinkClass(servicesActive)}
                  type="button"
                  onClick={() => setIsMobileServicesOpen((open) => !open)}
                >
                  <span>{copy.services}</span>
                  <svg
                    aria-hidden="true"
                    className={`size-5 transition-transform duration-200 ${
                      isMobileServicesOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M6 9l6 6 6-6"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </button>

                <AnimatePresence initial={false}>
                  {isMobileServicesOpen && (
                    <motion.div
                      id="mobile-services"
                      animate={{ height: "auto", opacity: 1 }}
                      className="overflow-hidden"
                      exit={{ height: 0, opacity: 0 }}
                      initial={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.22,
                        ease: "easeOut",
                      }}
                    >
                      <div className="ml-4 space-y-4 border-l border-foreground/10 pb-2 pl-4 pt-1">
                        {copy.groups.map((group) => (
                          <div key={group.title}>
                            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                              {group.title}
                            </p>
                            <div className="space-y-0.5">
                              {group.items.map((item) => {
                                const Icon = iconMap[item.icon];
                                const href = `/${lang}${item.href}`;
                                const active = isActive(href);

                                return (
                                  <Link
                                    key={item.href}
                                    aria-current={active ? "page" : undefined}
                                    className={`flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                                      active
                                        ? "bg-brand-primary/[0.07] text-brand-primary"
                                        : "text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
                                    }`}
                                    href={href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                  >
                                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-gradient-from/12 to-brand-gradient-to/12 text-brand-primary">
                                      <Icon className="size-4" />
                                    </span>
                                    {item.label}
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {navItems.slice(1).map((item) => {
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      aria-current={active ? "page" : undefined}
                      className={mobileLinkClass(active)}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-4 border-t border-foreground/10 pt-4">
                <Link
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(255,89,94,0.8)] transition-all duration-300 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                  href={`/${lang}/strategy-session`}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    trackNavCta("mobile_menu");
                  }}
                >
                  <span>{copy.cta}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
