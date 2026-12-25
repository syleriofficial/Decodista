import type { Metadata } from "next";
import Link from "@/components/app-link";
import { AiEvidenceStatus } from "@/components/ai-tools-evidence-status";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarClock, CircleAlert, ShieldCheck } from "lucide-react";
import { AI_TOOLS } from "@/lib/ai-tools";
import { getAiToolEvidence } from "@/lib/ai-tools-evidence";
import { AI_TOOL_PRICING, PRICING_LAST_EXPANDED_ON, AI_PRICING_ACCESS_LABELS, describeAiPricingAccess, describeAiPricingBilling, type AiPricingAccess } from "@/lib/ai-tools-pricing";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "../ai-tools.css";

const description = "Compare AI tool plans, free access and usage limits. Work out when annual billing saves money and check dated sources for each provider.";

export const metadata: Metadata = {
  title: "AI Tool Pricing & Plans",
  description,
  alternates: { canonical: "/ai-tools/pricing" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    title: `AI Tool Pricing & Plans | ${SITE_NAME}`,
    description,
    url: "/ai-tools/pricing",
  },
  twitter: { card: "summary", title: `Pricing & Plans | ${SITE_NAME}`, description },
};

function formatReviewDate(date: string): string {
  return new Date(date + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}

export default function AiToolsPricingPage() {
  const latestSourceDate = AI_TOOL_PRICING.reduce<string>((latest, record) => record.checkedOn > latest ? record.checkedOn : latest, PRICING_LAST_EXPANDED_ON);
  return (
    <main id="main-content" className="ai-tools-page ai-tools-pricing-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "AI Tools", item: `${SITE_URL}/ai-tools` },
          { "@type": "ListItem", position: 3, name: "Pricing & Plans", item: `${SITE_URL}/ai-tools/pricing` },
        ],
      }) }} />
      <section className="ai-tools-feature-hero wrap">
        <Link className="ai-tools-back" href="/ai-tools"><ArrowLeft size={17} aria-hidden="true" /> Back to AI Tools</Link>
        <span className="ai-tools-eyebrow">Pricing desk / Source-led research</span>
        <h1>Know the plan <em>before you pay.</em></h1>
        <p>Compare access, usage limits and billing terms across {AI_TOOL_PRICING.length} AI tools. Each entry links to the provider and shows when we checked its plans.</p>
        <div className="ai-tools-feature-meta"><CalendarClock size={17} aria-hidden="true" /> New sources added: <time dateTime={latestSourceDate}>{formatReviewDate(latestSourceDate)}</time> <span aria-hidden="true">·</span> Review dates shown separately on each provider <span aria-hidden="true">·</span> Not real-time pricing</div>
        <AiEvidenceStatus checkedOn={latestSourceDate} />
      </section>

      <section className="ai-tools-pricing-checklist wrap" aria-labelledby="billing-example">
        <div>
          <span className="ai-tools-eyebrow">Worked example · Illustrative prices</span>
          <h2 id="billing-example">How many months will you use the tool?</h2>
          <p>Suppose the same features cost $15 a month or $120 upfront for a year. The annual plan works out to $10 a month, but you pay for all twelve months even if your project ends early.</p>
        </div>
        <ol>
          <li><strong>Three months of work</strong><span>Paying monthly costs $45. Cancel before the fourth payment and you keep $75.</span></li>
          <li><strong>Eight months of work</strong><span>Both options cost $120. Divide the annual total by the monthly rate to find this break-even point for your own plan.</span></li>
          <li><strong>A full year of work</strong><span>Monthly payments total $180. Annual billing saves $60 if seat counts, usage allowances and extra charges stay the same.</span></li>
        </ol>
      </section>

      <section className="ai-tools-price-section wrap" aria-labelledby="ai-tools-pricing-title">
        <div className="ai-tools-section-heading">
          <div><span className="ai-tools-eyebrow">Official sources</span><h2 id="ai-tools-pricing-title">Plans at a glance</h2><p>Providers can change subscription terms without notice. Open the source for the total in your region.</p></div>
          <span className="ai-tools-count-label">{AI_TOOL_PRICING.length} official plan sources</span>
        </div>
        <div className="ai-tools-pricing-access-summary" aria-label="Access classifications">
          {(Object.keys(AI_PRICING_ACCESS_LABELS) as AiPricingAccess[]).map((access) => (
            <div key={access}><strong>{AI_TOOL_PRICING.filter((record) => record.access === access).length}</strong><span>{AI_PRICING_ACCESS_LABELS[access]}</span></div>
          ))}
        </div>
        <p className="ai-tools-price-evidence">Access categories describe dated evidence, not current entitlements. Trials are separate from ongoing free access. Credits may be included in a plan without extra charges. Commercial rights and export terms require separate confirmation; no restriction listed here is not permission.</p>
        <div className="ai-tools-price-grid">
          {AI_TOOL_PRICING.map((record) => {
            const tool = AI_TOOLS.find((item) => item.slug === record.slug)!;
            const source = getAiToolEvidence(tool.slug);
            return (
              <article className="ai-tools-price-card" key={record.slug} id={`plan-${record.slug}`}>
                <div className="ai-tools-price-card-top">
                  <div className="ai-tools-price-brand">
                    <span className={`ai-tools-monogram ai-tools-monogram--${tool.category}`} aria-hidden="true">{tool.name.slice(0, 2).toUpperCase()}</span>
                    <div><h3><Link href={`/ai-tools/${tool.slug}`}>{tool.name}</Link></h3><span>{tool.provider}</span></div>
                  </div>
                  <span className="ai-tools-price-status"><ShieldCheck size={14} aria-hidden="true" /> Official source</span>
                </div>
                <p className="ai-tools-price-reviewed">Source checked <time dateTime={record.checkedOn}>{formatReviewDate(record.checkedOn)}</time></p>
                <AiEvidenceStatus checkedOn={record.checkedOn} />
                <div className="ai-tools-price-body">
                  <span className="ai-tools-price-label">Identified plans</span>
                  <ul className="ai-tools-plan-pills">{record.planNames.map((plan) => <li key={plan}>{plan}</li>)}</ul>
                  <dl className="ai-tools-pricing-intelligence">
                    <div><dt>Access</dt><dd>{describeAiPricingAccess(record)}</dd></div>
                    <div><dt>Billing</dt><dd>{describeAiPricingBilling(record)}</dd></div>
                    <div><dt>Output restrictions</dt><dd>{record.restriction ?? "Not assessed; check provider terms."}</dd></div>
                  </dl>
                  {record.accessSource && <p className="ai-tools-access-evidence">{record.accessSource.note} <a href={record.accessSource.url} target="_blank" rel="noopener noreferrer">Access documentation ({formatReviewDate(record.accessSource.checkedOn)}) <ArrowUpRight size={13} aria-hidden="true" /></a></p>}
                  <p className="ai-tools-price-summary">{record.priceSummary}</p>
                  {record.verifiedAmount && (
                    <div className="ai-tools-verified-amount">
                      <span>{record.verifiedAmount.plan} · USD list price checked {formatReviewDate(record.checkedOn)}</span>
                      <strong>{record.verifiedAmount.price}</strong>
                      <small>{record.verifiedAmount.billing}</small>
                    </div>
                  )}
                  <p className="ai-tools-price-evidence">{record.evidence}</p>
                  {source && (
                    <div className="ai-tools-price-capabilities">
                      <strong>Documented product details</strong>
                      <ul>{source.findings.slice(0, 2).map((finding) => <li key={finding}>{finding}</li>)}</ul>
                      <a href={source.sourceUrl} target="_blank" rel="noopener noreferrer">
                        Product documentation <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  )}
                  <div className="ai-tools-price-caution"><CircleAlert size={17} aria-hidden="true" /><p>{record.caution}</p></div>
                </div>
                <div className="ai-tools-price-actions">
                  <a href={record.pricingUrl} rel="noopener noreferrer" target="_blank">Official pricing <ArrowUpRight size={16} aria-hidden="true" /></a>
                  <Link href={`/ai-tools/${record.slug}`}>Tool profile <ArrowRight size={16} aria-hidden="true" /></Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="ai-tools-app-cost-link wrap" aria-labelledby="ai-tools-app-cost-link-title">
        <div><span className="ai-tools-eyebrow">Building an app?</span>
        <h2 id="ai-tools-app-cost-link-title">How much will it cost to keep your app running?</h2>
        <p>Lovable, Bolt and Replit meter usage differently. Compare official billing mechanics before paying.</p></div>
        <Link href="/ai-tools/compare?first=lovable&second=bolt">Compare app-builder costs <ArrowRight size={17} aria-hidden="true" /></Link>
      </section>
      <section className="ai-tools-pricing-checklist wrap" aria-labelledby="ai-tools-pricing-checklist-title">
        <div>
          <span className="ai-tools-eyebrow">Before you subscribe</span>
          <h2 id="ai-tools-pricing-checklist-title">Check the cost that actually applies to you.</h2>
          <p>A dated snapshot can help you shortlist, but your provider&apos;s checkout is the final source for the plan, limits, currency and taxes.</p>
        </div>
        <ol>
          <li><strong>Choose a billing term.</strong><span>Check the amount due today, the renewal date and whether you can cancel before a trial converts.</span></li>
          <li><strong>Check limits.</strong><span>Estimate a busy month. For 40 exports at three credits each, you need 120 credits. Check what happens when you run out.</span></li>
          <li><strong>Verify your region.</strong><span>Currency, tax, availability and offers can change at checkout.</span></li>
        </ol>
      </section>
      <div className="ai-tools-feature-end wrap">
        <p>Looking for options for the same kind of work?</p>
        <Link href="/ai-tools/alternatives">Explore alternatives <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </main>
  );
}
