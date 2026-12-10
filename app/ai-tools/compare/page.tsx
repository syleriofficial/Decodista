import type { Metadata } from "next";
import Link from "@/components/app-link";
import { AiEvidenceStatus } from "@/components/ai-tools-evidence-status";
import { getAiToolEvidence } from "@/lib/ai-tools-evidence";
import { getAiToolPricing, describeAiPricingAccess, describeAiPricingBilling } from "@/lib/ai-tools-pricing";
import { compareListedAiWorkflows } from "@/lib/ai-tools-compare-workflows";
import { AI_DECISION_EVIDENCE, compareAiDecisionEvidence, type AiDecisionEvidence, type AiDecisionDimension } from "@/lib/ai-tools-decision-evidence";
import type { AiToolPricingRecord } from "@/lib/ai-tools-pricing";
import { AiAppBuilderCostComparison } from "@/components/ai-app-builder-cost-comparison";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitCompareArrows } from "lucide-react";
import { AI_TOOLS, findAiTool, getCategoryLabel } from "@/lib/ai-tools";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "../ai-tools.css";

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

// These immutable catalog option elements are shared across both selects and requests.
const TOOL_OPTIONS = AI_TOOLS.map((tool) => <option key={tool.slug} value={tool.slug}>{tool.name}</option>);

const DECISION_COVERAGE = new Set(AI_DECISION_EVIDENCE.map((item) => item.slug)).size;

type CompareSearchParams = Promise<{ first?: string | string[]; second?: string | string[] }>;

function single(value: string | string[] | undefined) {
  return typeof value === "string" ? value : Array.isArray(value) ? value[0] : undefined;
}

const decisionQuestions: Record<AiDecisionDimension, string> = {
  limits: "Confirm plan-specific allowances and what happens after the limit.",
  rights: "Check commercial permissions, ownership, third-party rights and applicable plan terms.",
  export: "Check supported file formats, downloads, watermarks, permissions and export allowances.",
  privacy: "Check data retention, training controls, sharing visibility and workspace policies.",
};

function DecisionCell({ evidence, dimension, pricing }: { evidence?: AiDecisionEvidence; dimension: AiDecisionDimension; pricing?: AiToolPricingRecord }) {
  if (evidence) return (
    <>
      <span className="ai-tools-decision-status">Targeted source note</span>
      <p>{evidence.summary}</p>
      <a href={evidence.sourceUrl} target="_blank" rel="noopener noreferrer">Official source <ArrowUpRight size={14} aria-hidden="true" /></a>
      <small>Checked <time dateTime={evidence.checkedOn}>{evidence.checkedOn}</time></small>
    </>
  );
  if (dimension === "limits" && pricing) return (
    <>
      <span className="ai-tools-decision-status">Plan snapshot; exact limits not independently checked</span>
      <p>{pricing.evidence}</p>
      <p>{pricing.caution}</p>
      <a href={pricing.pricingUrl} target="_blank" rel="noopener noreferrer">Official plan source <ArrowUpRight size={14} aria-hidden="true" /></a>
      <small>Checked <time dateTime={pricing.checkedOn}>{pricing.checkedOn}</time></small>
    </>
  );
  return (
    <>
      <span className="ai-tools-decision-unknown">Not assessed for this dimension</span>
      <p>{decisionQuestions[dimension]}</p>
      <p className="ai-tools-decision-note">No conclusion about availability or permission.</p>
    </>
  );
}

