"use client";

import type { PromotionBlockValue, PromotionSize } from "@/types/BlogPost";

import Link from "next/link";
import { Download } from "lucide-react";

import { promotion } from "./promotionStyles";
import { usePromotionTracking } from "./usePromotionTracking";

import { buildPromoLink } from "@/lib/blog/buildPromoLink";

type PromotionVariantProps = {
  value: PromotionBlockValue;
  size: PromotionSize;
};

export default function PromotionLeadMagnet({
  value,
  size,
}: PromotionVariantProps) {
  const styles = promotion({ size, tone: "dark" });
  const track = usePromotionTracking();

  const href = buildPromoLink(value.buttonLink, value.campaignId, {
    medium: "inline_promo_lead_magnet",
  });

  if (!value.heading || !href) return null;

  return (
    <aside className={styles.root()}>
      <div className={styles.card()}>
        <div className={styles.body()}>
          <span className="inline-flex w-fit items-center justify-center rounded-full bg-[#FF595E]/15 p-2 text-[#FF595E]">
            <Download aria-hidden size={16} />
          </span>
          <h3 className={styles.heading()}>{value.heading}</h3>
          {value.description && (
            <p className={styles.description()}>{value.description}</p>
          )}
          <div>
            <Link
              className={styles.button()}
              href={href}
              onClick={() =>
                track({
                  promotionType: "leadMagnet",
                  size,
                  campaignId: value.campaignId,
                  buttonText: value.buttonText,
                  linkUrl: href,
                })
              }
            >
              {value.buttonText ?? value.heading}
              <Download aria-hidden size={16} />
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
