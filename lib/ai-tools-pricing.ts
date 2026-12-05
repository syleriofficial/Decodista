/**
 * Editorial source ledger for the initial AI Tools pricing section.
 *
 * Original four sources were reviewed 2026-11-21; twelve further provider plan
 * sources were checked 2026-11-23. Each record has an explicit review date.
 * Not a real-time feed or a guarantee of price/feature availability.
 * Do not invent localised prices, use affiliate redirects or extrapolate
 * monthly prices from annual promotions.
 */
export const PRICING_CHECKED_ON = "2026-11-21";
export const PRICING_LAST_EXPANDED_ON = "2026-11-23";

export type AiToolPricingRecord = {
  slug: "chatgpt" | "claude" | "gemini" | "perplexity"
    | "adobe-firefly" | "canva" | "cursor" | "elevenlabs"
    | "github-copilot" | "midjourney" | "notebooklm" | "runway"
    | "bolt" | "gamma" | "lovable" | "replit" | "elicit" | "consensus" | "pika" | "descript" | "leonardo-ai" | "ideogram" | "murf-ai" | "speechify-studio" | "suno" | "udio" | "microsoft-copilot" | "grok" | "deepseek" | "mistral-vibe" | "meta-ai" | "openai-codex" | "claude-code" | "devin-desktop" | "v0" | "kiro";
  pricingUrl: string;
  checkedOn: string;
  planNames: readonly string[];
  priceSummary: string;
  evidence: string;
  caution: string;
  verifiedAmount?: {
    plan: string;
    price: string;
    billing: string;
  };
};

