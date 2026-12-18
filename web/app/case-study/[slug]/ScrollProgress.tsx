"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-transparent"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-brand-gradient-from via-brand-primary to-brand-gradient-to shadow-[0_0_12px_rgba(255,89,94,0.6)]"
        style={{ scaleX }}
      />
    </div>
  );
}
