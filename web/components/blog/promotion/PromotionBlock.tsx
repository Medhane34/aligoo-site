"use client";

import type {
  PromotionBlockValue,
  PromotionSize,
  PromotionType,
} from "@/types/BlogPost";

import { stegaClean } from "next-sanity";

import PromotionCta from "./PromotionCta";
import PromotionImage from "./PromotionImage";
import PromotionLeadMagnet from "./PromotionLeadMagnet";
import PromotionRelated from "./PromotionRelated";

const VALID_SIZES: PromotionSize[] = [
  "compact",
  "medium",
  "large",
  "fullWidth",
];

const VALID_TYPES: PromotionType[] = ["image", "cta", "related", "leadMagnet"];

type PromotionBlockProps = {
  value: PromotionBlockValue;
};

export default function PromotionBlock({ value }: PromotionBlockProps) {
  if (!value) return null;

  const promotionType = stegaClean(value.promotionType ?? "") as PromotionType;
  const cleanSize = stegaClean(value.size ?? "") as PromotionSize;
  const size = VALID_SIZES.includes(cleanSize) ? cleanSize : "medium";

  if (!VALID_TYPES.includes(promotionType)) return null;

  const props = { value, size };

  switch (promotionType) {
    case "image":
      return <PromotionImage {...props} />;
    case "related":
      return <PromotionRelated {...props} />;
    case "leadMagnet":
      return <PromotionLeadMagnet {...props} />;
    case "cta":
      return <PromotionCta {...props} />;
    default:
      return null;
  }
}
