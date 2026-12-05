/** Browser-local lexical search: relevance is text matching, never product quality. */
export const DIRECTORY_PAGE_SIZE = 24;
export type DirectorySort = "relevance" | "name" | "category" | "name-desc";
export type DirectoryTool = {
  slug: string; name: string; provider: string; category: string;
  description: string; useCases: readonly string[];
};
export function normalizeDirectoryText(value: string) {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
// Name variants and documented workflow shorthand only, not unverified capabilities.
const aliases: Record<string, readonly string[]> = {
  chatgpt: ["chat gpt"],
  "github-copilot": ["githubcopilot"],
  notebooklm: ["notebook lm", "google notebooklm"],
  "devin-desktop": ["windsurf"],
  "mistral-vibe": ["le chat"],
  elevenlabs: ["eleven labs", "tts"],
  "murf-ai": ["tts"],
  "speechify-studio": ["tts"],
  "adobe-firefly": ["firefly"],
};
export function createDirectoryIndex<T extends DirectoryTool>(tools: readonly T[], categoryLabel: (category: T["category"]) => string) {
  return tools.map((tool) => {
    const names = [tool.name, tool.slug, ...(aliases[tool.slug] ?? [])].map(normalizeDirectoryText);
    const provider = normalizeDirectoryText(tool.provider);
    const category = categoryLabel(tool.category);
    const haystack = normalizeDirectoryText([tool.name, tool.slug, tool.provider, tool.description, ...tool.useCases, category, ...(aliases[tool.slug] ?? [])].join(" "));
    return { tool, names, provider, category, haystack };
  });
}
export function searchDirectory<T extends DirectoryTool>(index: ReturnType<typeof createDirectoryIndex<T>>, query: string, sort: DirectorySort, eligible: (tool: T) => boolean = () => true): T[] {
  const normalized = normalizeDirectoryText(query);
  const terms = normalized.split(" ").filter(Boolean);
  if (query.trim() && !terms.length) return [];
  const ranked = index.filter(({ tool, haystack }) => eligible(tool) && terms.every((term) => haystack.includes(term))).map((entry) => {
    const exact = normalized && entry.names.includes(normalized);
    const nameMatch = terms.length && entry.names.some((name) => terms.every((term) => name.includes(term)));
    const providerMatch = terms.length && terms.every((term) => entry.provider.includes(term));
    const score = exact ? 3 : nameMatch ? 2 : providerMatch ? 1 : 0;
    return { ...entry, score };
  });
  return ranked.sort((a, b) => {
    const name = a.tool.name.localeCompare(b.tool.name, "en") || a.tool.slug.localeCompare(b.tool.slug, "en");
    if (sort === "category") return a.category.localeCompare(b.category, "en") || name;
    if (sort === "name-desc") return -name;
    if (sort === "relevance") return b.score - a.score || name;
    return name;
  }).map(({ tool }) => tool);
}
export function paginateDirectory<T>(items: readonly T[], requestedPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / DIRECTORY_PAGE_SIZE));
  const page = Math.min(totalPages, Math.max(1, Number.isFinite(requestedPage) ? Math.trunc(requestedPage) : 1));
  const offset = (page - 1) * DIRECTORY_PAGE_SIZE;
  return { page, totalPages, start: items.length ? offset + 1 : 0, end: Math.min(offset + DIRECTORY_PAGE_SIZE, items.length), items: items.slice(offset, offset + DIRECTORY_PAGE_SIZE) };
}
