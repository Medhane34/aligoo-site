"use client";

import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";

import { navCopy } from "@/lib/navigation";

export default function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname() || "/";
  const lang: "en" | "am" = pathname.startsWith("/am") ? "am" : "en";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex size-9 animate-pulse rounded-full bg-foreground/10"
      />
    );
  }

  const isDark = resolvedTheme === "dark";
  const copy = navCopy[lang];
  const label = isDark ? copy.themeToLight : copy.themeToDark;

  return (
    <button
      aria-label={label}
      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-foreground/10 bg-foreground/5 text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
      title={label}
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? (
        <SunIcon className="h-[18px] w-[18px] text-yellow-400" />
      ) : (
        <MoonIcon className="h-[18px] w-[18px] text-foreground" />
      )}
    </button>
  );
}
