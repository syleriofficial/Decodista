import type { Metadata } from "next";
import Link from "@/components/app-link";
import { ArrowRight, ArrowUpRight, BookOpen, GitCompareArrows, Search } from "lucide-react";
import { AiToolsExplorer } from "@/components/ai-tools-explorer";
import { AiTaskFinder } from "@/components/ai-task-finder";
import { AI_TOOLS, AI_TOOL_CATEGORIES } from "@/lib/ai-tools";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./ai-tools.css";

const description =
  "Find AI tools by task, compare documented plans and explore alternatives across writing, coding, research, design, video, audio and more. Official sources and clear limitations.";

export const metadata: Metadata = {
  title: "AI Tools Directory & Comparison",
  description,
  alternates: { canonical: "/ai-tools" },
  // Phase 3A: only the reviewed discovery directory is indexable.
  // Individual profiles and other product routes remain noindex.
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    title: `AI Tools Directory | ${SITE_NAME}`,
    description,
    url: "/ai-tools",
  },
  twitter: { card: "summary", title: `AI Tools Directory | ${SITE_NAME}`, description },
};

export default function AIToolsPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "AI Tools", item: `${SITE_URL}/ai-tools` },
    ],
  };

  return (
    <main id="main-content" className="ai-tools-page ai-tools-discovery-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <section className="ai-tools-discovery-hero wrap" aria-labelledby="ai-tools-hero-title">
        <div className="ai-tools-discovery-copy">
          <span className="ai-tools-discovery-kicker">DECODISTA / AI TOOLS</span>
          <h1 id="ai-tools-hero-title">Find the right <em>AI tool</em> for the job.</h1>
          <p className="ai-tools-discovery-lede">
            Discover tools by task, explore documented plans and compare your shortlist.
          </p>
          <div className="ai-tools-discovery-actions">
            <a href="#ai-tool-query" className="ai-tools-discovery-primary"><Search size={18} aria-hidden="true" /> Search AI tools</a>
            <a href="#ai-task-finder" className="ai-tools-discovery-secondary">Find by task <ArrowRight size={16} aria-hidden="true" /></a>
            <Link href="/ai-tools/compare" className="ai-tools-discovery-secondary"><GitCompareArrows size={17} aria-hidden="true" /> Compare tools</Link>
          </div>
          <p className="ai-tools-discovery-meta">{AI_TOOLS.length} tools across {AI_TOOL_CATEGORIES.length - 1} categories · Official sources · No paid rankings</p>
        </div>
      </section>

      <AiToolsExplorer />

      <nav className="ai-tools-decision-links wrap" aria-label="Explore AI tools by decision">
        <Link href="/ai-tools/pricing" className="ai-tools-decision-link">
          <span className="ai-tools-eyebrow">Know the costs</span>
          <strong>Pricing &amp; Plans</strong>
          <span>Official sources, dated checks and clear caveats <ArrowRight size={16} aria-hidden="true" /></span>
        </Link>
        <Link href="/ai-tools/alternatives" className="ai-tools-decision-link">
          <span className="ai-tools-eyebrow">Consider other options</span>
          <strong>Alternatives</strong>
          <span>Other tools for related workflows, without rankings <ArrowRight size={16} aria-hidden="true" /></span>
        </Link>
      </nav>

      <AiTaskFinder />

      <div className="ai-tools-utility-strip wrap">
        <span>Built for informed choices, not popularity contests</span>
        <span><BookOpen size={16} aria-hidden="true" /> Descriptive listings · Official links · No fabricated scores</span>
      </div>

      <section className="ai-tools-method wrap" aria-labelledby="ai-tools-method-title">
        <div className="ai-tools-method-head">
          <span className="ai-tools-eyebrow">A note on comparisons</span>
          <h2 id="ai-tools-method-title">What this directory does—and doesn&apos;t—measure</h2>
          <p>Our source-based comparison focuses on what each product is made for, not a universal &ldquo;best tool&rdquo; score.</p>
        </div>
        <div className="ai-tools-method-grid">
          <article><span>01 / PURPOSE</span><h3>Find the job fit</h3><p>Start with the kind of work you want to complete. Different tools serve different workflows.</p></article>
          <article><span>02 / CONTEXT</span><h3>Know the caveats</h3><p>See practical notes and follow official links for the most current features, access and usage rights.</p></article>
          <article><span>03 / TRANSPARENCY</span><h3>No untested verdicts</h3><p>These profiles use dated provider documentation, not benchmark testing, first-hand reviews or live subscription prices. Unavailable details are not treated as verified.</p></article>
        </div>
      </section>

      <section className="ai-tools-next wrap" aria-labelledby="ai-tools-next-title">
        <div>
          <span className="ai-tools-eyebrow">Also on DECODISTA</span>
          <h2 id="ai-tools-next-title">Go beyond the tool list.</h2>
          <p>Explore AI explainers and practical guides separately from the directory.</p>
        </div>
        <div className="ai-tools-next-links">
          <Link href="/ai">AI explainers <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href="/how-to">How-To guides <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href="/review-methodology">Review methodology <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
