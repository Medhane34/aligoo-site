// components/PortableTextRenderer.tsx
"use client";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

import React, { useMemo } from "react";
import { PortableText, PortableTextComponents } from "@portabletext/react";
import imageUrlBuilder from "@sanity/image-url";
import YouTube from "react-youtube";

import { client } from "@/src/sanity/client";

const { projectId, dataset } = client.config();
const urlFor = (source: SanityImageSource) =>
  projectId && dataset
    ? imageUrlBuilder({ projectId, dataset }).image(source)
    : null;

import { getHeadingId } from "@/lib/utilties/generateToc";
import ChecklistBlock from "@/components/blog/checklist/ChecklistBlock";
import PromotionBlock from "@/components/blog/promotion/PromotionBlock";
import TableBlock from "@/components/blog/table/TableBlock";

const getYouTubeId = (urlOrId: string): string | null => {
  if (/^[\w-]{11}$/.test(urlOrId)) return urlOrId;
  const match = urlOrId.match(/(?:v=|\/embed\/|\.be\/)([\w-]{11})/);

  return match ? match[1] : null;
};

function createComponents(
  headingIds?: Record<string, string>,
): PortableTextComponents {
  // Prefer the id built by buildToc so the TOC link always resolves.
  const headingId = (value: any) =>
    (value?._key ? headingIds?.[value._key] : undefined) ??
    getHeadingId(value);

  return {
  types: {
    youtubeVideo: ({ value }) => {
      const videoId = getYouTubeId(value?.url || "");

      if (!videoId) return null;

      return (
        <div className="my-8 flex flex-col items-center">
          <div className="w-full max-w-2xl aspect-video rounded-xl overflow-hidden shadow-lg">
            <YouTube
              className="w-full h-full"
              opts={{ width: "100%", height: "100%" }}
              videoId={videoId}
            />
          </div>
          {value.caption && (
            <p className="text-sm text-gray-400 text-center mt-2">
              {value.caption}
            </p>
          )}
        </div>
      );
    },
    markdownTable: ({ value }) => <TableBlock value={value} />,
    image: ({ value }) => {
      const imageUrl = value?.asset?.url;

      if (!imageUrl) return null;

      return (
        <div className="my-8 rounded-xl overflow-hidden">
          <img
            alt={value.alt || "Blog post image"}
            className="rounded-xl object-cover w-full"
            height={500}
            src={imageUrl}
            style={{ maxWidth: "100%", height: "auto" }}
            width={900}
          />
          {value.caption && (
            <figcaption className="text-sm text-gray-500 text-center mt-2">
              {value.caption}
            </figcaption>
          )}
        </div>
      );
    },
    checklistBlock: ({ value }) => <ChecklistBlock value={value} />,
    promotionBlock: ({ value }) => <PromotionBlock value={value} />,
    tip: ({ value }) => (
      <aside className="rounded bg-blue-100 border-l-4 border-yellow-500 p-4 my-4">
        <strong className="block text-black-800">{value.title}</strong>
        <p className="text-body text-black">{value.body}</p>
      </aside>
    ),
    code: ({ value }) => (
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-x-auto text-sm my-4">
        <code>{value.code}</code>
      </pre>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="ml-5 my-2 text-body space-y-2">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal list-inside ml-5 my-2 text-body">
        {children}
      </ol>
    ),
  },
  block: {
    h1: ({ children, value }) => (
      <h1
        className="text-heading text-3xl font-bold my-6 scroll-mt-28"
        id={headingId(value)}
      >
        {children}
      </h1>
    ),
    h2: ({ children, value }) => (
      <h2
        className="text-heading text-2xl font-semibold my-5 scroll-mt-28"
        id={headingId(value)}
      >
        {children}
      </h2>
    ),
    h3: ({ children, value }) => (
      <h3
        className="text-heading text-xl font-semibold my-4 scroll-mt-28"
        id={headingId(value)}
      >
        {children}
      </h3>
    ),
    h4: ({ children, value }) => (
      <h4
        className="text-heading text-lg font-semibold my-3 scroll-mt-28"
        id={headingId(value)}
      >
        {children}
      </h4>
    ),
    h5: ({ children, value }) => (
      <h5
        className="text-heading text-base font-semibold my-2 scroll-mt-28"
        id={headingId(value)}
      >
        {children}
      </h5>
    ),
    h6: ({ children, value }) => (
      <h6
        className="text-heading text-sm font-semibold my-2 scroll-mt-28"
        id={headingId(value)}
      >
        {children}
      </h6>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-indigo-500 pl-4 italic my-4 text-gray-600 dark:text-gray-300">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => (
      <p className="text-body my-2 leading-relaxed">{children}</p>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    underline: ({ children }) => <span className="underline">{children}</span>,
    link: ({ value, children }) => (
      <a
        className="text-blue-600 hover:underline dark:text-blue-400"
        href={value?.href}
        rel="noopener noreferrer"
        target="_blank"
      >
        {children}
      </a>
    ),
  },
  };
}

type PortableTextRendererProps = {
  value: any;
  headingIds?: Record<string, string>;
};

const PortableTextRenderer: React.FC<PortableTextRendererProps> = ({
  value,
  headingIds,
}) => {
  const components = useMemo(() => createComponents(headingIds), [headingIds]);

  return <PortableText components={components} value={value} />;
};

export default PortableTextRenderer;