export default async function CompareAiToolsPage({ searchParams }: { searchParams: CompareSearchParams }) {
  const params = await searchParams;
  const first = findAiTool(single(params.first) ?? "") ?? findAiTool("chatgpt");
  const requestedSecond = findAiTool(single(params.second) ?? "");
  const second = requestedSecond && requestedSecond.slug !== first.slug
    ? requestedSecond
    : AI_TOOLS.find((tool) => tool.slug !== first.slug && tool.category === first.category)
      ?? AI_TOOLS.find((tool) => tool.slug !== first.slug)!;

  const officialSources = [first, second].map((tool) => ({ tool, evidence: getAiToolEvidence(tool.slug) }));
  const workflowComparison = compareListedAiWorkflows(first.slug, second.slug);
  const firstPlans = getAiToolPricing(first.slug);
  const secondPlans = getAiToolPricing(second.slug);
  const decisionRows = compareAiDecisionEvidence(first.slug, second.slug);
  const decisionCoverage = DECISION_COVERAGE;
  const rows = [
    { title: "Made by", a: first.provider, b: second.provider },
    { title: "Primary category", a: getCategoryLabel(first.category), b: getCategoryLabel(second.category) },
    { title: "Overview", a: first.description, b: second.description },
    { title: "Common use cases", a: first.useCases.join(" · "), b: second.useCases.join(" · ") },
    { title: "Practical consideration", a: first.practicalNote, b: second.practicalNote },
    { title: "Documented access", a: describeAiPricingAccess(firstPlans), b: describeAiPricingAccess(secondPlans) },
    { title: "Billing model", a: describeAiPricingBilling(firstPlans), b: describeAiPricingBilling(secondPlans) },
    { title: "Output restrictions", a: firstPlans?.restriction ?? "Not assessed; check provider terms.", b: secondPlans?.restriction ?? "Not assessed; check provider terms." },
    {
      title: "Plan names in dated provider sources",
      a: firstPlans ? firstPlans.planNames.join(" · ") : "Confirm on provider website",
      b: secondPlans ? secondPlans.planNames.join(" · ") : "Confirm on provider website",
    },
  ];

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
      <section className="ai-tools-compare-hero wrap">
        <Link href="/ai-tools" className="ai-tools-back"><ArrowLeft size={16} aria-hidden="true" /> Back to AI Tools</Link>
        <span className="ai-tools-eyebrow">A side-by-side starting point</span>
        <h1>Compare <em>AI tools</em> with context.</h1>
        <p>No fictional ratings, winner badges or unsupported performance claims. Use this view to understand each tool&apos;s general role—and investigate before buying.</p>
      </section>

      <section className="ai-tools-compare-main wrap" aria-labelledby="ai-tools-compare-title">
        <div className="ai-tools-section-heading">
          <div>
            <span className="ai-tools-eyebrow">Choose two</span>
            <h2 id="ai-tools-compare-title">Make a comparison</h2>
          </div>
        </div>
        <form className="ai-tools-compare-form" action="/ai-tools/compare" method="get">
          <label htmlFor="compare-first">First tool
            <select id="compare-first" name="first" defaultValue={first.slug}>
              {TOOL_OPTIONS}
            </select>
          </label>
          <GitCompareArrows size={23} aria-hidden="true" className="ai-tools-compare-switch" />
          <label htmlFor="compare-second">Second tool
            <select id="compare-second" name="second" defaultValue={second.slug}>
              {TOOL_OPTIONS}
            </select>
          </label>
          <button type="submit">Compare <ArrowRight size={16} aria-hidden="true" /></button>
        </form>
        <div className="ai-tools-compare-actions">
          <p className="ai-tools-form-hint">Selecting the same tool twice will use a different second tool. This is a descriptive overview, not an evaluation of model quality.</p>
          <Link className="ai-tools-swap-link" href={`/ai-tools/compare?first=${second.slug}&second=${first.slug}`}>Swap tools <GitCompareArrows size={16} aria-hidden="true" /></Link>
        </div>

        <section className="ai-tools-quick-compare" aria-labelledby="ai-tools-quick-heading">
          <div className="ai-tools-quick-heading">
            <span className="ai-tools-eyebrow">Quick comparison</span>
            <h2 id="ai-tools-quick-heading">{first.name} vs {second.name}</h2>
          </div>
          <p className="ai-tools-swipe-hint">Scroll sideways to compare both tools.</p>
        <div className="ai-tools-table-scroll" role="region" aria-label={`${first.name} and ${second.name} comparison table`} tabIndex={0}>
          <table className="ai-tools-compare-table">
            <caption className="sr-only">Side-by-side descriptive comparison of {first.name} and {second.name}</caption>
            <thead>
              <tr>
                <th scope="col">At a glance</th>
                <th scope="col"><Link href={`/ai-tools/${first.slug}`} className="ai-tools-compare-tool-name">{first.name}</Link><small>{first.provider}</small></th>
                <th scope="col"><Link href={`/ai-tools/${second.slug}`} className="ai-tools-compare-tool-name">{second.name}</Link><small>{second.provider}</small></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.title}>
                  <th scope="row">{row.title}</th>
                  <td>{row.a}</td>
                  <td>{row.b}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">Access evidence and limits</th>
                {[firstPlans, secondPlans].map((record, index) => <td key={index}>{record?.accessSource ? <>{record.accessSource.note} <a href={record.accessSource.url} target="_blank" rel="noopener noreferrer">Access source ({record.accessSource.checkedOn}) <ArrowUpRight size={15} aria-hidden="true" /></a></> : "See dated plan documentation; verify current limits."}</td>)}
              </tr>
              <tr>
                <th scope="row">Official plan source</th>
                <td>{firstPlans ? <a href={firstPlans.pricingUrl} target="_blank" rel="noopener noreferrer">Plans checked {firstPlans.checkedOn} <ArrowUpRight size={15} aria-hidden="true" /></a> : "Not reviewed"}</td>
                <td>{secondPlans ? <a href={secondPlans.pricingUrl} target="_blank" rel="noopener noreferrer">Plans checked {secondPlans.checkedOn} <ArrowUpRight size={15} aria-hidden="true" /></a> : "Not reviewed"}</td>
              </tr>
              <tr>
                <th scope="row">Verify with provider</th>
                <td><a href={first.officialUrl} target="_blank" rel="noopener noreferrer">Official {first.name} website <ArrowUpRight size={15} aria-hidden="true" /></a></td>
                <td><a href={second.officialUrl} target="_blank" rel="noopener noreferrer">Official {second.name} website <ArrowUpRight size={15} aria-hidden="true" /></a></td>
              </tr>
            </tbody>
          </table>
        </div>
        </section>


        <section className="ai-tools-decision-comparison" aria-labelledby="ai-tools-decision-heading">
          <span className="ai-tools-eyebrow">Before you commit</span>
          <h2 id="ai-tools-decision-heading">Compare usage, rights, exports and privacy</h2>
          <p>Start with dated plan evidence for every listed tool. Targeted decision notes currently cover {decisionCoverage} of {AI_TOOLS.length} tools, with separate sources and dates. The notes are selective, not a complete legal or privacy review.</p>
          <p className="ai-tools-swipe-hint">Scroll sideways to compare both tools.</p>
          <div className="ai-tools-table-scroll" role="region" aria-label={`${first.name} and ${second.name} decision evidence table`} tabIndex={0}>
            <table className="ai-tools-decision-table">
              <caption className="sr-only">Documented decision considerations for {first.name} and {second.name}</caption>
              <thead><tr><th scope="col">Decision factor</th><th scope="col">{first.name}</th><th scope="col">{second.name}</th></tr></thead>
              <tbody>
                {decisionRows.map((row) => (
                  <tr key={row.id} data-decision={row.id}>
                    <th scope="row">{row.label}</th>
                    <td><DecisionCell evidence={row.first} dimension={row.id} pricing={firstPlans} /></td>
                    <td><DecisionCell evidence={row.second} dimension={row.id} pricing={secondPlans} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ai-tools-decision-disclaimer">Missing evidence is not a negative finding. Commercial permission does not guarantee copyright protection; privacy controls do not guarantee confidentiality. Account type, jurisdiction and plan terms can change. Verify the relevant provider documentation before paying or uploading sensitive material.</p>
        </section>

        <AiAppBuilderCostComparison firstSlug={first.slug} secondSlug={second.slug} />

        <section className="ai-tools-workflow-comparison" aria-labelledby="ai-tools-workflow-heading">
          <div className="ai-tools-workflow-heading">
            <span className="ai-tools-eyebrow">Structured task comparison</span>
            <h2 id="ai-tools-workflow-heading">Where the listed workflows overlap</h2>
            <p>These labels come from the curated tool directory and its dated provider sources—not a hands-on test or a complete feature inventory.</p>
          </div>
          <dl className="ai-tools-workflow-summary" aria-label="Workflow label counts in this directory">
            <div><dt>Shared listed tasks</dt><dd>{workflowComparison.sharedCount}</dd></div>
            <div><dt>Listed for {first.name} only</dt><dd>{workflowComparison.firstOnlyCount}</dd></div>
            <div><dt>Listed for {second.name} only</dt><dd>{workflowComparison.secondOnlyCount}</dd></div>
          </dl>
          {workflowComparison.sharedCount === 0 && (
            <p className="ai-tools-workflow-zero">No shared task labels in our current directory. That is not proof these products cannot perform overlapping work.</p>
          )}
          <div className="ai-tools-table-scroll" role="region"
            aria-label={`${first.name} and ${second.name} listed workflow table`} tabIndex={0}>
            <table className="ai-tools-workflow-table">
              <caption className="sr-only">Curated listed tasks for {first.name} and {second.name}; not independent test results</caption>
              <thead><tr>
                <th scope="col">Task</th>
                <th scope="col">{first.name}</th>
                <th scope="col">{second.name}</th>
              </tr></thead>
              <tbody>
                {workflowComparison.rows.map((item) => (
                  <tr key={item.job} data-workflow={item.job}>
                    <th scope="row">{item.label}</th>
                    <td><span className={item.firstListed ? "ai-tools-workflow-listed" : "ai-tools-workflow-unknown"}>
                      {item.firstListed ? "Listed use" : "Not listed here"}
                    </span></td>
                    <td><span className={item.secondListed ? "ai-tools-workflow-listed" : "ai-tools-workflow-unknown"}>
                      {item.secondListed ? "Listed use" : "Not listed here"}
                    </span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ai-tools-workflow-disclaimer">
            <strong>Important:</strong> “Not listed here” means this directory has not categorized that use for the product; it does not mean a missing feature. “Listed use” is not a promise about capabilities, quality, model versions, regional access or plan entitlements. Check the official sources below.
          </p>
        </section>

        <section className="ai-tools-compare-evidence" aria-labelledby="ai-tools-compare-evidence-heading">
          <span className="ai-tools-eyebrow">Source trail</span>
          <h2 id="ai-tools-compare-evidence-heading">Verify the details for each tool</h2>
          <p>Comparisons here are descriptive, not tests. Where a source has been reviewed, the record below explains what is documented and when it was checked.</p>
          <div className="ai-tools-compare-evidence-grid">
            {officialSources.map(({ tool, evidence }) => (
              <div className="ai-tools-compare-evidence-card" key={tool.slug}>
                <h3>{tool.name}</h3>
                {evidence ? (
                  <>
                    <AiEvidenceStatus checkedOn={evidence.checkedOn} />
                    <ul>{evidence.findings.slice(0, 2).map((finding) => <li key={finding}>{finding}</li>)}</ul>
                    <a href={evidence.sourceUrl} target="_blank" rel="noopener noreferrer">{evidence.sourceLabel} <ArrowUpRight size={16} aria-hidden="true" /></a>
                  </>
                ) : (
                  <>
                    <p>A dated feature audit is not available for this tool yet. Consult the provider directly.</p>
                    <a href={tool.officialUrl} target="_blank" rel="noopener noreferrer">Official website <ArrowUpRight size={16} aria-hidden="true" /></a>
                  </>
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="ai-tools-compare-notice">
          <strong>How to use this comparison</strong>
          <p>Decide which features you actually need. Then confirm plan limits, data handling, export options and current prices on both official websites. This page does not imply first-hand testing, a paid recommendation or real-time pricing data.</p>
        </div>
      </section>
    </main>
  );
}
