"use client";

import type { ChecklistLayout } from "@/types/BlogPost";

import { Check } from "lucide-react";

import { checklist } from "./checklistStyles";

type ChecklistItemProps = {
  checked: boolean;
  detail?: string;
  id: string;
  index: number;
  layout: ChecklistLayout;
  onToggle: () => void;
  text: string;
};

export default function ChecklistItem({
  checked,
  detail,
  id,
  index,
  layout,
  onToggle,
  text,
}: ChecklistItemProps) {
  const styles = checklist({ checked, layout });

  return (
    <li>
      <label className={styles.item()} htmlFor={id}>
        <span className="relative mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center">
          <input
            checked={checked}
            className="peer sr-only"
            id={id}
            type="checkbox"
            onChange={onToggle}
          />
          <span
            aria-hidden="true"
            className={`${styles.marker()} peer-focus-visible:ring-2 peer-focus-visible:ring-[#FF595E] peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-neutral-900`}
          >
            {checked ? (
              <Check size={14} strokeWidth={3} />
            ) : (
              String(index + 1).padStart(2, "0")
            )}
          </span>
        </span>
        <span className="min-w-0 flex-1">
          <span className={styles.text()}>{text}</span>
          {detail ? <span className={styles.detail()}>{detail}</span> : null}
        </span>
      </label>
    </li>
  );
}
