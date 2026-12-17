// app/home/TestimonialsSectionScroll.tsx
"use client";

import { Clock, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

import { Marquee } from "@/components/ui/marquee";
import { GlowOutlineButton } from "@/components/atoms/button";
import BadgeAtom from "@/components/atoms/BadgeAtom";
import HeadingAtom from "@/components/atoms/HeadingAtom";

type Testimonial = {
  name: string;
  username: string;
  body: any[];
  imageUrl?: string;
  imageAlt?: string;
};

type Props = {
  heading: string;
  subheading: string;
  testimonials: Testimonial[];
  lang?: "en" | "am";
};

const labels = {
  en: {
    badge: "Testimonials",
    reviews: "See all reviews",
    rating: "4.9 out of 5",
  },
  am: {
    badge: "የደንበኞች አስተያየት",
    reviews: "ሁሉንም ግምገማዎች ይመልከቱ",
    rating: "ከ5 4.9",
  },
};

function getInitials(name: string): string {
  return (name || "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

const TestimonialCard = ({
  img,
  name,
  username,
  body,
}: {
  img?: string;
  name: string;
  username: string;
  body: any[];
}) => {
  return (
    <div className="group/card relative w-full max-w-xs overflow-hidden rounded-3xl border border-gray-200 bg-background-light/50 p-10 shadow-[0px_2px_0px_0px_rgba(0,0,0,0.05)_inset] transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-[0_20px_50px_-24px_rgba(255,89,94,0.45)] dark:border-white/10 dark:bg-gradient-to-b dark:from-white/5 dark:to-white/[0.02] dark:shadow-[0px_2px_0px_0px_rgba(255,255,255,0.1)_inset]">
      <div className="absolute -top-5 -left-5 -z-10 h-40 w-40 rounded-full bg-gradient-to-b from-brand-gradient-from/10 to-transparent blur-md" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-[2px] rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
      />

      <div className="text-foreground/90 leading-relaxed">
        {body?.map((block: any) => (
          <p key={block._key} className="mb-3 last:mb-0">
            {block.children?.map((child: any) => child.text).join("")}
          </p>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-2">
        {img ? (
          <Image
            alt={name}
            className="h-10 w-10 rounded-full object-cover"
            height={40}
            src={img}
            width={40}
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-xs font-bold text-white">
            {getInitials(name) || "★"}
          </div>
        )}
        <div className="flex flex-col">
          <div className="leading-5 font-medium tracking-tight text-foreground">
            {name}
          </div>
          <div className="leading-5 tracking-tight text-muted-foreground">
            {username}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function TestimonialsSectionScroll({
  heading,
  subheading,
  testimonials,
  lang = "en",
}: Props) {
  if (!testimonials?.length) return null;

  const text = labels[lang] ?? labels.en;

  const firstColumn = testimonials.slice(0, 3);
  const secondColumn = testimonials.slice(3, 6);
  const thirdColumn = testimonials.slice(6, 9);

  return (
    <section className="mb-24" id="testimonials">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-[540px] text-center">
          <BadgeAtom
            align="center"
            color="gradient"
            icon={<Clock className="w-4 h-4" />}
            variant="filled"
          >
            {text.badge}
          </BadgeAtom>
          <HeadingAtom
            align="center"
            as="h2"
            className="max-w-4xl mx-auto"
            highlight={subheading}
            size="lg"
            title={heading}
            variant="split"
          />
        </div>

        <div className="my-16 flex max-h-[738px] justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
          <div>
            <Marquee pauseOnHover vertical className="[--duration:20s]">
              {firstColumn.map((t, i) => (
                <TestimonialCard
                  key={i}
                  body={t.body}
                  img={t.imageUrl}
                  name={t.name}
                  username={t.username}
                />
              ))}
            </Marquee>
          </div>

          <div className="hidden md:block">
            <Marquee pauseOnHover reverse vertical className="[--duration:25s]">
              {secondColumn.map((t, i) => (
                <TestimonialCard
                  key={i}
                  body={t.body}
                  img={t.imageUrl}
                  name={t.name}
                  username={t.username}
                />
              ))}
            </Marquee>
          </div>

          <div className="hidden lg:block">
            <Marquee pauseOnHover vertical className="[--duration:30s]">
              {thirdColumn.map((t, i) => (
                <TestimonialCard
                  key={i}
                  body={t.body}
                  img={t.imageUrl}
                  name={t.name}
                  username={t.username}
                />
              ))}
            </Marquee>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1 pb-1">
          <Link
            href="https://www.google.com/search?q=aligoo&sourceid=chrome&ie=UTF-8#mpd=~10252779069624549640/customers/reviews"
            rel="noopener noreferrer"
            target="_blank"
          >
            <GlowOutlineButton
              className="p-2"
              icon={<Zap className="h-5 w-5" />}
              size="md"
            >
              {text.reviews}
            </GlowOutlineButton>
          </Link>
          <div className="text-sm font-medium text-muted-foreground">
            {text.rating}
          </div>
        </div>
      </div>
    </section>
  );
}
