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
