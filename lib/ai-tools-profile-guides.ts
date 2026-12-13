/** Editorial decision exercises based on the December 10 source audit.
 * These are reader-run evaluation protocols, not completed tests or ratings.
 * Source links are from the existing dated audit; no new verification date is implied.
 */
export const AI_PROFILE_GUIDES = [
  {
    "slug": "chatgpt",
    "heading": "A mixed writing and analysis workflow",
    "fit": "Try it when your task combines drafting, uploaded documents and iterative questions. Do not choose a plan solely by model names or assume that a subscription includes API usage.",
    "trial": "Use a fictional one-page project brief. Ask for a five-item action list, then upload a small synthetic table and ask for a calculation with the formula shown. Compare the answer with your own calculation.",
    "criteria": "Check whether both tasks fit your account limits, whether the result preserves the brief's constraints, and whether you can reproduce the calculation. Review data controls before uploading work documents.",
    "alternative": "For API-first projects, assess API billing separately. For research where every claim needs a traceable source, compare a search-oriented workflow.",
    "sourceUrl": "https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt"
  },
  {
    "slug": "claude",
    "heading": "Document editing and structured revision",
    "fit": "Consider it for turning a long document into an editable draft or structured summary. A paid tier may matter if repeated revisions exhaust the limits of your actual workflow.",
    "trial": "Use a fictional policy with three exceptions and one contradictory paragraph. Ask for a revised version and an exception-by-exception change log. Then ask for a second revision without changing the exceptions.",
    "criteria": "Check each exception against the original, confirm the contradiction is flagged rather than silently resolved, and note how much usage repeated revisions consume.",
    "alternative": "If your priority is source discovery on the open web, compare a research-specific workflow rather than treating polished prose as evidence.",
    "sourceUrl": "https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training"
  },
  {
    "slug": "gemini",
    "heading": "Work involving Google services and mixed media",
    "fit": "Consider the account and service integrations you actually need. A larger allowance or storage bundle is valuable only if those features fit your workflow.",
    "trial": "Create a fictional event schedule and a simple image of a table. Ask for a draft itinerary and a transcription of the table. Check the result manually before trying any connected-service action.",
    "criteria": "Check the table cells, times and constraints against the originals. Confirm the requested integration is available in your account and review its permissions separately from Gemini History.",
    "alternative": "If all work must remain in an isolated local workflow, evaluate that requirement before connecting accounts or uploading files.",
    "sourceUrl": "https://support.google.com/gemini/answer/13594961?hl=en-Documentation"
  },
  {
    "slug": "perplexity",
    "heading": "Finding and tracing information on the web",
    "fit": "Consider a source-discovery workflow when you need to locate relevant primary documents, not merely generate a fluent explanation.",
    "trial": "Choose a public product policy with a recent revision. Ask for the date, a concise explanation and links to the primary policy. Open each link yourself and locate the supporting passage.",
    "criteria": "Check the publication dates, whether each citation supports the exact claim and whether the answer distinguishes conflicting sources. Track missing or paywalled evidence.",
    "alternative": "For private-document-only analysis or substantial offline drafting, compare tools designed for those tasks instead of paying for search capacity you do not need.",
    "sourceUrl": "https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you"
  },
  {
    "slug": "notebooklm",
    "heading": "Research bounded by your own source collection",
    "fit": "Consider Gemini Notebook (the successor name used in our catalog) for working through a defined source set, rather than assuming it has checked the wider web.",
    "trial": "Create two fictional reports that give different figures for the same measure, plus a third document without that measure. Ask for a comparison with citations and an explicit list of unknowns.",
    "criteria": "Open the cited passages, check that conflicting figures remain distinct and that the missing measure is not invented. Try your intended file types and assess allowance limits.",
    "alternative": "For finding evidence outside your collection, use a separate source-discovery step. Verify upload rights and account-specific privacy terms before adding sensitive documents.",
    "sourceUrl": "https://support.google.com/gemininotebook/answer/17004255"
  },
  {
    "slug": "github-copilot",
    "heading": "Coding inside an existing development workflow",
    "fit": "Consider it if assistance inside your editor or repository would remove repetitive work. Choose a plan based on the actual coding features and credits you use, not an assumption of unlimited agents.",
    "trial": "In a disposable repository containing a small calculator and tests, request a change to rounding behavior. Review the diff and run the tests before accepting any generated changes.",
    "criteria": "Check edge cases, unintended edits, introduced dependencies and whether the tool respects the existing interface. Compare time spent reviewing and correcting with your usual workflow.",
    "alternative": "Do not give an agent broad production access for an evaluation. If a team needs specific data-use or hosting controls, check the organizational plan and model documentation.",
    "sourceUrl": "https://docs.github.com/en/copilot/reference/ai-models/model-hosting"
  },
  {
    "slug": "canva",
    "heading": "Reusable visual layouts and everyday design",
    "fit": "Consider it when the deliverable is an editable graphic, presentation or social layout and the final design needs consistent styling.",
    "trial": "Create a fictional event flyer with an exact title, date and venue. Produce two layout variations and change the date in both. Export one for screen use and inspect it at its intended size.",
    "criteria": "Check editability, legibility, export settings and whether the assets and AI features are available under your plan. Check asset licenses and permissions before publishing.",
    "alternative": "If you need fine-grained generated-image control or a specialized production workflow, compare a dedicated creation tool rather than assuming every design feature has the same allowance.",
    "sourceUrl": "https://www.canva.com/policies/ai-product-terms/"
  },
  {
    "slug": "adobe-firefly",
    "heading": "Creating and revising visual assets",
    "fit": "Consider it for image generation and editing workflows where you need to understand which model and generation allowance apply.",
    "trial": "Using your own simple sketch or a fictional product silhouette, generate a neutral background and request a single targeted edit. Record the selected model and the allowance used.",
    "criteria": "Check that the edit preserves the intended silhouette, evaluate the output at its final size and verify the applicable model and commercial-use terms before publishing.",
    "alternative": "Do not interpret permission to use outputs commercially as a guarantee of exclusive ownership or freedom from third-party rights. For a template-based deliverable, compare a layout editor.",
    "sourceUrl": "https://helpx.adobe.com/firefly/web/get-started/learn-the-basics/adobe-firefly-faq.html"
  },
  {
    "slug": "elevenlabs",
    "heading": "Narration and speech production",
    "fit": "Consider it for repeated narration or dubbing when pronunciation, export needs and usage rights matter more than a single impressive demo.",
    "trial": "Write a short original script with a number, a place name and a difficult word. Use a permitted stock voice and generate two readings with different pacing. Avoid cloning anyone's voice for this trial.",
    "criteria": "Listen for number accuracy, pronunciation, pauses and editing time. Record usage consumed and check which license applies to your intended distribution.",
    "alternative": "If you need only transcript cleanup or podcast editing, compare a specialized audio editor. Do not use free or trial output commercially unless the relevant terms allow it.",
    "sourceUrl": "https://elevenlabs.io/terms-of-use"
  },
  {
    "slug": "midjourney",
    "heading": "Exploratory visual concepts",
    "fit": "Consider it for generating multiple visual directions before choosing a final concept. Check plan limits and privacy implications for your intended inputs.",
    "trial": "Use a fictional landscape prompt with a fixed subject, aspect ratio and two required visual details. Generate variations and attempt a revision that changes only the lighting.",
    "criteria": "Check whether the required details persist, compare the time and GPU allowance used, and assess whether the outputs suit your intended downstream editing process.",
    "alternative": "For confidential concepts, review visibility and shared-space rules first. If you need an editable layout or exact typography, compare a dedicated design workflow.",
    "sourceUrl": "https://docs.midjourney.com/hc/en-us/articles/28014615315373-Keeping-Your-Creations-Private"
  }
] as const;

export function getAiProfileGuide(slug: string) {
  return AI_PROFILE_GUIDES.find(guide => guide.slug === slug);
}
