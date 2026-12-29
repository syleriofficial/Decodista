# Lost Android phone guide — editorial and release QA

## Scope

One new evergreen Security / How-To article, `lost-android-phone-find-lock-erase`. No navigation, CMS, rendering, dependencies, tracking or infrastructure changes. Existing Library draft revised 29 December 2026; owner-only SEO research notes and editorial metadata are excluded from public copy. Metadata is mapped to the existing article schema. New hero art was generated specifically for this guide, not sourced from a real incident.

## Review evidence

- 29 December 2026: reviewed current Google Find Hub, offline finding, Remote Lock, 2-Step Verification, Android backup, device protection and lost-device account security documentation; Samsung Find and SmartThings Find official support; Google Photos backup help; links are included in the article's Sources & Verification.
- Reviewed current search results for the locate/lock/erase, offline, and powered-off search intents; reference examples include Google, Gadgets 360 and HONOR UK. No quantitative keyword volume or ranking guarantees (keyword service unavailable).
- Checked that no duplicate production article occupies this intent; related Google Account recovery and Google Authenticator guides are existing production articles. Links use canonical root-relative destinations.
- Escalation-aware workflow distinguishes an approximate location from command execution, remote lock from account sign-out, and destructive reset from cloud deletion. No promise of recovery, model-wide support or real-device testing.
- Hero generated from text-only prompt using ChatGPT ImageGen; inspected visually before optimization. No visible person, readable screen, logos or identifiable location. Original PNG SHA-256: `b7e746d355b0268b880cd90b087ee3b85895f1df8f931273786821da290c6665`. WebP SHA-256: `794d0561976f374519b5d106402e613f59f4b682cf5b347253383645d904a598`; 1600×900; 123,284 bytes. AI origin clearly identified in alt and sources. See image provenance register.
- Repository CMS field validator returned no errors locally. Full release:check, current PR head and production browser/mobile QA remain separate required gates.

## Release gate

- [x] Source review and approved-draft adaptation.
- [x] CMS field schema validation; hero inspected and dimensions/size checked.
- [ ] GitHub Actions release checks on exact PR head.
- [ ] Owner's explicit editorial approval of final PR.
- [ ] Merge and confirm matching Cloudflare deployment.
- [ ] Verify canonical live URL, entry on How-To and Security, metadata, mobile layout and mobile Lighthouse.

Hardware tracking/locking testing was not performed. No destructive device action was run.
