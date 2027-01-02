"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "@/components/app-link";
import { ArrowRight, ArrowUpRight, BookOpen, Bookmark, BookmarkCheck, Check, GitCompareArrows, Info, Search, X } from "lucide-react";
import { AI_TOOL_CATEGORIES, AI_TOOLS, getCategoryLabel, type AiToolCategory } from "@/lib/ai-tools";
import { getAiToolsResultBucket, trackAiToolsInteraction } from "@/lib/ai-tools-interactions";
import { AI_TOOL_EVIDENCE, getAiToolEvidence } from "@/lib/ai-tools-evidence";
import { getAiToolPricing, matchesAiPricingFilter, describeAiPricingAccess, type AiPricingFilter } from "@/lib/ai-tools-pricing";

import { createDirectoryIndex, searchDirectory, paginateDirectory, type DirectorySort } from "@/lib/ai-tools-directory-search";

type CategoryFilter = (typeof AI_TOOL_CATEGORIES)[number]["slug"];

type SortOrder = DirectorySort;
type PlanFilter = AiPricingFilter;
const DIRECTORY_INDEX = createDirectoryIndex(AI_TOOLS, getCategoryLabel);
const CATEGORY_COUNTS = Object.fromEntries(AI_TOOL_CATEGORIES.map(({slug}) => [slug, slug === "all" ? AI_TOOLS.length : AI_TOOLS.filter((tool) => tool.category === slug).length]));

const SOURCE_DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

const SAVED_STORAGE_KEY = "decodista-ai-tools-saved-v1";
const SAVED_UPDATED_EVENT = "decodista-ai-tools-saved-updated";
const EMPTY_SAVED = "[]";

// Stable server snapshot avoids mismatched server/client markup.
function getServerSavedSnapshot(): string { return EMPTY_SAVED; }
function getSavedSnapshot(): string {
  if (typeof window === "undefined") return EMPTY_SAVED;
  try { return window.localStorage.getItem(SAVED_STORAGE_KEY) ?? EMPTY_SAVED; }
  catch { return EMPTY_SAVED; }
}
function subscribeSaved(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(SAVED_UPDATED_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(SAVED_UPDATED_EVENT, onChange);
  };
}
function parseSaved(raw: string): string[] {
  try {
    const values: unknown = JSON.parse(raw);
    if (!Array.isArray(values)) return [];
    const slugs = new Set(AI_TOOLS.map((tool) => tool.slug));
    return [...new Set(values.filter((value): value is string =>
      typeof value === "string" && slugs.has(value)))].slice(0, AI_TOOLS.length);
  } catch { return []; }
}

