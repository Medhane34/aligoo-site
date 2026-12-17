"use client";
import React from "react";
import { useReducedMotion } from "framer-motion";

import { Industry } from "@/app/[lang]/works/IndustriesWeWorkedWith";
import IndustryTile from "@/components/work-section/IndustryTile";

function MarqueeRow({
  industries,
  duration,
  reverse = false,
}: {
  industries: Industry[];
  duration: number;
  reverse?: boolean;
}) {
  const items = [...industries, ...industries];

  return (
    <div className="flex overflow-hidden">
      <div
        className={`industries-marquee-track flex w-max ${
          reverse ? "industries-marquee-reverse" : ""
        }`}
        style={{ ["--duration" as string]: `${duration}s` }}
      >
        {items.map((industry, index) => (
          <div
            key={`${industry.name}-${index}`}
            className="flex w-36 shrink-0 pr-2.5"
            aria-hidden={index >= industries.length ? "true" : undefined}
          >
            <IndustryTile industry={industry} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function IndustriesMarqueeMobile({
  industries = [],
}: {
  industries?: Industry[];
}) {
  const shouldReduceMotion = useReducedMotion();

  if (!Array.isArray(industries) || industries.length === 0) return null;

  if (shouldReduceMotion) {
    return (
      <ul className="flex flex-wrap justify-center gap-2.5 px-4">
        {industries.map((industry, index) => (
          <li
            key={`${industry.name}-${index}`}
            className="flex w-36 shrink-0"
          >
            <IndustryTile industry={industry} />
          </li>
        ))}
      </ul>
    );
  }

  const rowOne = industries.filter((_, index) => index % 2 === 0);
  const rowTwo = industries.filter((_, index) => index % 2 === 1);

  return (
    <div
      className="industries-marquee space-y-2.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      aria-label="Industries we worked with"
    >
      <MarqueeRow duration={32} industries={rowOne} />
      {rowTwo.length > 0 && (
        <MarqueeRow duration={40} industries={rowTwo} reverse />
      )}
    </div>
  );
}
