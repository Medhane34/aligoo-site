"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Sparkles } from "lucide-react";

import { LinkedinIcon, TwitterIcon, GithubIcon } from "../icons";
import HeadingAtom from "../atoms/HeadingAtom";

export type TeamMemberProps = {
  name: string;
  role: string;
  bio: string;
  department?: string;
  departmentColor?: string;
  firstNameColor?: string;
  lastNameColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  yearsOfExperience?: string;
  superpower?: string;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
};

type Props = {
  heading: string;
  subheading: string;
  members: TeamMemberProps[];
  lang: "en" | "am";
};

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

const SocialIcon = ({ href, icon: Icon }: { href: string; icon: any }) => (
  <a
    aria-label="Social profile"
    className="flex size-9 items-center justify-center rounded-full border border-foreground/10 bg-foreground/[0.03] text-muted-foreground transition-all duration-300 hover:border-brand-primary/40 hover:bg-brand-primary/10 hover:text-brand-primary"
    href={href}
    rel="noopener noreferrer"
    target="_blank"
  >
    <Icon size={16} />
  </a>
);

export default function TeamSection({
  heading,
  subheading,
  members,
  lang,
}: Props) {
  const isAmharic = lang === "am";
  const [activeIndex, setActiveIndex] = useState(0);

  if (!Array.isArray(members) || members.length === 0) return null;

  const safeIndex = Math.min(activeIndex, members.length - 1);
  const person = members[safeIndex];
  const [firstName, ...lastName] = person.name.split(" ");

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      {/* Top divider and brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 size-[34rem] max-w-[120%] -translate-x-1/2 rounded-full bg-brand-primary/[0.07] blur-[110px]"
      />

      <div className="relative container mx-auto px-4">
        <div className="text-center">
          <HeadingAtom
            align="center"
            className={`mb-4 ${isAmharic ? "font-amharicHeading" : ""}`}
            size="xl"
            title={heading}
            variant="gradient"
          />
          {subheading && (
            <p
              className={`mx-auto max-w-2xl text-base text-muted-foreground md:text-lg ${
                isAmharic
                  ? "font-amharicBody text-lg md:text-xl leading-relaxed"
                  : ""
              }`}
            >
              {subheading}
            </p>
          )}
        </div>

        {/* Spotlight: big portrait + member details */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 items-center gap-8 md:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-sm">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-brand-gradient-from/25 to-brand-gradient-to/15 blur-2xl"
              />
              <div className="relative rounded-[2rem] bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to p-[3px] shadow-[0_30px_60px_-25px_rgba(255,89,94,0.65)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-3px)] bg-foreground/5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={person.name}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0"
                      exit={{ opacity: 0, scale: 0.97 }}
                      initial={{ opacity: 0, scale: 1.04 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                      {person.imageUrl ? (
                        <Image
                          fill
                          alt={person.imageAlt || person.name}
                          className="object-cover"
                          sizes="(min-width: 1024px) 24rem, 90vw"
                          src={person.imageUrl}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-gradient-from/20 to-brand-gradient-to/20 text-6xl font-black text-brand-primary">
                          {getInitials(person.name)}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {person.yearsOfExperience && (
                    <div className="absolute left-4 top-4 z-10 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold text-brand-gradient-from shadow-lg backdrop-blur">
                      <Sparkles aria-hidden="true" className="size-3.5" />
                      {person.yearsOfExperience}+ yrs
                    </div>
                  )}
                </div>
              </div>

              {person.department && (
                <span className="absolute -bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-lg">
                  {person.department}
                </span>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={person.name}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                initial={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-primary">
                  {person.role}
                </p>
                <h3
                  className={`mt-2 text-3xl font-black leading-tight tracking-tight md:text-5xl ${
                    isAmharic ? "font-amharicHeading" : ""
                  }`}
                >
                  <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
                    {firstName}
                  </span>{" "}
                  <span className="text-foreground">
                    {lastName.join(" ")}
                  </span>
                </h3>

                {person.superpower && (
                  <div className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-brand-primary/20 bg-gradient-to-r from-brand-primary/[0.08] to-transparent px-4 py-3">
                    <Sparkles
                      aria-hidden="true"
                      className="size-4 shrink-0 text-brand-primary"
                    />
                    <p
                      className={`text-sm font-semibold italic text-foreground ${
                        isAmharic ? "font-amharicBody" : ""
                      }`}
                    >
                      “{person.superpower}”
                    </p>
                  </div>
                )}

                <p
                  className={`mt-5 text-base leading-relaxed text-muted-foreground md:text-lg ${
                    isAmharic ? "font-amharicBody text-lg" : ""
                  }`}
                >
                  {person.bio}
                </p>

                {(person.socialLinks?.linkedin ||
                  person.socialLinks?.twitter ||
                  person.socialLinks?.github) && (
                  <div className="mt-6 flex gap-3">
                    {person.socialLinks?.linkedin && (
                      <SocialIcon
                        href={person.socialLinks.linkedin}
                        icon={LinkedinIcon}
                      />
                    )}
                    {person.socialLinks?.twitter && (
                      <SocialIcon
                        href={person.socialLinks.twitter}
                        icon={TwitterIcon}
                      />
                    )}
                    {person.socialLinks?.github && (
                      <SocialIcon
                        href={person.socialLinks.github}
                        icon={GithubIcon}
                      />
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Member switcher */}
        <div
          aria-label="Choose a team member"
          className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-3 md:mt-16 md:grid-cols-4"
          role="tablist"
        >
          {members.map((member, index) => {
            const isActive = index === safeIndex;
            const memberFirstName = member.name.split(" ")[0];

            return (
              <button
                key={member.name}
                aria-selected={isActive}
                className={`group relative flex items-center gap-3 overflow-hidden rounded-2xl border p-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                  isActive
                    ? "border-brand-primary/50 bg-gradient-to-r from-brand-primary/[0.09] to-transparent"
                    : "border-foreground/10 hover:border-foreground/25"
                }`}
                role="tab"
                type="button"
                onClick={() => setActiveIndex(index)}
              >
                {member.imageUrl ? (
                  <span className="relative size-11 shrink-0 overflow-hidden rounded-full ring-2 ring-background-light dark:ring-background-dark">
                    <Image
                      fill
                      alt={member.imageAlt || member.name}
                      className="object-cover"
                      sizes="44px"
                      src={member.imageUrl}
                    />
                  </span>
                ) : (
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-xs font-bold text-white">
                    {getInitials(member.name)}
                  </span>
                )}
                <span className="min-w-0">
                  <span
                    className={`block truncate text-sm font-bold ${
                      isActive ? "text-foreground" : "text-foreground/80"
                    }`}
                  >
                    {memberFirstName}
                  </span>
                  <span
                    className={`block truncate text-xs text-muted-foreground ${
                      isAmharic ? "font-amharicBody" : ""
                    }`}
                  >
                    {member.role}
                  </span>
                </span>
                {isActive && (
                  <motion.span
                    className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                    layoutId="about-team-active"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
