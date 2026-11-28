# DECODISTA Commerce — global-first foundation

## Scope
An internal, independent commerce module; not a public shopping site or an affiliate network.
Worldwide editorial audience, American English. Commercial rollout initially prioritizes US and UK, followed by Canada, Australia and European markets, with Japan and India among additional markets. Market order is a business hypothesis, not measured traffic or eligibility. No India-first default.

## Phase 1 (this PR)
A dependency-free, tested resolver and an empty production catalog. An article will eventually reference one stable product ID; each approved market has its own verified model/ASIN and direct merchant URL. Unknown markets and missing offers return no link, rather than routing to an unrelated item or the US automatically. No public rendering, geographic request handling, analytics, prices, scraping, registration or active affiliate accounts in this phase.

Amazon is the first adapter. Supported domain allowlist does not imply that an affiliate account is available, eligible or approved in every country. A catalog offer requires human verification of exact model/variant and approved country-specific tracking credentials. Store the approved direct HTTPS product link, not a password or API secret. No production fixture links. The initial strict format accepts /dp/ASIN?tag=APPROVED_TAG only; other valid formats require explicit adapter review.

## Next phase
- Verify country signal from Cloudflare's trusted request context in the actual vinext deployment, not a spoofable client header; provide explicit country preference. Avoid GPS and collecting raw IPs for commerce.
- Integrate one product ID into CMS and render a clearly named direct retailer anchor on a deliberate click. Never auto-redirect. Prevent cross-market cache leakage; test local, unknown and overridden country cases. No product display when no verified match.
- Add clear proximal affiliate disclosure and Amazon's required site identification statement before enabling any Amazon link. Apply sponsored link attributes. Review actual regional program terms and local disclosure law.
- Add retailer adapters only after verified partnership and reviewed destination validation. Prioritize Amazon US/UK, then other markets and Best Buy, B&H, Walmart, Newegg, Currys and relevant direct brands according to audience and eligibility. No automatic merchant onboarding or fabricated affiliate tags.
- Keep editorial conclusions separate from compensation. Do not publish price or availability claims without suitable authorized and fresh data.
- Analytics, if later introduced, must respect existing consent rules and avoid personal data or tracking parameters that violate program terms.

References (checked 2026-11-29):
- https://affiliate-program.amazon.com/help/operating/agreement/
- https://affiliate-program.amazon.com/help/operating/policies
- https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links

## Release gates
Unit and release checks, reviewed partner accounts, actual market mappings, disclosure and consent review, Cloudflare runtime/cache integration tests, visual and accessibility verification before public activation. No credentials or provider costs required for this foundation.

## Phase 2 candidate
Reviews may reference approved product IDs in Decap. The article shell stays static; a same-origin, no-store endpoint selects reviewed direct links from Request.cf.country or an explicit reader market selection. No country header fallback, no automatic redirect, no tracking. The catalog remains empty. Runtime propagation of Request.cf through vinext and Cloudflare cache behavior are still unverified; confirm with a controlled staging fixture before enabling production offers. The UI hides itself if no eligible catalog offers exist. Product name and approved direct links are centrally maintained in lib/commerce-catalog.json. No merchant approval or live offer is implied by this implementation.

## Phase 3A: runtime verification candidate
The market endpoint exposes only the caller's supported shopping-country code (or null), never IP, city, coordinates, or tracking identifiers. The production QA runner checks the real deployed runtime, no-store response, spoofed country header resistance, and unknown article behavior. A runner in an unsupported country or a runtime that drops Request.cf causes a failed gate rather than a guessed market. This verifies only the runner's observed market; multi-region and real-offer activation still require separate tests. Retailer onboarding, affiliate account approval and consent-aware click analytics remain deferred. No affiliate links or products are activated.

## Phase 3B candidate — multiple retailers
One editorial product ID can now resolve multiple approved offers in the same country, with stable Amazon/eBay display order independent of compensation. The eBay adapter accepts only direct item URLs for US and Germany with the documented tracking format and region rotation values. Reject all extra parameters (nonempty custom IDs are intentionally disallowed), redirects, mismatches and duplicate merchant/market entries. Links must originate from the approved partner's generator; do not manufacture campaign IDs. Verify exact listing, variant, condition, availability and destination before catalog admission. eBay listings expire; recheck before publication and periodically. Production catalog stays empty. No real partner approvals or link validity implied.

### Partner onboarding queue (verified program pages 2026-11-29)
- eBay Partner Network: https://partnernetwork.ebay.com/ ; https://partnerhelp.ebay.com/helpcenter/s/article/Mobile-Deep-Linking?language=en_US ; https://partnernetwork.ebay.com/solutions/step-5-knowing-the-rules
- Best Buy (US): https://www.bestbuy.com/site/misc/best-buy-affiliate-program/pcmcat198500050002.c?id=pcmcat198500050002 — Impact publisher application; review graphic/disclosure requirement.
- Walmart (US): https://affiliates.walmart.com/faqs
- B&H Photo (US): https://www.bhphotovideo.com/c/find/shared/affiliates.jsp
- Newegg: https://www.newegg.com/promotions/affiliate_program/affiliate.html ; https://kb.newegg.com/knowledge-base/affiliate-link-generator
- Currys (UK): https://ui.awin.com/merchant-profile/1599

Best Buy, Walmart, B&H, Newegg and Currys are onboarding candidates only. Their approved link formats, permitted domains, regional eligibility, tracking terms and disclosure requirements must be reviewed after acceptance. No generic redirect adapter or guessed tracking parameters. Account owner must apply and supply approved public links, not credentials. Other markets and brands remain future extensions.
