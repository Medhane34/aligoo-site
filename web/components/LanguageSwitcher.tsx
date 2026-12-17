"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";

import { navCopy } from "@/lib/navigation";

type LanguageSwitcherProps = {
  tone?: "auto" | "dark";
  className?: string;
};

const LanguageSwitcher = ({
  tone = "auto",
  className = "",
}: LanguageSwitcherProps) => {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const lang: "en" | "am" = pathname.startsWith("/am") ? "am" : "en";
  const copy = navCopy[lang];

  const toggleLanguage = () => {
    const newLang = lang === "en" ? "am" : "en";
    let newPath: string;

    if (pathname === "/am" || pathname.startsWith("/am/")) {
      newPath = pathname.replace(/^\/am/, "/en");
    } else if (pathname === "/en" || pathname.startsWith("/en/")) {
      newPath = pathname.replace(/^\/en/, "/am");
    } else {
      newPath = `/${newLang}${pathname === "/" ? "" : pathname}`;
    }

    router.push(newPath);
  };

  const label = lang === "en" ? copy.switchToAmharic : copy.switchToEnglish;

  return (
    <button
      aria-checked={lang === "am"}
      aria-label={label}
      className={`relative inline-flex h-9 w-[88px] shrink-0 items-center rounded-full border p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
        tone === "dark"
          ? "border-white/15 bg-white/10"
          : "border-foreground/15 bg-foreground/5"
      } ${className}`}
      role="switch"
      title={label}
      type="button"
      onClick={toggleLanguage}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 left-1 w-10 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to shadow-[0_4px_14px_-4px_rgba(255,89,94,0.65)] transition-transform duration-300 ease-out ${
          lang === "am" ? "translate-x-10" : "translate-x-0"
        }`}
      />
      <span
        aria-hidden="true"
        className={`relative z-10 flex h-full flex-1 items-center justify-center text-[11px] font-bold tracking-wide transition-colors ${
          lang === "en"
            ? "text-white"
            : tone === "dark"
              ? "text-white/55"
              : "text-muted-foreground"
        }`}
      >
        EN
      </span>
      <span
        aria-hidden="true"
        className={`relative z-10 flex h-full flex-1 items-center justify-center text-[11px] font-bold tracking-wide transition-colors ${
          lang === "am"
            ? "text-white"
            : tone === "dark"
              ? "text-white/55"
              : "text-muted-foreground"
        }`}
      >
        AM
      </span>
    </button>
  );
};

export default LanguageSwitcher;
