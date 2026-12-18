// components/service-sections/FeaturedPosts.tsx
"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

import CardMolecule from "@/components/molecules/CardMolecule";
import { AccentText, SectionHeading } from "@/components/ui/typography";
import { CaseStudy } from "@/types/CaseStudyTypes";

const POSTS_PER_PAGE = 3;

type FeaturedPostsSectionProps = {
  posts: CaseStudy[];
  heading: string;
  subheading?: string;
  lang?: "en" | "am";
};

const placeholderCaseStudy: CaseStudy = {
  _id: "placeholder",
  title: "Coming Soon",
  goalsSummary: "",
  challengeSummary: "",
  industry: "",
  excerpt: "",
  imageUrl: "https://heroui.com/images/card-example-4.jpeg",
  service: "Explore More",
  hasImage: true,
  hasService: true,
  slug: "#",
};

const labels = {
  en: {
    viewAll: "View all case studies",
    previous: "Previous",
    next: "Next",
    pagination: "Case study pages",
    readCaseStudy: "Read Case Study",
    summaryFallback:
      "Discover how we helped this client achieve their goals through creative digital work.",
    showing: (from: number, to: number, total: number) =>
      `Showing ${from}-${to} of ${total} case studies`,
  },
  am: {
    viewAll: "ሁሉንም ጥናቶች ይመልከቱ",
    previous: "ያለፈው",
    next: "ቀጣዩ",
    pagination: "የጥናት ገጾች",
    readCaseStudy: "ጥናቱን ይመልከቱ",
    summaryFallback:
      "ይህን ደንበኛ ግቡን ለማሳካት በፈጣን ዲጂታል ስራ እንዴት እንደረዳነው ይመልከቱ።",
    showing: (from: number, to: number, total: number) =>
      `ከ ${from}-${to} በ ${total} ጥናቶች`,
  },
};

export default function FeaturedPostsSection({
  posts,
  heading,
  subheading,
  lang = "en",
}: FeaturedPostsSectionProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const text = labels[lang] ?? labels.en;

  const totalPosts = posts?.length ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalPosts / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const pagePosts = useMemo(() => {
    const start = (safePage - 1) * POSTS_PER_PAGE;
    const slice = (posts ?? []).slice(start, start + POSTS_PER_PAGE);

    return [
      ...slice,
      ...Array(Math.max(0, POSTS_PER_PAGE - slice.length)).fill(
        placeholderCaseStudy,
      ),
    ].slice(0, POSTS_PER_PAGE);
  }, [posts, safePage]);

  if (!posts || posts.length === 0) return null;

  const goToPage = (page: number) => {
    const next = Math.min(Math.max(1, page), totalPages);

    if (next === safePage) return;
    setCurrentPage(next);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const from = (safePage - 1) * POSTS_PER_PAGE + 1;
  const to = Math.min(safePage * POSTS_PER_PAGE, totalPosts);

  return (
    <section
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/15 via-brand-primary/10 to-brand-gradient-to/15 blur-3xl"
      />

      <div className="relative container mx-auto px-4">
        <div className="text-center">
          <SectionHeading className="text-heading uppercase">
            {heading}
          </SectionHeading>
          {subheading && (
            <div className="pb-2 pt-2 sm:pb-4">
              <AccentText className="normal-case">{subheading}</AccentText>
            </div>
          )}
        </div>

        <div className="mt-10 grid gap-5 md:mt-14 md:aspect-[16/9] md:grid-cols-3 md:grid-rows-2 md:gap-6">
          {pagePosts.map((post, index) => {
            const isFeatured = index === 0;
            return (
              <motion.div
                key={`${safePage}-${post._id}-${index}`}
                className={`h-full ${
                  isFeatured
                    ? "md:col-span-2 md:row-span-2"
                    : "md:col-span-1 md:row-span-1"
                }`}
                initial={{ opacity: 0, y: 22 }}
                transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.15 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <Link
                  className="group block h-full aspect-[16/10] focus-visible:outline-none md:aspect-auto"
                  href={
                    post.slug && post.slug !== "#"
                      ? `/${lang}/case-study/${post.slug}`
                      : `/${lang}/works`
                  }
                >
                  <CardMolecule
                    animate={false}
                    className="relative h-full w-full overflow-hidden border-0 p-0"
                    padding="none"
                    variant="spotlight"
                  >
                    <Image
                      alt={post.title}
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      fill
                      sizes={
                        isFeatured
                          ? "(max-width: 768px) 100vw, 60vw"
                          : "(max-width: 768px) 100vw, 30vw"
                      }
                      src={post.imageUrl || placeholderCaseStudy.imageUrl}
                    />

                    {/* Gradient Overlay */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90"
                    />

                    {/* Overlay Content */}
                    <span className="absolute inset-0 flex flex-col justify-between p-6">
                      <span className="self-start -translate-y-4 opacity-0 transition-all duration-300 delay-100 group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100">
                        <span className="inline-flex items-center rounded-full border border-white/10 bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                          {post.service?.trim() || post.industry || "Case Study"}
                        </span>
                      </span>

                      <span className="block translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                        <span
                          className={`mb-2 block font-bold leading-tight text-white ${isFeatured ? "text-2xl md:text-3xl" : "line-clamp-2 text-xl"}`}
                        >
                          {post.title}
                        </span>

                        <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr] max-md:grid-rows-[1fr]">
                          <span className="block overflow-hidden">
                            <span className="mt-2 line-clamp-3 block border-t border-white/20 pt-2 text-sm text-gray-300">
                              {post.challengeSummary ||
                                post.goalsSummary ||
                                post.excerpt ||
                                text.summaryFallback}
                            </span>
                            <span className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-primary">
                              {text.readCaseStudy}
                              <ArrowUpRight
                                aria-hidden="true"
                                className="size-4"
                              />
                            </span>
                          </span>
                        </span>
                      </span>
                    </span>
                  </CardMolecule>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row md:mt-10">
          <div className="min-h-9 flex items-center">
            {totalPages > 1 && (
              <p className="text-sm text-muted-foreground">
                {text.showing(from, to, totalPosts)}
              </p>
            )}
          </div>

          <nav
            aria-label={text.pagination}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {totalPages > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  aria-label={text.previous}
                  className="inline-flex h-9 items-center gap-1.5 rounded-3xl border border-foreground/10 px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40"
                  disabled={safePage === 1}
                  type="button"
                  onClick={() => goToPage(safePage - 1)}
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                  <span className="hidden sm:inline">{text.previous}</span>
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      aria-current={page === safePage ? "page" : undefined}
                      aria-label={`${text.pagination} ${page}`}
                      className={`inline-flex size-9 items-center justify-center rounded-3xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] ${
                        page === safePage
                          ? "bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_4px_14px_rgba(255,89,94,0.35)]"
                          : "text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
                      }`}
                      type="button"
                      onClick={() => goToPage(page)}
                    >
                      {page}
                    </button>
                  ),
                )}

                <button
                  aria-label={text.next}
                  className="inline-flex h-9 items-center gap-1.5 rounded-3xl border border-foreground/10 px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40"
                  disabled={safePage === totalPages}
                  type="button"
                  onClick={() => goToPage(safePage + 1)}
                >
                  <span className="hidden sm:inline">{text.next}</span>
                  <ChevronRight aria-hidden="true" className="size-4" />
                </button>
              </div>
            )}

            <Link
              className="group inline-flex h-9 items-center gap-1.5 rounded-3xl bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-4 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(255,89,94,0.3)] transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97]"
              href={`/${lang}/works`}
            >
              <span>{text.viewAll}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
}
