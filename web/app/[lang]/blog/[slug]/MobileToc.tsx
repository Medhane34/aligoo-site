"use client";
import TableOfContents, { TocItem } from "@/components/TableOfContents";
import { useActiveTocId } from "@/hooks/useActiveTocId";

/** The mobile pill and sheet. Rendered outside the hidden desktop column. */
export default function MobileToc({ toc }: { toc: TocItem[] }) {
  const { activeId, progress } = useActiveTocId(toc);

  return (
    <TableOfContents
      activeId={activeId}
      progress={progress}
      toc={toc}
      variant="mobile"
    />
  );
}
