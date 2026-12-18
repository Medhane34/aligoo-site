"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type SectionNavItem = { id: string; label: string };

export default function CaseStudySectionNav({
  items,
  label,
}: {
  items: SectionNavItem[];
  label: string;
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const reduce = useReducedMotion();

  useEffect(() => {
    if (items.length === 0) return;

    const onScroll = () => {
      let current = items[0].id;

      for (const item of items) {
        const element = document.getElementById(item.id);

        if (!element) continue;
        if (element.getBoundingClientRect().top <= 170) {
          current = item.id;
        }
      }

      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  if (items.length < 2) return null;

  const goTo = (id: string) => {
    const element = document.getElementById(id);

    if (!element) return;

    element.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <div className="sticky top-16 z-30 border-y border-brand-primary/10 bg-background-light/85 backdrop-blur-xl dark:bg-background-dark/85">
      <nav
        aria-label={label}
        className="container mx-auto flex items-center gap-1 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => {
          const isActive = active === item.id;

          return (
            <a
              aria-current={isActive ? "location" : undefined}
              className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                isActive
                  ? "text-white"
                  : "text-neutral-500 hover:bg-brand-primary/[0.07] hover:text-brand-primary dark:text-neutral-400"
              }`}
              href={`#${item.id}`}
              key={item.id}
              onClick={(event) => {
                event.preventDefault();
                goTo(item.id);
              }}
            >
              {isActive && (
                <motion.span
                  aria-hidden
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to shadow-[0_6px_18px_-6px_rgba(255,89,94,0.7)]"
                  layoutId="case-study-nav-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {item.label}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
