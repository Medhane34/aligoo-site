"use client";

import type { PromotionBlockValue, PromotionSize } from "@/types/BlogPost";

import Image from "next/image";
import Link from "next/link";
import { stegaClean } from "next-sanity";

import { promotion } from "./promotionStyles";
import { usePromotionTracking } from "./usePromotionTracking";

import { buildPromoLink } from "@/lib/blog/buildPromoLink";

type PromotionVariantProps = {
  value: PromotionBlockValue;
  size: PromotionSize;
};

export default function PromotionImage({ value, size }: PromotionVariantProps) {
  const styles = promotion({ size });
  const track = usePromotionTracking();

  const image = value.image;
  const src = stegaClean(image?.url ?? "");

  if (!src) return null;

  const href = buildPromoLink(value.buttonLink, value.campaignId, {
    medium: "inline_promo_image",
  });
  const alt = stegaClean(image?.alt ?? "") || value.heading || "Promotion";
  const caption = value.heading || value.description;

  return (
    <figure className={styles.root()}>
      <div className={styles.media()}>
        <div className="relative aspect-video w-full">
          {href ? (
            <Link
              className="group block h-full w-full"
              href={href}
              onClick={() =>
                track({
                  promotionType: "image",
                  size,
                  campaignId: value.campaignId,
                  buttonText: value.buttonText,
                  linkUrl: href,
                })
              }
            >
              <Image
                fill
                alt={alt}
                blurDataURL={image?.lqip}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                placeholder={image?.lqip ? "blur" : "empty"}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 672px"
                src={src}
              />
            </Link>
          ) : (
            <Image
              fill
              alt={alt}
              blurDataURL={image?.lqip}
              className="object-cover"
              placeholder={image?.lqip ? "blur" : "empty"}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 672px"
              src={src}
            />
          )}
        </div>
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
