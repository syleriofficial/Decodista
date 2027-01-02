/**
 * Targeted provider-document review, not hands-on tests or a full legal/privacy audit.
 * One independent record per tool and dimension; missing evidence is unknown.
 * Do not infer permissions, export support or data protections from missing records.
 */
export const AI_DECISION_DIMENSIONS = [
  { id: "limits", label: "Usage limits and allowances" },
  { id: "rights", label: "Commercial use and licensing" },
  { id: "export", label: "Export and portability" },
  { id: "privacy", label: "Privacy and data controls" },
] as const;

export type AiDecisionDimension = (typeof AI_DECISION_DIMENSIONS)[number]["id"];
export type AiDecisionEvidence = {
  slug: string;
  dimension: AiDecisionDimension;
  summary: string;
  sourceUrl: string;
  checkedOn: string;
};

export const AI_DECISION_EVIDENCE: readonly AiDecisionEvidence[] = [
  {
    "slug": "chatgpt",
    "dimension": "privacy",
    "summary": "Personal-account model improvement can be switched off in Data controls. Feedback may still be used; training controls are not deletion controls.",
    "sourceUrl": "https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "chatgpt",
    "dimension": "export",
    "summary": "Signed-in Free, Go, Plus and Pro users can request account data. Managed workspace exports depend on workspace rules; this is not a per-answer file-format guarantee.",
    "sourceUrl": "https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "claude",
    "dimension": "privacy",
    "summary": "Consumer users can change their model-improvement preference in Privacy Settings; switching it off applies to new chats and coding sessions.",
    "sourceUrl": "https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "claude",
    "dimension": "export",
    "summary": "Individual users can export account information and chat history on web or Desktop. Team and Enterprise self-export depends on an owner enabling it.",
    "sourceUrl": "https://privacy.claude.com/en/articles/9450526-export-your-claude-data",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "gemini",
    "dimension": "privacy",
    "summary": "Gemini Apps activity settings affect activity storage and model improvement. Turning off Keep Activity does not delete data held by other Google services.",
    "sourceUrl": "https://support.google.com/gemini/answer/13594961?hl=en",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "notebooklm",
    "dimension": "privacy",
    "summary": "Notebook content is not used directly to train foundational models unless feedback is provided. Data passed to other Google services follows those services’ policies.",
    "sourceUrl": "https://support.google.com/gemininotebook/answer/17004255?hl=en",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "adobe-firefly",
    "dimension": "rights",
    "summary": "Adobe permits commercial use of Firefly outputs from non-beta features and beta features unless the product explicitly says otherwise. This is not a copyright guarantee or a blanket license for third-party assets.",
    "sourceUrl": "https://helpx.adobe.com/firefly/web/get-started/learn-the-basics/adobe-firefly-faq.html",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "suno",
    "dimension": "rights",
    "summary": "Songs made on the free plan are for personal, non-commercial projects. Do not assume upgrading later automatically licenses earlier tracks.",
    "sourceUrl": "https://help.suno.com/en/articles/9601601",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "suno",
    "dimension": "export",
    "summary": "Free users have no recurring download-credit allowance; trial-download eligibility depends on when they joined. Additional purchases may be available. Trial downloads do not carry commercial rights.",
    "sourceUrl": "https://help.suno.com/en/articles/13876865",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "udio",
    "dimension": "export",
    "summary": "The provider’s partnership update states that audio, video and stem downloads have been disabled. Confirm any subsequent changes before paying for an export-dependent workflow.",
    "sourceUrl": "https://help.udio.com/en/articles/12683565-changes-associated-with-the-universal-music-group-umg-partnership",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "midjourney",
    "dimension": "privacy",
    "summary": "Stealth Mode is available on Pro and Mega plans. Website visibility must be changed manually for older public work. Shared Discord channels remain visible to participants. Stealth does not promise exclusion from training.",
    "sourceUrl": "https://docs.midjourney.com/hc/en-us/articles/32019750070669-Stealth-Mode",
    "checkedOn": "2027-01-02"
  },
  {
    "slug": "midjourney",
    "dimension": "rights",
    "summary": "The terms require Pro or Mega for asset ownership if a company has annual revenue above US$1 million or the creator works for one. Local law and third-party rights still apply.",
    "sourceUrl": "https://docs.midjourney.com/hc/en-us/articles/32083055291277-Terms-of-Service",
    "checkedOn": "2027-01-02"
  },
  {
    "slug": "midjourney",
    "dimension": "limits",
    "summary": "Fast GPU time varies by tier. Relax Mode includes image generation on Standard and above; video Relax allowances apply on Pro and Mega, subject to resolution and plan rules.",
    "sourceUrl": "https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "photoroom",
    "dimension": "rights",
    "summary": "Free is for non-commercial use. Check paid-plan terms and rights to any third-party assets before using outputs in a business.",
    "sourceUrl": "https://help.photoroom.com/en/articles/6976012-what-are-photoroom-s-plans",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "photoroom",
    "dimension": "export",
    "summary": "Pro includes batch and high-resolution export features; maximum export and AI allowances depend on the subscribed plan.",
    "sourceUrl": "https://help.photoroom.com/en/articles/6976012-what-are-photoroom-s-plans",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "elevenlabs",
    "dimension": "rights",
    "summary": "For speech, check the plan when each take was generated. Upgrading leaves old free takes noncommercial. Eligible paid takes can remain usable after cancellation. Voice permissions still apply.",
    "sourceUrl": "https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform",
    "checkedOn": "2027-01-01"
  },
  {
    "slug": "otter-ai",
    "dimension": "export",
    "summary": "Basic transcript exports are TXT only. Paid tiers offer additional formats and settings; shared conversations require export permission.",
    "sourceUrl": "https://help.otter.ai/hc/en-us/articles/360047733634-Export-conversations",
    "checkedOn": "2026-12-05"
  },
  {
    "slug": "openai-codex",
    "dimension": "privacy",
    "summary": "Personal ChatGPT account model-training preferences also cover Codex conversations. Business, Enterprise and Edu workspace content is not used to train models by default; workspace controls differ.",
    "sourceUrl": "https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt",
    "checkedOn": "2026-12-05"
  }
];

export function getAiDecisionEvidence(slug: string, dimension: AiDecisionDimension): AiDecisionEvidence | undefined {
  return AI_DECISION_EVIDENCE.find((item) => item.slug === slug && item.dimension === dimension);
}

export function compareAiDecisionEvidence(first: string, second: string) {
  return AI_DECISION_DIMENSIONS.map((dimension) => ({
    ...dimension,
    first: getAiDecisionEvidence(first, dimension.id),
    second: getAiDecisionEvidence(second, dimension.id),
  }));
}
