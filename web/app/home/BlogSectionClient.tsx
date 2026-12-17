"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { LazyMotion, domAnimation, m } from "framer-motion";
import NextImage from "next/image";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/react";
import { Divider } from "@heroui/divider";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import BadgeText from "@/components/atoms/BadgeText";
import HeadingAtom from "@/components/atoms/HeadingAtom";
import ButtonAtom from "@/components/atoms/ButtonAtom";

type BlogPostType = {
  imageUrl: string;
  _id: string;
  title: string;
  excerpt: string;
  slug: string;
  publishedAt?: string;
  category?: {
    title_en?: string;
    title_am?: string;
  };
};

const labels = {
  en: {
    heading: "BLOGS",
    highlight: "Ideas, Insights & Marketing Rants",
    readMore: "Read More",
    seeAll: "See all Blogs",
    scrollLeft: "Scroll left",
    scrollRight: "Scroll right",
  },
  am: {
    heading: "ብሎጎች",
    highlight: "ሀሳቦች፣ ግንዛቤዎችና የማርኬቲንግ አስተያየቶች",
    readMore: "ተጨማሪ ያንብቡ",
    seeAll: "ሁሉንም ብሎጎች ይመልከቱ",
    scrollLeft: "ወደ ግራ ይሸብልሉ",
    scrollRight: "ወደ ቀኝ ይሸብልሉ",
  },
};

const BlogPost = ({
  post: { imageUrl, title, excerpt, slug, publishedAt, category },
  lang,
}: {
  post: BlogPostType;
  lang: "en" | "am";
}) => {
  const text = labels[lang] ?? labels.en;

  return (
    <Link
      className="group block h-full w-[82vw] max-w-sm flex-shrink-0 snap-center sm:w-80 md:w-96"
      href={`/${lang}/blog/${slug}`}
    >
      <Card className="h-full flex flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-[0_20px_50px_-24px_rgba(255,89,94,0.45)]">
        {/* Image Container with Category Badge */}
        <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
          {imageUrl ? (
            <NextImage
              fill
              alt={title}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              src={imageUrl}
            />
          ) : (
            <div className="w-full h-full bg-gray-200 dark:bg-gray-700" />
          )}

          {/* Category Badge - Top Right Corner */}
          {category && (
            <div className="absolute top-3 right-3 z-10">
              <BadgeText
                className="bg-white/90 dark:bg-gray-900/90 text-foreground backdrop-blur-sm"
                size="sm"
              >
                {lang === "en" ? category.title_en : category.title_am}
              </BadgeText>
            </div>
          )}
        </div>

        {/* Card Content */}
        <CardHeader className="flex flex-col items-start gap-3 p-5 pb-3">
          {/* Date with Calendar Icon - Left Aligned */}
          <div className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Calendar className="flex-shrink-0" size={16} />
            <span suppressHydrationWarning>
              {publishedAt &&
                new Date(publishedAt).toLocaleDateString(
                  lang === "am" ? "am-ET" : "en-US",
                  {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  },
                )}
            </span>
          </div>
          {/* Title */}
          <h3 className="text-lg font-semibold text-foreground line-clamp-2">
            {title}
          </h3>
        </CardHeader>

        <CardBody className="flex-1 p-5 pt-0">
          <p className="text-sm text-muted-foreground line-clamp-3">
            {excerpt}
          </p>
        </CardBody>
        <Divider className="my-4" />

        <CardFooter className="p-5 pt-0 mt-auto">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary">
            {text.readMore}
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default function BlogSectionClient({
  blogs,
  lang,
}: {
  lang: "en" | "am";
  blogs: BlogPostType[];
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const text = labels[lang] ?? labels.en;

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -384 * 2, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 384 * 2, behavior: "smooth" });
    }
  };

  const textVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeInOut" },
    },
  };

  return (
    <LazyMotion features={domAnimation}>
      <section className="w-full py-16 bg-background-light dark:bg-background-dark md:py-24">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex justify-between items-center gap-4 mb-8">
            <m.div
              className="text-heading pb-2 xs:pb-3 sm:pb-4"
              initial="hidden"
              variants={textVariants}
              viewport={{ once: true, amount: 0.4 }}
              whileInView="visible"
            >
              <HeadingAtom
                highlight={text.highlight}
                size="md"
                title={text.heading}
                variant="split"
              />
            </m.div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                aria-label={text.scrollLeft}
                className="inline-flex size-10 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-colors hover:border-brand-primary/50 hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                type="button"
                onClick={scrollLeft}
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
              </button>
              <button
                aria-label={text.scrollRight}
                className="inline-flex size-10 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-colors hover:border-brand-primary/50 hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                type="button"
                onClick={scrollRight}
              >
                <ChevronRight aria-hidden="true" className="size-4" />
              </button>
              <Link className="ml-2" href={`/${lang}/blog`}>
                <ButtonAtom
                  shimmer
                  icon={<ArrowUpRight className="size-4" />}
                  iconPosition="right"
                  size="md"
                >
                  {text.seeAll}
                </ButtonAtom>
              </Link>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          >
            <div className="flex flex-row gap-4 transition-transform duration-200">
              {blogs.map((post) => (
                <BlogPost key={post._id} lang={lang} post={post} />
              ))}
            </div>
          </div>

          {/* Mobile-only: button below scroll cards, centered */}
          <div className="flex sm:hidden justify-center mt-6">
            <Link href={`/${lang}/blog`}>
              <ButtonAtom
                shimmer
                icon={<ArrowUpRight className="size-4" />}
                iconPosition="right"
                size="md"
              >
                {text.seeAll}
              </ButtonAtom>
            </Link>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
