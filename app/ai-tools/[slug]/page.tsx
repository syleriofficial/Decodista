import type { Metadata } from "next";
import Link from "@/components/app-link";
import { AiEvidenceStatus } from "@/components/ai-tools-evidence-status";
import { getAiProfileGuide } from "@/lib/ai-tools-profile-guides";
import { getAiProfileSearchReview, isApprovedAiProfile } from "@/lib/ai-tools-index-policy";
import { getAiToolEvidence } from "@/lib/ai-tools-evidence";
import { getAiToolPricing, describeAiPricingAccess, describeAiPricingBilling } from "@/lib/ai-tools-pricing";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, GitCompareArrows, Info, ShieldCheck } from "lucide-react";
import { AI_TOOLS, findAiTool, getCategoryLabel } from "@/lib/ai-tools";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { notFound, permanentRedirect } from "next/navigation";
import "../ai-tools.css";
import { ElevenLabsVoiceovers } from "./elevenlabs-voiceovers";
import { PerplexityUsage } from "./perplexity-usage";
import { MidjourneyPrivacy, midjourneyPrivacyMetadata } from "./midjourney-privacy";
import { GammaExport } from "./gamma-export";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return AI_TOOLS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = findAiTool(slug);
  if (!tool) return { title: "Tool not found", robots: { index: false, follow: true } };
  const searchReview = getAiProfileSearchReview(tool.slug);
  const privacyMetadata = tool.slug === "midjourney" ? midjourneyPrivacyMetadata : undefined;
  const title = privacyMetadata?.title ?? searchReview?.title ?? `${tool.name} — Overview, Uses & Alternatives`;
  const description = privacyMetadata?.description ?? searchReview?.description ?? `${tool.description} Explore common uses, key considerations and similar AI tools on DECODISTA.`;
  return {
    title,
    description,
    alternates: { canonical: `/ai-tools/${tool.slug}` },
    // Only explicitly approved, source-led decision guides may be indexed.
    // This is not an endorsement or a claim of completed hands-on testing.
    robots: { index: isApprovedAiProfile(tool.slug) && Boolean(getAiProfileGuide(tool.slug)), follow: true },
    openGraph: {
      type: "website",
      title: privacyMetadata?.title ?? searchReview?.title ?? `${tool.name} | AI Tools | ${SITE_NAME}`,
      description,
      url: `/ai-tools/${tool.slug}`,
    },
    twitter: { card: "summary", title: privacyMetadata?.title ?? searchReview?.title ?? `${tool.name} | ${SITE_NAME}`, description },
  };
}

