import type { Metadata } from "next";
import Link from "@/components/app-link";
import { CompareView, type CompareParams } from "@/components/ai-tools-compare-view";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "../../ai-tools.css";

const description =
  "Compare two AI tools by primary purpose, common use cases and practical considerations. Check official websites for current pricing and plan availability.";

export const metadata: Metadata = {
  title: "Compare AI Tools",
  description,
  alternates: { canonical: "/ai-tools/compare" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    title: `Compare AI Tools | ${SITE_NAME}`,
    description,
    url: "/ai-tools/compare",
  },
};


export default async function ServerComparison({ searchParams }: { searchParams: Promise<CompareParams> }) {
  const params = await searchParams;
  return (
    <main id="main-content" className="ai-tools-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "AI Tools", item: `${SITE_URL}/ai-tools` },
          { "@type": "ListItem", position: 3, name: "Compare AI Tools", item: `${SITE_URL}/ai-tools/compare` },
        ],
      }) }} />
      <CompareView params={params} />
      <p className="wrap ai-tools-form-hint"><Link href="/ai-tools/compare">Use the local browser comparison</Link></p>
    </main>
  );
}
