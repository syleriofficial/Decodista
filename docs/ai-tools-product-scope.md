# Decodista AI Tools — Product-only scope

## Product definition
AI Tools is a **global English-first discovery and comparison application**, not a blog or editorial article category.

### Product routes allowed
- `/ai-tools` — searchable Tools directory, category filters and Smart Finder 3.0: on-device English-language task interpretation with curated, source-linked results, explicit ambiguities and no stale suggestions for unsupported requests; no external AI API.
- `/ai-tools/[slug]` — structured tool profiles with provider and evidence links.
- `/ai-tools/compare?first=...&second=...` — side-by-side, factually sourced comparison with a task-overlap matrix. “Not listed” explicitly means unknown in the current directory, not unavailable. For pairs of app builders, compare official billing meters and overage risks without inventing comparable credit-to-token exchange rates.
- `/ai-tools/pricing` — sourced and dated pricing records; never invent regional costs.
- `/ai-tools/alternatives?tool=...&job=...` — conservative matching by shared listed workflows, plus clearly labeled same-category options without direct overlap; no unsupported rankings.

### Excluded from this product
- **No editorial guides, tutorial articles, How-To blog posts, PDF walkthroughs or blog archives under `/ai-tools`.**
- No fake testimonials, invented test scores, winner badges, real-time price claims or sponsored placements presented as organic rankings.
- Do not promote AI Tools blog content on the Decodista editorial homepage or news-category pages.
- Existing news and How-To sections outside `/ai-tools` are separate and are not changed by this rule.

### Evidence and SEO
- Display each tool's official source, evidence date and limitations.
- Keep introductory/thin URLs `noindex` until they offer independently reviewable substantive product value; never claim indexing from successful CI alone.
- Removed editorial pages must not appear in navigation or the XML sitemap.
- Privacy-first analytics: consent-gated, no personal queries in events.

### Controlled SEO release gate

- Current approved indexable AI Tools URLs: **none**. All 100 introductory profiles and four product pages remain noindex and outside the sitemap; crawlers can fetch their noindex directives.
- Release and browser tests derive the URL inventory from the catalog, validate evidence and pricing coverage, and inspect rendered title, description, canonical URL, noindex and breadcrumb markup. Production checks repeat these metadata assertions.
- Comparison and alternatives query variants canonicalize to their respective product routes and remain noindex. Do not create indexable URLs for all possible pairs or parameter combinations.
- Before an individual URL can be approved for indexing, record its actual original user-focused contribution, current official sources, limitations and editorial review; verify its canonical, crawlability, rendered content and internal links. Provider descriptions alone are insufficient. The directory landing page needs a separate substantive utility review.
- Only after explicit editorial approval may a change enable indexing and add the approved canonical URLs to sitemap, with honest modification dates. Validate rendered metadata, production HTTP responses and Google Search Console separately; sitemap submission never guarantees indexing.
- No invented ratings, reviews, offers, test results or software-rich-result eligibility. Breadcrumbs describe the actual navigation hierarchy.

Reference guidance (Google Search Central):
- https://developers.google.com/search/docs/crawling-indexing/block-indexing
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/essentials/spam-policies
- https://developers.google.com/search/docs/appearance/structured-data/sd-policies

### Product work roadmap
1. Clean editorial-only code and tests while preserving actual tools, comparisons and search.
2. Improve on-page search, sorting and use-case-based decision support.
3. Build structured feature and plan comparisons, then expand the catalog with source verification. Maintain complete and consistent source, pricing, task and profile records whenever a tool is added.
4. Add privacy-conscious Saved Tools and meaningful user utilities, not content farms.
5. Measure product-only traffic and task completion; ten million monthly pageviews is a long-term goal, not a promise.

Do not change site navigation, unrelated news posts or production analytics merely to meet these product goals.
