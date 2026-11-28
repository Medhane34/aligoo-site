"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const UNDO_WINDOW_MS = 6000;

type UseChecklistStateArgs = {
  itemKeys: string[];
  storageKey: string;
};

/**
 * Owns the reader's checkbox state for one checklist block.
 * Progress lives in sessionStorage — never in Sanity — so toggling an item
 * costs no network request and does not survive a new browser session.
 */
export function useChecklistState({
  itemKeys,
  storageKey,
}: UseChecklistStateArgs) {
  const [checkedKeys, setCheckedKeys] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [restored, setRestored] = useState(false);
  const [undoSnapshot, setUndoSnapshot] = useState<string[] | null>(null);
  const undoTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Stable signature so the restore effect does not re-run on every render.
  const keySignature = itemKeys.join("|");

  useEffect(() => {
    const allowed = new Set(keySignature ? keySignature.split("|") : []);
    let stored: unknown = null;

    try {
      stored = JSON.parse(window.sessionStorage.getItem(storageKey) ?? "null");
    } catch {
      stored = null;
    }

    const valid = Array.isArray(stored)
      ? stored.filter(
          (key): key is string => typeof key === "string" && allowed.has(key),
        )
      : [];

    // Drop keys whose items no longer exist (content edited between visits).
    setCheckedKeys(valid);
    setRestored(valid.length > 0);
    setHydrated(true);
  }, [keySignature, storageKey]);

  useEffect(() => {
    if (!hydrated) return;

    try {
      if (checkedKeys.length > 0) {
        window.sessionStorage.setItem(storageKey, JSON.stringify(checkedKeys));
      } else {
        window.sessionStorage.removeItem(storageKey);
      }
    } catch {
      // Storage can be unavailable in private mode; the checklist still works.
    }
  }, [checkedKeys, hydrated, storageKey]);

  useEffect(
    () => () => {
      if (undoTimer.current) clearTimeout(undoTimer.current);
    },
    [],
  );

  const toggle = useCallback((key: string) => {
    setRestored(false);
    setCheckedKeys((previous) =>
      previous.includes(key)
        ? previous.filter((item) => item !== key)
        : [...previous, key],
    );
  }, []);

  const reset = useCallback(() => {
    if (checkedKeys.length === 0) return;

    setUndoSnapshot(checkedKeys);
    setCheckedKeys([]);
    setRestored(false);

    if (undoTimer.current) clearTimeout(undoTimer.current);
    undoTimer.current = setTimeout(() => setUndoSnapshot(null), UNDO_WINDOW_MS);
  }, [checkedKeys]);

  const undoReset = useCallback(() => {
    if (!undoSnapshot) return;

    setCheckedKeys(undoSnapshot);
    setUndoSnapshot(null);
    if (undoTimer.current) clearTimeout(undoTimer.current);
  }, [undoSnapshot]);

  const checkedSet = useMemo(() => new Set(checkedKeys), [checkedKeys]);
  const total = itemKeys.length;
  const checkedCount = checkedKeys.length;
  const percent = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
  const isComplete = total > 0 && checkedCount === total;

  return {
    canUndo: undoSnapshot !== null,
    checkedCount,
    checkedSet,
    isComplete,
    percent,
    reset,
    restored,
    toggle,
    total,
    undoReset,
  };
}