export const AI_TOOL_PRICING: readonly AiToolPricingRecord[] = [
  {
    slug: "chatgpt",
    checkedOn: PRICING_CHECKED_ON,
    pricingUrl: "https://chatgpt.com/pricing/",
    planNames: ["Free", "Go", "Plus", "Pro"],
    priceSummary: "Check pricing for your country and subscription tier.",
    evidence: "The official ChatGPT pricing page lists individual Free, Go, Plus and Pro tiers and their feature differences.",
    caution: "The public page did not expose a stable localized numeric subscription price in the source we checked; verify the checkout total in your country.",
  },
  {
    slug: "claude",
    checkedOn: PRICING_CHECKED_ON,
    pricingUrl: "https://claude.com/pricing",
    planNames: ["Free", "Pro", "Max", "Ultra"],
    priceSummary: "Claude publishes USD list prices for its individual plans.",
    evidence: "Claude's official pricing page lists Free, Pro, Max and Ultra. Its Pro plan is listed as US$20 monthly or US$200 billed up front annually.",
    caution: "USD public pricing is not a guaranteed local checkout quote. Taxes, country availability and usage limits may vary.",
    verifiedAmount: { plan: "Pro", price: "US$20", billing: "per month if billed monthly; US$200/year with annual billing" },
  },
  {
    slug: "gemini",
    checkedOn: PRICING_CHECKED_ON,
    pricingUrl: "https://one.google.com/intl/en_in/about/google-ai-plans/",
    planNames: ["Google AI Plus", "Google AI Pro", "Google AI Ultra"],
    priceSummary: "Check Google One for local currency pricing.",
    evidence: "Google's official AI plans comparison lists Plus, Pro and Ultra offerings and shows how benefits vary between plans.",
    caution: "Google AI plan pricing and included benefits are region-dependent. The accessible source did not provide a stable INR price suitable for publishing.",
  },
  {
    slug: "perplexity",
    checkedOn: PRICING_CHECKED_ON,
    pricingUrl: "https://www.perplexity.ai/pro",
    planNames: ["Pro", "Max"],
    priceSummary: "Check the official checkout for monthly or annual offers.",
    evidence: "Perplexity's public product page shows Pro and Max subscriptions with differing usage and research-related benefits.",
    caution: "The public page includes promotional or annual-billing offers that may change. Do not treat promotional prices as permanent month-to-month rates.",
  },
  {
    slug: "adobe-firefly",
    checkedOn: PRICING_LAST_EXPANDED_ON,
    pricingUrl: "https://www.adobe.com/products/firefly/plans.html",
    planNames: ["Firefly Free","Firefly Standard","Firefly Pro"],
    priceSummary: "Check Adobe for regional plan prices and generative-credit allowances.",
    evidence: "Adobe describes limited Free access and paid Standard and Pro plans, with access to generative features governed by credits.",
    caution: "Credits, partner-model usage, promotions and commercial rights differ by plan and market.",
  },
  {
    slug: "canva",
    checkedOn: PRICING_LAST_EXPANDED_ON,
    pricingUrl: "https://www.canva.com/pricing/",
    planNames: ["Free","Pro","Business","Enterprise"],
    priceSummary: "Check Canva for country-specific pricing and plan AI allowances.",
    evidence: "Canva lists Free, Pro, Business and Enterprise plans, with different AI allowances, design assets and collaboration features.",
    caution: "Trials, nonprofit/education eligibility and promotional pricing are not universal subscription rates.",
  },
  {
    slug: "cursor",
    checkedOn: PRICING_LAST_EXPANDED_ON,
    pricingUrl: "https://cursor.com/pricing",
    planNames: ["Free","Plus","Premium","Super","Ultra"],
    priceSummary: "Confirm X Subscription access, usage pools and separate model billing.",
    evidence: "Current Cursor plans include Free, Plus, Premium, Super and Ultra; legacy Hobby and Pro subscriptions follow different terms.",
    caution: "Third-party models can be charged separately at API list prices; legacy plans and taxes differ.",
  },
  {
    slug: "elevenlabs",
    checkedOn: PRICING_LAST_EXPANDED_ON,
    pricingUrl: "https://elevenlabs.io/pricing",
    planNames: ["Free","Starter","Creator","Pro","Scale","Business"],
    priceSummary: "Confirm text-to-speech credits, usage rights and monthly billing.",
    evidence: "ElevenLabs advertises Free, Starter, Creator, Pro, Scale and Business, with different credit allowances.",
    caution: "Black Friday and introductory offers are temporary; credits, seats and commercial rights vary.",
  },
  {
    slug: "github-copilot",
    checkedOn: PRICING_LAST_EXPANDED_ON,
    pricingUrl: "https://docs.github.com/en/copilot/get-started/plans",
    planNames: ["Copilot Free","Copilot Pro","Copilot Pro+","Copilot Max"],
    priceSummary: "Verify GitHub AI Credits, agent features and model access.",
    evidence: "GitHub lists four individual plans and varying monthly credit allowances, model access and agent eligibility.",
    caution: "Business, student and enterprise eligibility, policy and overage rules are separate.",
  },
  {
    slug: "midjourney",
    checkedOn: PRICING_LAST_EXPANDED_ON,
    pricingUrl: "https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans",
    planNames: ["Basic","Standard","Pro","Mega"],
    priceSummary: "Check image and video generation allowances and billing terms.",
    evidence: "Midjourney publishes four subscription tiers; Relax and Stealth modes depend on the plan.",
    caution: "Annual billing is paid upfront; private generations and video allowances have tier-specific restrictions.",
  },
  {
    slug: "notebooklm",
    checkedOn: PRICING_LAST_EXPANDED_ON,
    pricingUrl: "https://support.google.com/gemininotebook/answer/16213268",
    planNames: ["Standard access","With Google AI Plus","With Google AI Pro","With Google AI Ultra"],
    priceSummary: "Check Google AI or Workspace eligibility and source-processing limits.",
    evidence: "Gemini Notebook offers standard access and higher limits for eligible Google AI Plus, Pro, Ultra and Workspace subscribers.",
    caution: "These are access levels linked to Google subscriptions, not four separate Notebook checkouts.",
  },
  {
    slug: "runway",
    checkedOn: PRICING_LAST_EXPANDED_ON,
    pricingUrl: "https://help.runwayml.com/hc/en-us/articles/21664961171475-Which-plan-is-right-for-me",
    planNames: ["Free","Standard","Pro","Max","Team"],
    priceSummary: "Check generation credits, output access and plan billing.",
    evidence: "Runway describes Free, Standard, Pro, Max and Team options with different credit and collaboration limits.",
    caution: "Existing subscribers may see legacy Unlimited terms; credits, usage and model access can change.",
  },
  {
    slug: "bolt",
    checkedOn: PRICING_LAST_EXPANDED_ON,
    pricingUrl: "https://bolt.new/pricing",
    planNames: ["Free","Pro","Teams","Enterprise"],
    priceSummary: "Check available AI token allowances and workspace billing on the official plan page.",
    evidence: "Bolt lists free and paid options, with paid token allowances and collaboration features differing by subscription.",
    caution: "Token quotas, rollover terms, published app hosting and team-seat billing can affect the total cost.",
  },
  {
    slug: "gamma",
    checkedOn: PRICING_LAST_EXPANDED_ON,
    pricingUrl: "https://gamma.app/en/pricing",
    planNames: ["Free","Plus","Pro","Ultra","Business"],
    priceSummary: "Check AI credits, export options, branding and seats on Gamma's official pricing page.",
    evidence: "Gamma lists individual Free, Plus, Pro and Ultra options and business offerings, with differing generation and collaboration allowances.",
    caution: "Annual billing, AI credits and optional additional seats change the effective cost; verify region and checkout.",
  },
  {
    slug: "lovable",
    checkedOn: PRICING_LAST_EXPANDED_ON,
    pricingUrl: "https://lovable.dev/pricing",
    planNames: ["Free","Pro","Business","Enterprise"],
    priceSummary: "Check Lovable credits, hosting and usage-based billing for each subscription.",
    evidence: "Lovable lists Free, Pro and Business workspaces and enterprise arrangements, with credits for building and hosting.",
    caution: "Credit consumption and workspace limits vary by operation and subscription; do not infer a flat all-in cost.",
  },
  {
    slug: "replit",
    checkedOn: PRICING_LAST_EXPANDED_ON,
    pricingUrl: "https://replit.com/pricing",
    planNames: ["Starter","Core","Pro","Enterprise"],
    priceSummary: "Review Replit credits, deployment resources and usage-based charges on its official plans page.",
    evidence: "Replit lists a Starter entry tier and Core/Pro paid plans, with enterprise terms for larger organizations.",
    caution: "Agent credits, database/hosting consumption and extra usage can be billed separately from the base subscription.",
  },
  {
    slug: "elicit",
    checkedOn: "2026-11-30",
    pricingUrl: "https://elicit.com/pricing",
    planNames: ["Basic (free)","Plus","Pro","Scale","Enterprise"],
    priceSummary: "Check the provider's industry-specific plans and usage allowances.",
    evidence: "Basic has no subscription fee; paid tiers expand usage and eligible review workflows. Industry-specific offerings may differ.",
    caution: "Annual displayed rates require annual billing; workflow usage, academic eligibility and seats affect the actual cost.",
  },
  {
    slug: "consensus",
    checkedOn: "2026-11-30",
    pricingUrl: "https://help.consensus.app/en/articles/10087865-subscription-plans",
    planNames: ["Free","Pro","Deep","Teams","Enterprise"],
    priceSummary: "Compare research-message and Deep review allowances before subscribing.",
    evidence: "Free access includes limited advanced research use, while Pro and Deep increase allowances. Organization plans have separate terms.",
    caution: "Confirm current quotas, discounts and local checkout costs; monthly and annual prices are not interchangeable.",
  },
  {
    slug: "pika",
    checkedOn: "2026-11-30",
    pricingUrl: "https://pika.art/pricing",
    planNames: ["Free","Starter","Creator","Fancy"],
    priceSummary: "Check credit allowances, top-up prices and commercial licensing on the current plan page.",
    evidence: "The current plan table and FAQ describe Free, Starter, Creator and Fancy tiers, with differences in credit allowances and concurrent generation.",
    caution: "Older pages or existing accounts may use Basic, Standard or Pro names. Check current account terms, billing period and commercial rights.",
  },
  {
    slug: "descript",
    checkedOn: "2026-11-30",
    pricingUrl: "https://www.descript.com/pricing",
    planNames: ["Free","Hobbyist","Creator","Business"],
    priceSummary: "Check media processing limits, AI usage and export allowances for the selected subscription.",
    evidence: "Descript advertises a Free plan and paid Hobbyist, Creator and Business plans, with differing allowances and features.",
    caution: "Check actual regional checkout, billing cycle and any additional usage costs. Free access does not imply unrestricted exports or AI usage.",
  },
  {
    slug: "leonardo-ai",
    checkedOn: "2026-11-30",
    pricingUrl: "https://leonardo.ai/pricing",
    planNames: ["Free","Essential","Premium","Ultimate"],
    priceSummary: "Check individual subscription tokens, model eligibility and image visibility on the provider page.",
    evidence: "The individual tiers have different token allocations and features. Free tokens renew daily; eligible paid plans offer monthly allocations. Private generation is a paid feature.",
    caution: "Relaxed unlimited generation applies only to selected models, not every third-party model. Ownership and licensing terms differ by subscription; confirm current checkout and terms.",
  },
  {
    slug: "ideogram",
    checkedOn: "2026-11-30",
    pricingUrl: "https://ideogram.ai/pricing/",
    planNames: ["Free","Pay as you go","Plus","Pro","Team","Enterprise"],
    priceSummary: "Review the eligible free allowance, purchased credits and subscription credit allocation.",
    evidence: "The pricing page describes usage-based credits alongside Plus, Pro and Team subscriptions and custom enterprise terms. Eligible sign-ins receive limited free credits.",
    caution: "Free generations may be public; paid access and privacy terms differ. Confirm eligibility, billing cycle and model-specific credit costs before purchasing.",
  },
  {
    slug: "murf-ai",
    checkedOn: "2026-11-30",
    pricingUrl: "https://help.murf.ai/what-is-a-workspace",
    planNames: ["Free Workspace","Creator","Growth","Business","Enterprise"],
    priceSummary: "Confirm Studio workspace allowances and subscription totals at checkout.",
    evidence: "The provider documents a limited free workspace and three paid self-serve workspace tiers plus Enterprise. Free workspace projects cannot be downloaded.",
    caution: "Monthly and annual generation allowances differ. Studio and API billing are separate; verify plan rights and checkout.",
  },
  {
    slug: "speechify-studio",
    checkedOn: "2026-11-30",
    pricingUrl: "https://speechify.com/pricing-studio/",
    planNames: ["Free","Studio Starter","Studio Creator"],
    priceSummary: "Compare the Studio credit allocation and annual subscription total.",
    evidence: "The Studio page lists free access and two paid individual tiers. Free excludes commercial usage; paid plans have larger credit allocations.",
    caution: "Voiceover and dubbing consume credits at different rates. Free MP3 export is restricted; reader and API subscriptions are separate.",
  },
  {
    slug: "suno",
    checkedOn: "2026-11-30",
    pricingUrl: "https://suno.com/pricing",
    planNames: ["Free","Pro","Premier","Platinum"],
    priceSummary: "Check song generation credits, separate download quotas and rights on the current plan page.",
    evidence: "The current plan table lists four tiers with distinct generation and download allowances. Commercial use is a paid-plan benefit subject to terms.",
    caution: "Free does not include recurring downloads or commercial rights; limited trial downloads may be available. Check current terms, older song eligibility and promotions.",
  },
  {
    slug: "udio",
    checkedOn: "2026-11-30",
    pricingUrl: "https://help.udio.com/en/articles/12683565-changes-associated-with-the-universal-music-group-umg-partnership",
    planNames: ["Free tier","Standard","Pro"],
    priceSummary: "Verify current subscription charges and credit limits at the provider's checkout.",
    evidence: "Official help documents Standard and Pro subscription tiers and reports disabled downloads. Separate credit documentation describes limited free-tier access.",
    caution: "Provider credit articles disagree on numerical quotas, so no exact quota is asserted. Verify current terms and export restrictions before paying.",
  },
  {
    slug: "microsoft-copilot",
    checkedOn: "2026-11-30",
    pricingUrl: "https://www.microsoft.com/en-in/copilot/pricing/individuals",
    planNames: ["Copilot Free","Microsoft 365 Personal","Microsoft 365 Family","Microsoft 365 Premium"],
    priceSummary: "Check local Microsoft 365 subscription prices and Copilot feature allowances.",
    evidence: "Free Copilot offers limited consumer access; eligible Microsoft 365 plans provide additional AI features and app integrations.",
    caution: "These are Microsoft 365 bundles, not equivalent standalone Copilot subscriptions. Shared plan members may have different AI entitlements; regional prices vary.",
  },
  {
    slug: "grok",
    checkedOn: "2026-11-30",
    pricingUrl: "https://x.ai/pricing",
    planNames: ["Free","Plus","Premium","Super","Ultra"],
    priceSummary: "Check the X Subscription bundle, usage pool and actual checkout.",
    evidence: "Current individual X Subscription tiers combine Grok, Cursor and X with progressively larger usage allowances.",
    caution: "Existing SuperGrok and X Premium subscribers can retain legacy plans. Third-party Cursor models can incur separate charges; API billing is distinct.",
  },
  {
    slug: "deepseek",
    checkedOn: "2026-11-30",
    pricingUrl: "https://www.deepseek.com/en/download/",
    planNames: ["Free consumer assistant"],
    priceSummary: "The official consumer assistant is advertised as free; verify current access.",
    evidence: "DeepSeek advertises free consumer chat through its official app. This entry does not describe the separate metered developer API or Harness.",
    caution: "Free access is not a guarantee of unlimited capacity or availability. Check current regional access and privacy terms.",
  },
  {
    slug: "mistral-vibe",
    checkedOn: "2026-11-30",
    pricingUrl: "https://mistral.ai/pricing/",
    planNames: ["Free","Pro","Team","Enterprise"],
    priceSummary: "Check Vibe subscription allowances, student eligibility and usage charges.",
    evidence: "Mistral lists limited Free access, paid Pro, Team and enterprise arrangements for Vibe.",
    caution: "Student discounts require eligibility; API usage and enterprise arrangements are separate. Verify taxes, limits and training settings.",
  },
  {
    slug: "meta-ai",
    checkedOn: "2026-11-30",
    pricingUrl: "https://www.meta.com/meta-one-plans/",
    planNames: ["Free","Meta One Core","Meta One Premium"],
    priceSummary: "Check local Meta One bundle prices and available AI features.",
    evidence: "Everyday Meta AI remains free. Core and Premium bundles expand selected media generation and other Meta app benefits.",
    caution: "Meta One includes more than AI. Rollout, features, eligibility and charges vary by account, app and region; business plans are separate.",
  },
  {
    slug: "openai-codex",
    checkedOn: "2026-12-05",
    pricingUrl: "https://chatgpt.com/pricing/",
    planNames: ["ChatGPT Free","ChatGPT Go","ChatGPT Plus","ChatGPT Pro","ChatGPT Business","ChatGPT Enterprise","ChatGPT Edu"],
    priceSummary: "Check included Codex usage in the ChatGPT subscription and any additional credits.",
    evidence: "Codex is included across ChatGPT plans, including Free and Go, with varying usage limits.",
    caution: "These are shared ChatGPT subscriptions, not separate Codex subscriptions. Eligible features may share allowances and extra credits; API billing is distinct.",
  },
  {
    slug: "claude-code",
    checkedOn: "2026-12-05",
    pricingUrl: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan",
    planNames: ["Claude Pro","Claude Max","Claude Ultra","Team","Enterprise","Console API usage"],
    priceSummary: "Compare included subscription usage and optional separately metered API access.",
    evidence: "Individual Pro, Max and Ultra subscribers can use Claude Code with their existing subscription. Team and Enterprise access have separate terms.",
    caution: "Claude and Claude Code share usage limits. An API key may override subscription authentication and incur API charges.",
  },
  {
    slug: "devin-desktop",
    checkedOn: "2026-12-05",
    pricingUrl: "https://devin.ai/desktop",
    planNames: ["Free","Pro","Max","Teams","Enterprise"],
    priceSummary: "Review Desktop-specific plan limits and current checkout.",
    evidence: "The Desktop page lists Free, Pro, Max, Teams and Enterprise. Existing Windsurf plans and prices carry over.",
    caution: "Legacy agreements and agent usage can differ from the current desktop offers; do not confuse Devin cloud pricing with Desktop plans.",
  },
  {
    slug: "v0",
    checkedOn: "2026-12-05",
    pricingUrl: "https://v0.app/pricing",
    planNames: ["Free","Plus","Business","Enterprise"],
    priceSummary: "Check message limits, model credit rates, additional credits and hosting costs.",
    evidence: "The current pricing page lists a limited Free plan, paid Plus and Business seats, and custom Enterprise terms.",
    caution: "Promotional subscription prices can change. Model usage and Vercel infrastructure costs are not interchangeable; verify taxes and checkout.",
  },
  {
    slug: "kiro",
    checkedOn: "2026-12-05",
    pricingUrl: "https://kiro.dev/pricing/",
    planNames: ["Free","Pro","Pro+","Pro Max","Power","Team credit pooling"],
    priceSummary: "Compare included credits and optional additional credit charges.",
    evidence: "Kiro offers a limited Free tier and four individual paid tiers; teams can use a pooled credit arrangement.",
    caution: "Credits consumed per prompt vary with complexity and model. Included credits expire according to plan; GovCloud and taxes can change prices.",
  },
];

export const AI_TOOL_PRICING_MAP = Object.fromEntries(
  AI_TOOL_PRICING.map((item) => [item.slug, item])
) as Partial<Record<string, AiToolPricingRecord>>;

export function getAiToolPricing(slug: string) {
  return AI_TOOL_PRICING_MAP[slug];
}
