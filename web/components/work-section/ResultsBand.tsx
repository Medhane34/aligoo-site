import React from "react";
import { TrendingUp } from "lucide-react";

export type ResultStat = {
  value: string;
  label: string;
};

export default function ResultsBand({
  eyebrow,
  heading,
  stats,
}: {
  eyebrow: string;
  heading: string;
  stats: ResultStat[];
}) {
  if (!stats || stats.length === 0) return null;

  return (
    <section className="relative z-10 px-4 py-8 md:py-12">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-brand-gradient-from via-brand-primary to-brand-gradient-to px-6 py-8 shadow-[0_26px_65px_-24px_rgba(255,89,94,0.75)] sm:px-10 md:rounded-[2.5rem] md:py-10">
          {/* Decorative rings */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full border border-white/20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-10 size-56 rounded-full border border-white/15"
          />
          {/* Faded dot pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px] [mask-image:linear-gradient(to_right,black,transparent_85%)]"
          />

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:gap-12">
            <div className="max-w-xs shrink-0 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-white/85">
                <TrendingUp aria-hidden="true" className="size-3.5" />
                {eyebrow}
              </span>
              <p className="mt-2.5 text-2xl font-extrabold leading-tight text-white md:text-3xl">
                {heading}
              </p>
            </div>

            {/* Flat stat row with hairline dividers, no inner cards */}
            <div className="grid flex-1 grid-cols-2 gap-y-6 sm:grid-cols-4 sm:gap-y-0">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`px-4 text-center sm:text-left ${
                    index > 0 ? "sm:border-l sm:border-white/25" : "sm:pl-0"
                  }`}
                >
                  <div className="text-3xl font-extrabold leading-none text-white md:text-5xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[11px] font-semibold uppercase leading-snug tracking-wide text-white/85">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