export function AiToolsExplorer() {
  const [search, setSearch] = useState("");
  const lastRecordedSearchRef = useRef("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [selected, setSelected] = useState<string[]>([]);
  const [sourceCheckedOnly, setSourceCheckedOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<SortOrder>("relevance");
  const [planFilter, setPlanFilter] = useState<PlanFilter>("all");
  const [billingFilter, setBillingFilter] = useState<PlanFilter>("all");
  const [requestedPage, setRequestedPage] = useState(1);
  const resultsRef = useRef<HTMLHeadingElement>(null);
  const [saveUnavailable, setSaveUnavailable] = useState(false);
  const savedSnapshot = useSyncExternalStore(subscribeSaved, getSavedSnapshot, getServerSavedSnapshot);
  const saved = useMemo(() => parseSaved(savedSnapshot), [savedSnapshot]);

  const filtered = useMemo(() => searchDirectory(DIRECTORY_INDEX, search, sortOrder, (tool) => {
    if (savedOnly && !saved.includes(tool.slug)) return false;
    if (category !== "all" && tool.category !== category) return false;
    if (sourceCheckedOnly && !getAiToolEvidence(tool.slug)) return false;
    if (!matchesAiPricingFilter(getAiToolPricing(tool.slug), planFilter)) return false;
    return matchesAiPricingFilter(getAiToolPricing(tool.slug), billingFilter);
  }), [category, search, sourceCheckedOnly, savedOnly, saved, sortOrder, planFilter, billingFilter]);
  const pagination = paginateDirectory(filtered, requestedPage);
  function changePage(page: number) {
    setRequestedPage(page);
    resultsRef.current?.focus();
    resultsRef.current?.scrollIntoView({ block: "start" });
  }
  function resetFilters() {
    lastRecordedSearchRef.current = "";
    setSearch(""); setCategory("all"); setSourceCheckedOnly(false); setSavedOnly(false);
    setSortOrder("relevance"); setPlanFilter("all"); setBillingFilter("all"); setRequestedPage(1);
  }

  const recordCompletedSearch = () => {
    // The typed phrase is NEVER sent; this ref only suppresses duplicate blur/Enter events.
    const query = search.trim();
    if (query.length < 2 || query === lastRecordedSearchRef.current) return;
    lastRecordedSearchRef.current = query;
    trackAiToolsInteraction({
      name: "ai_tools_search_complete",
      result_bucket: getAiToolsResultBucket(filtered.length),
    });
  };

  const toggleSave = (slug: string) => {
    const next = saved.includes(slug) ? saved.filter((item) => item !== slug) : [...saved, slug];
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(SAVED_UPDATED_EVENT));
      setSaveUnavailable(false);
      trackAiToolsInteraction({
        name: "ai_tools_save_toggle",
        tool_slug: slug,
        selection: saved.includes(slug) ? "remove" : "add",
      });
    } catch {
      setSaveUnavailable(true);
    }
  };

  const toggleCompare = (slug: string) => {
    const wasSelected = selected.includes(slug);
    if (!wasSelected && selected.length >= 2) return;
    setSelected(wasSelected ? selected.filter((item) => item !== slug) : [...selected, slug]);
    trackAiToolsInteraction({
      name: "ai_tools_compare_select",
      tool_slug: slug,
      selection: wasSelected ? "remove" : "add",
    });
  };

  const selectedNames = selected.map((slug) => AI_TOOLS.find((tool) => tool.slug === slug)?.name ?? slug);
  const compareHref = selected.length === 2
    ? `/ai-tools/compare?first=${encodeURIComponent(selected[0])}&second=${encodeURIComponent(selected[1])}`
    : "/ai-tools/compare";

  return (
    <section className="ai-tools-directory wrap" id="ai-tools-directory" aria-labelledby="ai-tools-directory-heading">
      <div className="ai-tools-section-heading">
        <div>
          <span className="ai-tools-eyebrow">The directory</span>
          <h2 id="ai-tools-directory-heading">Explore by what you want to do</h2>
          <p>Search by tool name, provider or task. Filter the directory, save a shortlist and compare tools using documented information.</p>
          <p>Source dates show when official documentation was checked, not live provider data. Recheck with the provider for current details.</p>
        </div>
        <span className="ai-tools-count-label">{AI_TOOLS.length} tools · {AI_TOOL_CATEGORIES.length - 1} categories</span>
      </div>

      <div className="ai-tools-workbench">
        <div className="ai-tools-filters">
          <label htmlFor="ai-tool-query" className="ai-tools-search-label">Search tools and use cases</label>
          <div className="ai-tools-search-field">
            <Search aria-hidden="true" size={19} />
            <input
              id="ai-tool-query"
              type="search"
              placeholder="Try voice dubbing, web apps, GitHub Copilot…"
              value={search}
              maxLength={120}
              onChange={(event) => {
                if (!event.target.value.trim()) lastRecordedSearchRef.current = "";
                setSearch(event.target.value); setRequestedPage(1);
              }}
              onBlur={recordCompletedSearch}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  recordCompletedSearch();
                }
              }}
              autoComplete="off"
            />
            {search && <button className="ai-tools-clear" type="button" aria-label="Clear tool search" onClick={() => { lastRecordedSearchRef.current = ""; setSearch(""); setRequestedPage(1); }}><X size={17} aria-hidden="true" /></button>}
          </div>
          <div className="ai-tools-filter-row" role="group" aria-label="Filter by category">
            {AI_TOOL_CATEGORIES.map((item) => (
              <button
                key={item.slug}
                type="button"
                className={category === item.slug ? "ai-tools-chip is-selected" : "ai-tools-chip"}
                aria-pressed={category === item.slug}
                aria-label={item.label}
                onClick={() => {
                  if (category === item.slug) return;
                  setCategory(item.slug); setRequestedPage(1);
                  trackAiToolsInteraction({ name: "ai_tools_category_select", category_id: item.slug });
                }}
              >
                {item.label} <span aria-hidden="true" className="ai-tools-chip-count">{CATEGORY_COUNTS[item.slug]}</span>
              </button>
            ))}
          </div>
          <label className="ai-tools-source-toggle" htmlFor="ai-tools-source-only">
            <input
              id="ai-tools-source-only"
              type="checkbox"
              checked={sourceCheckedOnly}
              onChange={(event) => { setSourceCheckedOnly(event.target.checked); setRequestedPage(1); }}
            />
            <span>
              <strong>Show source-checked listings only</strong>
              <small>{AI_TOOL_EVIDENCE.length} of {AI_TOOLS.length} listings have a dated review of official documentation. This is not a hands-on test.</small>
            </span>
          </label>
          <div className="ai-tools-product-controls">
            <label className="ai-tools-sort-control" htmlFor="ai-tools-plan-filter">
              <span>Documented plans</span>
              <select id="ai-tools-plan-filter" value={planFilter}
                onChange={(event) => { setPlanFilter(event.target.value as PlanFilter); setRequestedPage(1); }}>
                <option value="all">All plan records</option>
                <optgroup label="Access">
                  <option value="named-free">Documented free access</option>
                  <option value="trial">AI trial</option>
                  <option value="platform-restricted">Free platform, AI restricted</option>
                  <option value="paid-listed">Paid access listed</option>
                  <option value="unknown">Free access not confirmed</option>
                </optgroup>
              </select>
            </label>
            <label className="ai-tools-sort-control" htmlFor="ai-tools-billing-filter">
              <span>Billing &amp; restrictions</span>
              <select id="ai-tools-billing-filter" value={billingFilter} onChange={(event) => { setBillingFilter(event.target.value as PlanFilter); setRequestedPage(1); }}>
                <option value="all">All billing models</option>
                <optgroup label="Billing and limitations">
                  <option value="subscription">Subscription</option>
                  <option value="bundle">Bundled access</option>
                  <option value="allowance">Credits or task allowances</option>
                  <option value="usage">Possible extra usage charges</option>
                  <option value="restrictions">Documented output restrictions</option>
                </optgroup>
              </select>
            </label>
            <button type="button" className={savedOnly ? "ai-tools-saved-filter is-selected" : "ai-tools-saved-filter"}
              aria-pressed={savedOnly} onClick={() => { setSavedOnly(!savedOnly); setRequestedPage(1); }}>
              <Bookmark size={16} aria-hidden="true" /> Saved tools ({saved.length})
            </button>
            <label className="ai-tools-sort-control" htmlFor="ai-tools-sort">
              <span>Sort by</span>
              <select id="ai-tools-sort" value={sortOrder}
                onChange={(event) => { setSortOrder(event.target.value as SortOrder); setRequestedPage(1); }}>
                <option value="relevance">Search relevance</option>
                <option value="name">Name A–Z</option>
                <option value="category">Category</option>
                <option value="name-desc">Name Z–A</option>
              </select>
            </label>
          </div>
          {(planFilter !== "all" || billingFilter !== "all") && <p className="ai-tools-saved-note">Based on dated plan records, not live entitlements. Free access can have quotas and output restrictions; trials and restricted platform plans are separate. Verify current terms with providers.</p>}
          <p className="ai-tools-saved-note">Bookmarks stay in this browser only; no account or sync.</p>
          {saveUnavailable && <p className="ai-tools-saved-warning" role="status">Browser storage is unavailable. The tool was not saved.</p>}
          <div className="ai-tools-filter-foot">
            <p aria-live="polite" aria-atomic="true">{filtered.length} {filtered.length === 1 ? "tool" : "tools"} found</p>
            {(category !== "all" || search || sourceCheckedOnly || savedOnly || sortOrder !== "relevance" || planFilter !== "all" || billingFilter !== "all") && (
              <button type="button" className="ai-tools-reset" onClick={resetFilters}>
                Clear filters
              </button>
            )}
          </div>
        </div>

        <aside className="ai-tools-compare-dock" aria-label="Build a comparison">
          <div className="ai-tools-compare-dock-heading">
            <GitCompareArrows size={20} aria-hidden="true" />
            <div><strong>Compare two tools</strong><small>Choose up to two cards below</small></div>
          </div>
          <div className="ai-tools-comparison-slots">
            {[0, 1].map((index) => (
              <div className="ai-tools-slot" key={index}>
                <span>{selectedNames[index] ?? `Tool ${index + 1}`}</span>
                {selected[index] && <button type="button" aria-label={`Remove ${selectedNames[index]} from comparison`} onClick={() => toggleCompare(selected[index])}><X size={15} aria-hidden="true" /></button>}
              </div>
            ))}
          </div>
          <a
            className={selected.length === 2 ? "ai-tools-compare-link" : "ai-tools-compare-link is-idle"}
            href={compareHref}
            onClick={() => {
              if (selected.length !== 2) return;
              trackAiToolsInteraction({
                name: "ai_tools_compare_open",
                first_tool: selected[0],
                second_tool: selected[1],
              });
            }}
          >
            {selected.length === 2 ? "Compare selected tools" : "Open comparison"}
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </aside>
      </div>

      <h3 className="ai-tools-results-heading" tabIndex={-1} ref={resultsRef} id="ai-tools-results" aria-live="polite">{filtered.length ? `Showing ${pagination.start}–${pagination.end} of ${filtered.length} tools` : "No matching tools"}</h3>
      {filtered.length > 0 ? (
        <>
        <div className="ai-tools-grid">
          {pagination.items.map((tool) => {
            const evidence = getAiToolEvidence(tool.slug);
            const pricing = getAiToolPricing(tool.slug);
            const accessLabel = describeAiPricingAccess(pricing);
            const isSelected = selected.includes(tool.slug);
            const isSaved = saved.includes(tool.slug);
            const isDisabled = !isSelected && selected.length >= 2;
            return (
              <article className={isSelected ? "ai-tools-card is-selected" : "ai-tools-card"} key={tool.slug}>
                <div className="ai-tools-card-top">
                  <span className={`ai-tools-monogram ai-tools-monogram--${tool.category}`} aria-hidden="true">{tool.name.slice(0, 2).toUpperCase()}</span>
                  <div className="ai-tools-card-identity">
                    <h3><Link href={`/ai-tools/${tool.slug}`}>{tool.name}</Link></h3>
                    <p className="ai-tools-provider">By {tool.provider}</p>
                  </div>
                  <button type="button"
                    className={isSaved ? "ai-tools-save-button is-saved" : "ai-tools-save-button"}
                    aria-label={isSaved ? "Remove " + tool.name + " from saved tools" : "Save " + tool.name + " to this browser"}
                    aria-pressed={isSaved}
                    title={isSaved ? "Remove from saved" : "Save on this browser"}
                    onClick={() => toggleSave(tool.slug)}>
                    {isSaved ? <BookmarkCheck size={19} aria-hidden="true" /> : <Bookmark size={19} aria-hidden="true" />}
                  </button>
                </div>
                <div className="ai-tools-card-copy">
                  <div className="ai-tools-card-labels">
                    <span className="ai-tools-card-category">{getCategoryLabel(tool.category as AiToolCategory)}</span>
                    {pricing?.access === "free" && <span className="ai-tools-card-free" title={accessLabel}>Free access documented</span>}
                    {pricing && pricing.access !== "free" && <span className="ai-tools-card-access">{accessLabel}</span>}
                  </div>
                  <p className="ai-tools-summary">{tool.description}</p>
                </div>
                <div className={evidence ? "ai-tools-card-evidence is-reviewed" : "ai-tools-card-evidence is-pending"}>
                  {evidence ? (
                    <>
                      <BookOpen size={15} aria-hidden="true" />
                      <span>Source checked · <time dateTime={evidence.checkedOn}>{SOURCE_DATE_FORMAT.format(new Date(`${evidence.checkedOn}T00:00:00Z`))}</time></span>
                      <a href={evidence.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`Read ${tool.name} documentation source (opens in new tab)`}>
                        Source <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </>
                  ) : (
                    <>
                      <Info size={15} aria-hidden="true" />
                      <span>Detailed source review pending. Introductory listing only.</span>
                    </>
                  )}
                </div>
                {pricing && (
                  <div className="ai-tools-card-plans">
                    <span>{pricing.planNames.length} documented {pricing.planNames.length === 1 ? "plan" : "plans"}</span>
                    <Link href={`/ai-tools/pricing#plan-${tool.slug}`}>Pricing &amp; plans <ArrowRight size={13} aria-hidden="true" /></Link>
                  </div>
                )}
                <ul className="ai-tools-use-tags" aria-label={`${tool.name} common use cases`}>
                  {tool.useCases.map((use) => <li key={use}>{use}</li>)}
                </ul>
                <div className="ai-tools-card-bottom">
                  <button
                    type="button"
                    className={isSelected ? "ai-tools-select is-selected" : "ai-tools-select"}
                    aria-pressed={isSelected}
                    disabled={isDisabled}
                    title={isDisabled ? "Remove one selected tool first" : undefined}
                    onClick={() => toggleCompare(tool.slug)}
                  >
                    {isSelected ? <Check size={16} aria-hidden="true" /> : <GitCompareArrows size={16} aria-hidden="true" />}
                    {isSelected ? "Selected" : "Compare"}
                  </button>
                  <div className="ai-tools-card-links">
                    <Link href={`/ai-tools/${tool.slug}`} className="ai-tools-profile-link">
                      Details <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <a href={tool.officialUrl} target="_blank" rel="noopener noreferrer" className="ai-tools-official" aria-label={`Visit ${tool.name} official website (opens in new tab)`}>
                      Visit site <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {pagination.totalPages > 1 && <nav className="ai-tools-pagination" aria-label="Directory pages">
          <button type="button" disabled={pagination.page === 1} onClick={() => changePage(pagination.page - 1)}>Previous page</button>
          <span aria-live="polite">Page {pagination.page} of {pagination.totalPages}</span>
          <button type="button" disabled={pagination.page === pagination.totalPages} onClick={() => changePage(pagination.page + 1)}>Next page</button>
        </nav>}
        </>
      ) : (
        <div className="ai-tools-empty" role="status">
          <Search size={26} aria-hidden="true" />
          <h3>{savedOnly && saved.length === 0 ? "No saved tools yet" : "No matching tools in this starter directory"}</h3>
          <p>{savedOnly && saved.length === 0 ? "Use the bookmark icon on any tool card to save it in this browser." : "Try fewer keywords or clear filters. We do not list tools we haven&apos;t described yet."}</p>
          <button type="button" onClick={resetFilters}>Show all tools</button>
          <p>Not sure which keywords to use? <a href="#ai-task-finder">Find tools by task</a>.</p>
        </div>
      )}
      <p className="ai-tools-disclosure">
        <strong>Editorial note:</strong> These are descriptive listings, not hands-on reviews, endorsements or ranked recommendations.
        Features, subscription prices, availability and usage rights can change. Confirm them on each provider&apos;s official website.
      </p>
    </section>
  );
}
