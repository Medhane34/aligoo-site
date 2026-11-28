"use client";

import type { PromotionSize, PromotionType } from "@/types/BlogPost";

import { useCallback } from "react";

import { trackEvent } from "@/lib/analytics";

type PromoClickParams = {
  promotionType: PromotionType;
  size?: PromotionSize;
  campaignId?: string;
  buttonText?: string;
  linkUrl?: string;
};

/**
 * Reports inline promotion clicks to GA4. URL attribution (utm_* + promo_id)
 * is handled by buildPromoLink; this event adds the block context.
 */
export function usePromotionTracking() {
  return useCallback((params: PromoClickParams) => {
    trackEvent("inline_promo_click", {
      event_category: "inline_promotion",
      event_label: params.campaignId || params.promotionType,
      source: params.promotionType,
      button_text: params.buttonText,
      link_url: params.linkUrl,
      promo_id: params.campaignId,
      promo_size: params.size,
    });
  }, []);
}
