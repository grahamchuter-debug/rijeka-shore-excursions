import { notFound } from "next/navigation";
import { getGuidePageBySlug } from "@/data/guides";
import { GuideArticle } from "@/components/GuideArticle";
import { guideRootPageMetadata } from "@/lib/seo";

const SLUG = "croatia-or-slovenia-shore-excursion-from-rijeka";

export function generateMetadata() {
  const page = getGuidePageBySlug(SLUG);
  if (!page) return {};
  return guideRootPageMetadata(page.slug, page.seoTitle, page.metaDescription, page.imageKey);
}

export default function Page() {
  const page = getGuidePageBySlug(SLUG);
  if (!page) notFound();

  return (
    <GuideArticle
      page={page}
      hubLabel="Rijeka Planning Guides"
      getRelatedPage={(slug) => getGuidePageBySlug(slug)}
    />
  );
}

