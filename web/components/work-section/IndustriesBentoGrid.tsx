"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

import { Industry } from "@/app/[lang]/works/IndustriesWeWorkedWith";
import IndustryTile from "@/components/work-section/IndustryTile";

// Wide brand-color tiles at these positions fill the 5-column row exactly for 15 items.
const WIDE_TILES = new Set([0, 6, 9, 12, 14]);

export default function IndustriesBentoGrid({
  industries = [],
}: {
  industries?: Industry[];
}) {
  const shouldReduceMotion = useReducedMotion();

  if (!Array.isArray(industries) || industries.length === 0) return null;

  const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.04 } },
  };

  const itemVariants = {
    hidden: { y: shouldReduceMotion ? 0 : 14 },
    visible: {
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.35, ease: "easeOut" },
    },
  };

  return (
    <motion.ul
      className="mx-auto grid max-w-5xl grid-cols-3 gap-3 px-4 lg:grid-cols-5 lg:gap-4"
      initial="hidden"
      viewport={{ once: true }}
      variants={listVariants}
      whileInView="visible"
    >
      {industries.map((industry, index) => {
        const featured = WIDE_TILES.has(index);
        return (
          <motion.li
            key={`${industry.name}-${index}`}
            className={`h-full ${featured ? "lg:col-span-2" : ""}`}
            variants={itemVariants}
          >
            <IndustryTile
              index={index}
              industry={industry}
              featured={featured}
            />
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