export default async function AiToolProfilePage({ params }: PageProps) {
  const { slug } = await params;
  if (slug === "remove-bg") permanentRedirect("/ai-tools/canva");
  const tool = findAiTool(slug);
  if (!tool) notFound();

  const source = getAiToolEvidence(tool.slug);
  const guide = getAiProfileGuide(tool.slug);
  const pricing = getAiToolPricing(tool.slug);
  const searchReview = getAiProfileSearchReview(tool.slug);
  const alternatives = AI_TOOLS.filter((candidate) =>
    candidate.category === tool.category && candidate.slug !== tool.slug
  );
  const compareWith = alternatives[0];
  const compareUrl = compareWith
    ? `/ai-tools/compare?first=${encodeURIComponent(tool.slug)}&second=${encodeURIComponent(compareWith.slug)}`
    : `/ai-tools/compare?first=${encodeURIComponent(tool.slug)}`;
  const category = getCategoryLabel(tool.category);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "AI Tools", item: `${SITE_URL}/ai-tools` },
      { "@type": "ListItem", position: 3, name: tool.name, item: `${SITE_URL}/ai-tools/${tool.slug}` },
    ],
  };

  return (
    <main id="main-content" className="ai-tools-page ai-tool-profile">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <section className="ai-tools-profile-hero wrap">
        <Link href="/ai-tools" className="ai-tools-back">
          <ArrowLeft size={16} aria-hidden="true" /> Back to the AI Tools directory
        </Link>
        <div className="ai-tools-profile-intro">
          <div className="ai-tools-profile-heading">
            <span className="ai-tools-eyebrow">AI Tools / {category}</span>
            <div className="ai-tools-profile-title">
              <span className={`ai-tools-monogram ai-tools-monogram--${tool.category}`} aria-hidden="true">
                {tool.name.slice(0, 2).toUpperCase()}
              </span>
              <h1>{tool.name}</h1>
            </div>
            <p className="ai-tools-profile-provider">By {tool.provider}</p>
            <p className="ai-tools-profile-lede">{tool.description}</p>
            {tool.slug === "elevenlabs" && (
              <Link className="ai-tools-profile-text-link" href="#elevenlabs-cancellation">
                Using voiceovers after cancellation ↓
              </Link>
            )}
            {tool.slug === "midjourney" && (
              <Link className="ai-tools-profile-text-link" href="#midjourney-image-privacy">
                Make older images private ↓
              </Link>
            )}
            {tool.slug === "gamma" && (
              <nav className="gamma-export-jumps" aria-label="Gamma export guide">
                <Link className="ai-tools-profile-text-link" href="#gamma-export">PowerPoint and PDF exports ↓</Link>
                <Link className="ai-tools-profile-text-link" href="#gamma-watermark">Fix watermark after upgrading ↓</Link>
              </nav>
            )}
            <div className="ai-tools-profile-actions">
              <a className="ai-tools-primary-action" href={tool.officialUrl} target="_blank" rel="noopener noreferrer">
                Official website <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <Link className="ai-tools-secondary-action" href={compareUrl}>
                <GitCompareArrows size={17} aria-hidden="true" /> Compare tools
              </Link>
            </div>
          </div>
          <aside className="ai-tools-profile-summary" aria-label="Quick overview">
            <span className="ai-tools-eyebrow">At a glance</span>
            <dl>
              <div><dt>Provider</dt><dd>{tool.provider}</dd></div>
              <div><dt>Category</dt><dd>{category}</dd></div>
              <div><dt>Directory status</dt><dd>Introductory listing</dd></div>
              <div><dt>Documented access</dt><dd>{describeAiPricingAccess(pricing)}</dd></div>
              <div><dt>Billing model</dt><dd>{describeAiPricingBilling(pricing)}</dd></div>
              <div><dt>Plans & pricing</dt><dd>
                {pricing ? (
                  <>
                    <span>{pricing.planNames.slice(0, 3).join(" · ")}{pricing.planNames.length > 3 ? " · …" : ""}</span>
                    <Link href={`/ai-tools/pricing#plan-${tool.slug}`}> Dated plan sources</Link>
                  </>
                ) : "Confirm with provider"}
              </dd></div>
            </dl>
            <p>Not a hands-on review or a verified live pricing record.</p>
          </aside>
        </div>
      </section>

      <section className="ai-tools-profile-body wrap" aria-label={`${tool.name} profile details`}>
        <div className="ai-tools-profile-main">
          {tool.slug === "perplexity" && <PerplexityUsage />}
          <section className="ai-tools-profile-panel" aria-labelledby="profile-uses-title">
            <span className="ai-tools-eyebrow">01 / Use cases</span>
            <h2 id="profile-uses-title">What people use {tool.name} for</h2>
            <p>These are broad use-case areas for discovery, not independently benchmarked capabilities.</p>
            <ul className="ai-tools-profile-uses">
              {tool.useCases.map((useCase) => (
                <li key={useCase}><span><BookOpen size={17} aria-hidden="true" /></span>{useCase}</li>
              ))}
            </ul>
          </section>
          <section className="ai-tools-profile-panel" aria-labelledby="profile-consider-title">
            <span className="ai-tools-eyebrow">02 / Before you choose</span>
            <h2 id="profile-consider-title">Things worth checking</h2>
            <div className="ai-tools-profile-note">
              <Info size={21} aria-hidden="true" />
              <p>{tool.practicalNote}</p>
            </div>
            <p>
              Compare the available plan with your actual workflow. Check feature availability,
              usage limits, export options and data-handling rules directly with {tool.provider}.
              Offerings and regional access can change.
            </p>
          </section>
          {tool.slug === "midjourney" && <MidjourneyPrivacy />}
          {tool.slug === "gamma" && <GammaExport />}
          {source && (
            <section className="ai-tools-profile-panel ai-tools-profile-evidence-panel" aria-labelledby="profile-sources-title">
              <span className="ai-tools-eyebrow">03 / Provider documentation</span>
              <h2 id="profile-sources-title">What the official source describes</h2>
              <p>Selected product and plan details from the provider. These are not hands-on test findings.</p>
              <ul className="ai-tools-profile-evidence-list">
                {source.findings.map((finding) => <li key={finding}>{finding}</li>)}
              </ul>
              <p className="ai-tools-evidence-caveat">{source.caveat}</p>
              {tool.slug === "midjourney" && (
                <a className="ai-tools-evidence-source" href="https://docs.midjourney.com/hc/en-us/articles/32083055291277-Terms-of-Service" target="_blank" rel="noopener noreferrer">
                  Midjourney terms of service <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              <AiEvidenceStatus checkedOn={source.checkedOn} />
              <a className="ai-tools-evidence-source" href={source.sourceUrl} target="_blank" rel="noopener noreferrer">
                {source.sourceLabel} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </section>
          )}
          {tool.slug === "elevenlabs" && <ElevenLabsVoiceovers />}
          {guide && (
            <section className="ai-tools-profile-panel" aria-labelledby="profile-decision-title">
              <span className="ai-tools-eyebrow">Decision guide / Reader-run exercise</span>
              <h2 id="profile-decision-title">{guide.heading}</h2>
              <p>{guide.fit}</p>
              <h3>Try a representative task</h3>
              <p>{guide.trial}</p>
              <h3>What to check</h3>
              <p>{guide.criteria}</p>
              <h3>When to consider a different workflow</h3>
              <p>{guide.alternative}</p>
              {searchReview && pricing && (
                <>
                  <h3 id="profile-plan-check-title">Before choosing a plan</h3>
                  <p>{searchReview.planCheck}</p>
                  <a className="ai-tools-evidence-source" href={pricing.pricingUrl} target="_blank" rel="noopener noreferrer">
                    Check current provider plans <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </>
              )}
              <p>This exercise is an editorial evaluation protocol, not a test we have performed. Provider information comes from the dated source review above.</p>
              <a className="ai-tools-evidence-source" href={guide.sourceUrl} target="_blank" rel="noopener noreferrer">
                Relevant provider policy or plan documentation <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </section>
          )}
          <section className="ai-tools-profile-panel" aria-labelledby="profile-method-title">
            <span className="ai-tools-eyebrow">Editorial context</span>
            <h2 id="profile-method-title">How to read this profile</h2>
            <p>
              This is a source-based overview from DECODISTA&apos;s directory.
              It does not claim hands-on testing, rank this tool above competitors, or quote live subscription prices.
            </p>
            <Link href="/review-methodology" className="ai-tools-profile-text-link">
              <ShieldCheck size={17} aria-hidden="true" /> Our review methodology <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </section>
        </div>
        <aside className="ai-tools-profile-related" aria-labelledby="related-tools-title">
          <div className="ai-tools-profile-related-card">
            <span className="ai-tools-eyebrow">Same-category discovery</span>
            <h2 id="related-tools-title">Explore alternatives</h2>
            {alternatives.length ? (
              <>
                <p>Other {category.toLowerCase()} tools in this starter directory—not ranked recommendations or direct substitutes.</p>
                <ul>
                  {alternatives.map((candidate) => (
                    <li key={candidate.slug}>
                      <Link href={`/ai-tools/${candidate.slug}`}>
                        <span><strong>{candidate.name}</strong><small>{candidate.provider}</small></span>
                        <ArrowRight size={17} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : <p>There are no other {category.toLowerCase()} profiles in this starter directory yet. Explore the full list for adjacent workflows.</p>}
            <Link className="ai-tools-profile-browse" href="/ai-tools">Browse all AI tools <ArrowRight size={16} aria-hidden="true" /></Link>
            <div className="ai-tools-profile-more-links">
              <Link href={`/ai-tools/alternatives?tool=${tool.slug}`}>Explore alternatives <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link href="/ai-tools/pricing">Browse sourced pricing <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="ai-tools-profile-verify">
            <strong>Check the source</strong>
            <p>For the latest features, eligibility, subscription limits and licensing, use the provider&apos;s official site.</p>
            <a href={tool.officialUrl} target="_blank" rel="noopener noreferrer">
              Visit {tool.provider} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </section>
    </main>
  );
}
