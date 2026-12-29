// Explicit editorial approval list: Phase 3B pilot plus Phase 4A reviewed cohort.
// Adding a catalog record or decision guide does not itself authorize indexing.
export const APPROVED_AI_PROFILE_SLUGS = [
  "chatgpt",
  "claude",
  "gemini",
  "perplexity",
  "notebooklm",
  "github-copilot",
  "canva",
  "adobe-firefly",
  "elevenlabs",
  "midjourney",
  // Phase 4A — source-reviewed, reader-run decision guides with distinct search copy.
  "deepl",
  "notion-ai",
  "elicit",
  "consensus",
  "gamma",
  "descript",
  "languagetool",
  "adobe-podcast",
  "clipchamp",
  "n8n"
] as const;

export function isApprovedAiProfile(slug: string): boolean {
  return APPROVED_AI_PROFILE_SLUGS.some(approved => approved === slug);
}

/** Scoped editorial search copy and a plan-selection check for Phase 4A. No hands-on or live-price claims. */
export const AI_PROFILE_SEARCH_REVIEWS = [
  {
    "slug": "deepl",
    "title": "DeepL Translation: Documents, Glossaries & Plan Limits",
    "description": "See how to evaluate DeepL for translated documents, recurring terminology and preserved exceptions. Compare plan limits and privacy before uploading text.",
    "planCheck": "If your recurring workload includes files, count those files separately from characters and identify whether a maintained glossary is necessary. Confirm that the intended account permits the type of text you plan to submit."
  },
  {
    "slug": "notion-ai",
    "title": "Notion AI: Workspace Search, Decision Notes & Credits",
    "description": "Evaluate Notion AI for finding decisions across workspace notes, checking sources, trial access and credit limits before upgrading.",
    "planCheck": "Separate basic workspace access from AI trial responses and ongoing agent usage. Decide which connected sources you actually need; confirm their permissions and the applicable credit pool before inviting a team."
  },
  {
    "slug": "elicit",
    "title": "Elicit: Research Papers, Data Extraction & Review Workflows",
    "description": "Use a structured reading exercise to assess Elicit for paper discovery and evidence extraction. Compare research workflows and usage before choosing a plan.",
    "planCheck": "If you only need a reading list, compare basic search with the intended research workflow. For a review requiring screening or extraction, verify the feature's tier, export needs and complexity-based usage before paying."
  },
  {
    "slug": "consensus",
    "title": "Consensus: Research Search, Citations & Evidence Checks",
    "description": "Evaluate Consensus for scientific questions using a citation-checking exercise. Understand the differences between research search and separate API or MCP limits.",
    "planCheck": "Choose the research task first: reading cited papers, structured extraction, or automated access. Check limits for that specific surface; a monthly API request allowance is not the same thing as in-app research use."
  },
  {
    "slug": "gamma",
    "title": "Gamma: AI Presentations, Export Formats & Credit Limits",
    "description": "Evaluate Gamma for a short data-backed presentation. Check chart accuracy, editable delivery formats, branding and initial or recurring credit allowances.",
    "planCheck": "Confirm whether the finished presentation must be editable in another application or may be delivered by link. Separate ordinary exports and revisions from generated changes; check which ones consume credits on your selected tier."
  },
  {
    "slug": "descript",
    "title": "Descript: Transcript Editing, Captions & Media Allowances",
    "description": "Evaluate Descript's transcript-based editing with a spoken-word practice task. Check caption timing, audio continuity and separate media and AI allowances.",
    "planCheck": "Estimate source recording duration and the number of AI-assisted edits separately. Before transferring real recordings, confirm export requirements, contributor permission and the plan's media-processing and AI-credit limits."
  },
  {
    "slug": "languagetool",
    "title": "LanguageTool: Grammar, Language Settings & Premium Access",
    "description": "Compare LanguageTool for regional spelling and grammar checks using a short practice document. Check editor, extension and team access before subscribing.",
    "planCheck": "Pick the surface you will really use: web editor, browser extension or team integration. Check whether it is included in your account and whether its text-length and locale support match the documents you edit."
  },
  {
    "slug": "adobe-podcast",
    "title": "Adobe Podcast: Enhance Speech, Studio & Free Plan Limits",
    "description": "Evaluate Adobe Podcast on your own spoken-word audio. Compare speech clarity, file limits, enhancement controls and plan-specific downloads.",
    "planCheck": "Decide whether you need audio enhancement only, video support, adjustable strength or Studio project exports. Check file and daily time allowances separately from the intended number of project downloads."
  },
  {
    "slug": "clipchamp",
    "title": "Microsoft Clipchamp: Video Editing, Captions & Export Resolution",
    "description": "Evaluate Clipchamp with original clips and captions. Check the exported resolution, watermark, asset rights and personal or organizational plan access.",
    "planCheck": "List the required export resolution and permitted stock assets before editing. Verify whether personal editing, a qualifying Microsoft 365 subscription or a workplace entitlement covers the finished project; do not assume they are interchangeable."
  },
  {
    "slug": "n8n",
    "title": "n8n: Workflow Automation, Error Handling & Hosting Plans",
    "description": "Evaluate n8n using a small automation with malformed records and retries. Compare cloud execution allowances, self-hosted costs and licensing boundaries.",
    "planCheck": "Estimate executions, model calls and hosting resources separately. If another organization or external user needs to configure workflows, check the applicable license before building a hosted product; do not equate self-hosted availability with unrestricted commercial hosting."
  }
] as const;

export function getAiProfileSearchReview(slug: string) {
  return AI_PROFILE_SEARCH_REVIEWS.find(review => review.slug === slug);
}
