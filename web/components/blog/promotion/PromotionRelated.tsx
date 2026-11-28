"use client";

import type { PromotionBlockValue, PromotionSize } from "@/types/BlogPost";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

import { promotion } from "./promotionStyles";
import { usePromotionTracking } from "./usePromotionTracking";

type PromotionVariantProps = {
  value: PromotionBlockValue;
  size: PromotionSize;
};

const LIMIT_BY_SIZE: Record<PromotionSize, number> = {
  compact: 1,
  medium: 2,
  large: 3,
  fullWidth: 3,
};

export default function PromotionRelated({
  value,
  size,
}: PromotionVariantProps) {
  const styles = promotion({ size, tone: "plain" });
  const track = usePromotionTracking();
  const params = useParams<{ lang?: string }>();
  const lang = params?.lang === "am" ? "am" : "en";

  const items = (value.items ?? [])
    .filter((item) => item?.slug && item?.title)
    .slice(0, LIMIT_BY_SIZE[size] ?? 2);

  if (items.length === 0) return null;

  const gridClass =
    items.length === 1
      ? "grid grid-cols-1 gap-4"
      : "grid grid-cols-1 gap-4 sm:grid-cols-2";

  return (
    <section className={styles.root()}>
      <div className={styles.card()}>
        <div className={styles.body()}>
          {value.heading && (
            <h3 className={styles.heading()}>{value.heading}</h3>
          )}
          <div className={gridClass}>
            {items.map((item) => {
              const href = `/${lang}/blog/${item.slug}`;

              return (
                <Link
                  key={item._id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-colors hover:border-[#FF595E] dark:border-neutral-800 dark:bg-neutral-900/60"
                  href={href}
                  onClick={() =>
                    track({
                      promotionType: "related",
                      size,
                      linkUrl: href,
                    })
                  }
                >
                  <div className="relative aspect-video w-full bg-gray-100 dark:bg-neutral-800">
                    {item.imageUrl ? (
                      <Image
                        fill
                        alt={item.title}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 320px"
                        src={item.imageUrl}
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-col gap-1 p-4">
                    <h4 className="text-sm font-semibold leading-snug text-inherit line-clamp-2 group-hover:text-[#FF595E]">
                      {item.title}
                    </h4>
                    {item.excerpt && (
                      <p className="text-xs leading-relaxed text-gray-500 line-clamp-2 dark:text-gray-400">
                        {item.excerpt}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
