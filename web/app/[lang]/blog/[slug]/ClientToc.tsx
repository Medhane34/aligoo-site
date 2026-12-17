"use client";
import TableOfContents, { TocItem } from "@/components/TableOfContents";
import { useActiveTocId } from "@/hooks/useActiveTocId";

export default function ClientToc({ toc }: { toc: TocItem[] }) {
  const { activeId, progress } = useActiveTocId(toc);

  return <TableOfContents activeId={activeId} progress={progress} toc={toc} />;
}
