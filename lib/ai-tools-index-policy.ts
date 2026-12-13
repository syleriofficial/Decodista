// Explicit editorial approval list for the Phase 3B indexing pilot.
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
  "midjourney"
] as const;

export function isApprovedAiProfile(slug: string): boolean {
  return APPROVED_AI_PROFILE_SLUGS.some(approved => approved === slug);
}
