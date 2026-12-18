import { permanentRedirect } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Old non-localized URL. Keep it alive and send visitors to the English page. */
export default async function LegacyCaseStudyRedirect({ params }: Props) {
  const { slug } = await params;

  permanentRedirect(`/en/case-study/${encodeURIComponent(slug)}`);
}
