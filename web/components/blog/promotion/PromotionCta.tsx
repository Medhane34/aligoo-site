"use client";

import type { PromotionBlockValue, PromotionSize } from "@/types/BlogPost";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { promotion } from "./promotionStyles";
import { usePromotionTracking } from "./usePromotionTracking";

import { buildPromoLink } from "@/lib/blog/buildPromoLink";

type PromotionVariantProps = {
  value: PromotionBlockValue;
  size: PromotionSize;
};

export default function PromotionCta({ value, size }: PromotionVariantProps) {
  const styles = promotion({ size, tone: "brand" });
  const track = usePromotionTracking();

  if (!value.heading && !value.description) return null;

  const href = buildPromoLink(value.buttonLink, value.campaignId, {
    medium: "inline_promo_cta",
  });

  return (
    <aside className={styles.root()}>
      <div className={styles.card()}>
        <div className={styles.body()}>
          {value.heading && (
            <h3 className={styles.heading()}>{value.heading}</h3>
          )}
          {value.description && (
            <p className={styles.description()}>{value.description}</p>
          )}
          {href && value.buttonText && (
            <div>
              <Link
                className={styles.button()}
                href={href}
                onClick={() =>
                  track({
                    promotionType: "cta",
                    size,
                    campaignId: value.campaignId,
                    buttonText: value.buttonText,
                    linkUrl: href,
                  })
                }
              >
                {value.buttonText}
                <ArrowRight aria-hidden size={16} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
