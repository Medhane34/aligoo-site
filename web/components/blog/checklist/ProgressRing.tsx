"use client";

import { Check } from "lucide-react";

type ProgressRingProps = {
  complete: boolean;
  percent: number;
};

const SIZE = 52;
const STROKE = 5;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ProgressRing({ complete, percent }: ProgressRingProps) {
  const clamped = Math.min(100, Math.max(0, percent));
  const offset = CIRCUMFERENCE - (clamped / 100) * CIRCUMFERENCE;

  return (
    <div
      aria-hidden="true"
      className="relative flex h-[52px] w-[52px] shrink-0 items-center justify-center"
    >
      <svg
        className="absolute inset-0 -rotate-90"
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        width={SIZE}
      >
        <circle
          className="text-gray-200 dark:text-neutral-800"
          cx={SIZE / 2}
          cy={SIZE / 2}
          fill="none"
          r={RADIUS}
          stroke="currentColor"
          strokeWidth={STROKE}
        />
        <circle
          className="text-[#FF595E] transition-[stroke-dashoffset] duration-500 ease-out motion-reduce:transition-none"
          cx={SIZE / 2}
          cy={SIZE / 2}
          fill="none"
          r={RADIUS}
          stroke="currentColor"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          strokeLinecap="round"
          strokeWidth={STROKE}
        />
      </svg>
      <span className="text-[11px] font-bold tabular-nums text-gray-700 dark:text-gray-200">
        {complete ? (
          <Check aria-hidden size={16} strokeWidth={3} />
        ) : (
          `${clamped}%`
        )}
      </span>
    </div>
  );
}
