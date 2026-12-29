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
    "sourceUrl": "https://docs.midjourney.com/hc/en-us/articles/28014645615373-Keeping-Your-Creations-Private"
  },
  {
    "slug": "runway",
    "heading": "Can a product shot survive camera movement?",
    "fit": "Runway is worth trying for a short concept clip when you need to judge motion before committing to a shoot.",
    "trial": "Use your own photo of a plain mug with a striped handle. Ask for a slow camera move to the right while the mug stays still. Try one more take with a smaller move, keeping the image and duration fixed.",
    "criteria": "Pause at the start, middle and end. Count the stripes, check where the handle joins the mug and watch the shadow at normal speed. Divide the credits spent on both takes by the number of seconds you could actually use.",
    "alternative": "If a label or product shape must stay exact, film a physical sample or animate the original still in a video editor. Compare the time spent fixing distorted frames.",
    "sourceUrl": "https://help.runwayml.com/hc/en-us/articles/21664961171475-Which-plan-is-right-for-me"
  },
  {
    "slug": "otter-ai",
    "heading": "Will a meeting summary preserve a correction?",
    "fit": "Try Otter for meetings where a missed change of owner or deadline would send a colleague down the wrong path.",
    "trial": "With a willing colleague, stage a two-minute planning call using invented names. Assign a draft to Sam for Tuesday, then explicitly transfer it to Lee for Thursday. Leave the publication date undecided.",
    "criteria": "Check the transcript for the speaker change and the summary for Lee and Thursday. Can you locate the correction quickly? A summary that turns a tentative publication date into a commitment needs manual review.",
    "alternative": "If the team only needs final decisions, compare the cleanup time with typing a three-column list of tasks, owners and dates during the call.",
    "sourceUrl": "https://otter.ai/pricing"
  },
  {
    "slug": "lovable",
    "heading": "Can a booking prototype keep the last seat?",
    "fit": "Use Lovable to explore a form that must keep a shared count accurate across visits. Start with fictional bookings in a private preview.",
    "trial": "Build a workshop sign-up with two seats. Book one seat, reload and check availability. Open two sessions and try to claim the last seat from each. Cancel one successful booking and reload both views.",
    "criteria": "Count saved bookings separately from success messages. Two confirmed seats should close the workshop and one cancellation should reopen exactly one seat. Record the credits needed to fix any discrepancy.",
    "alternative": "For an event with a fixed date, compare the prototype with a booking service that already manages capacity, cancellations and confirmation emails.",
    "sourceUrl": "https://lovable.dev/build/web-app-builder"
  },
  {
    "slug": "bolt",
    "heading": "Can you revise a page without losing earlier work?",
    "fit": "Bolt is a useful candidate for a small website when you expect several rounds of layout feedback and want to edit details yourself.",
    "trial": "Create a three-item café menu with a vegetarian filter. Manually change one price. Then ask for a compact phone layout while keeping the items, prices and filter intact.",
    "criteria": "Check the edited price after the redesign. Toggle the filter twice, then try it with a keyboard. At a narrow width, look for clipped prices and horizontal scrolling. Note how much usage the second request consumed.",
    "alternative": "If the owner mainly changes prices and opening hours, compare the work with editing a menu in a simple content management system.",
    "sourceUrl": "https://support.bolt.new/building/intro-bolt"
  },
  {
    "slug": "replit",
    "heading": "Could a teammate run your small utility?",
    "fit": "Consider Replit for a shared data-cleaning task when someone else will need to run the project after you build it.",
    "trial": "Ask for a CSV utility that totals quantities by item. Give it tea rows of 2 and 3, a coffee row of 4 and a blank quantity. Require a separate list of rejected rows. Restart the preview and run the same file twice.",
    "criteria": "Expect tea 5, coffee 4 and one rejected row on each run. Check that totals never accumulate across runs. Ask a teammate to follow the saved instructions and distinguish build usage from any cost of keeping the app online.",
    "alternative": "For a single monthly file, a spreadsheet pivot table may be easier to maintain. Compare how quickly a colleague can change the grouping column.",
    "sourceUrl": "https://replit.com/products/agent"
  },
  {
    "slug": "gamma",
    "heading": "Can a short deck keep the numbers in context?",
    "fit": "Try Gamma when you have a checked outline and want to turn it into a briefing another person can present.",
    "trial": "Build four cards from a fictional update. Orders rose from 80 to 100, returns stayed at four and the reporting period was six weeks. Ask for a headline, a chart, a caveat and a next step.",
    "criteria": "Check for 25% order growth and a return rate that falls from 5% to 4%. Make sure the chart labels the period and keeps counts separate from percentages. Open the intended delivery format and inspect the smallest labels.",
    "alternative": "If your team edits charts in a required slide template, rebuild one card there. Compare the effort needed to update a number and keep the chart in sync.",
    "sourceUrl": "https://help.gamma.app/en/articles/7838093-how-do-i-create-a-new-presentation-document-or-webpage-in-gamma"
  },
  {
    "slug": "descript",
    "heading": "Does a transcript cut sound natural?",
    "fit": "Descript is a good candidate for trimming spoken explanations where the fastest way to find an edit is to read the words.",
    "trial": "Record yourself repeating a sentence with a different ending. Include a short pause and a word beginning with a sharp consonant. Remove the first version through the transcript, then review the captions.",
    "criteria": "Listen with headphones at normal speed before watching the video. Check the first consonant, the pause and any abrupt change in background sound. Confirm that the deleted words are gone from the captions and that the next line starts on time.",
    "alternative": "If a cut crosses music or overlapping voices, try a timeline editor. Compare how easily you can move the audio boundary without disturbing the picture.",
    "sourceUrl": "https://www.descript.com/video-editing"
  },
  {
    "slug": "deepl",
    "heading": "Will a translated instruction keep its exceptions?",
    "fit": "Use DeepL for a first pass on recurring instructions when a bilingual reviewer can check the details that affect what people do.",
    "trial": "Translate a short fictional delivery note containing a product code, a decimal weight and the sentence “Do not ship on Friday unless the buyer confirms.” Repeat the code in a small table and in the body text.",
    "criteria": "Have a fluent reader explain when Friday shipping is allowed. Check both copies of the code, the decimal separator, the unit and the table alignment. A fluent sentence can still reverse the exception.",
    "alternative": "If the same terminology recurs across many documents, compare the corrections with a translator using a maintained glossary and translation memory.",
    "sourceUrl": "https://www.deepl.com/en/pro"
  },
  {
    "slug": "grammarly",
    "heading": "Can a friendlier rewrite keep a firm deadline?",
    "fit": "Try Grammarly on routine correspondence when you want a warmer tone while preserving the exact commitment you can make.",
    "trial": "Draft a reply saying a request must arrive by noon on Friday, approval is optional and shipping may take five working days. Apply suggestions one at a time and save the original beside the edit.",
    "criteria": "Highlight every date, time and word expressing obligation or uncertainty. Reject edits that make approval mandatory or turn a delivery estimate into a guarantee. Count how many suggestions you keep without further rewriting.",
    "alternative": "For recurring policy replies, compare your edited version with a reviewed template that leaves only names and dates to fill in.",
    "sourceUrl": "https://www.grammarly.com/plans"
  },
  {
    "slug": "notion-ai",
    "heading": "Can a workspace answer point to the right decision?",
    "fit": "Try Notion AI when project decisions are spread across notes and you need to trace an answer to the page that supports it.",
    "trial": "Create two dummy project notes in a test workspace. An early proposal names April 2. A later signed-off note changes the launch to April 9 and leaves the budget open. Ask for the approved date, the budget and supporting passages.",
    "criteria": "Look for April 9, an explicit statement that the budget is undecided and a reference you can open to verify the decision. Change the proposal title and see whether the answer still relies on the approved note.",
    "alternative": "If the same question comes up every week, compare this search with a single maintained decision log containing status, owner, date and source.",
    "sourceUrl": "https://www.notion.com/product/ai"
  },
  {
    "slug": "elicit",
    "heading": "Will a literature table preserve missing values?",
    "fit": "Use Elicit when you need to extract comparable methods or results from a small set of research papers. Start with public papers you can read yourself.",
    "trial": "Select three open-access papers about plant growth under different light conditions. Record each paper's sample size, light exposure and measurement period independently. Ask Elicit for the same columns, with a source passage for each entry.",
    "criteria": "Check every cell against the methods or results section. A missing exposure value should remain missing. Record time spent correcting units and distinguishing individual plants from experimental groups.",
    "alternative": "For a short reading list, compare extraction time with a spreadsheet filled from the original papers. For a systematic review, verify screening, duplicate handling and export requirements before choosing a workflow.",
    "sourceUrl": "https://support.elicit.com/en/articles/14757543-getting-started-with-elicit-which-workflow-should-i-use"
  },
  {
    "slug": "consensus",
    "heading": "Do the citations support the strength of the answer?",
    "fit": "Try Consensus when you have a focused scientific question and need a starting set of papers to examine.",
    "trial": "Ask whether alternating light and darkness changes germination in one named plant species. Open three cited papers and note the species, conditions, comparator and measured outcome in your own table.",
    "criteria": "Separate direct experiments from reviews and studies on other species. Check whether the answer overstates a mixed finding or treats an association as proof. Verify that the citations actually address your question.",
    "alternative": "For a high-stakes decision or a comprehensive review, search subject-specific databases and assess the original study quality. Compare how many relevant papers a second search finds.",
    "sourceUrl": "https://help.consensus.app/en/articles/9922673-how-consensus-works"
  },
  {
    "slug": "researchrabbit",
    "heading": "Can a citation map lead beyond the first paper?",
    "fit": "Use ResearchRabbit to explore the literature surrounding a paper that you already consider relevant.",
    "trial": "Choose two public papers on a narrow topic, such as urban tree shade. Start a collection with the first paper, record five promising results, then repeat with the second seed. Add one useful paper from each set.",
    "criteria": "Check publication years, titles and the connection to each seed. Note which results appear in both sets and which introduce a new method or location. Test whether an exported reading list preserves the records you selected.",
    "alternative": "If the map repeatedly returns the same authors, search an independent academic database with different keywords and add the relevant discoveries manually.",
    "sourceUrl": "https://learn.researchrabbit.ai/en/articles/12454456-what-is-researchrabbit-and-how-does-it-use-the-citation-network"
  },
  {
    "slug": "fireflies-ai",
    "heading": "Can you find a decision across two meetings?",
    "fit": "Try Fireflies for a project with recurring meetings where finding the original context matters as much as the meeting summary.",
    "trial": "With consenting participants, record two short practice meetings using fictitious project names. In the first, decide on a blue mock-up. In the second, change the decision to green and leave the delivery date open. Search for the final colour decision.",
    "criteria": "Open the matching transcript passages. Check the meeting date and speaker so the first decision does not appear final. Verify the summary, storage usage and who can open the recordings before sharing anything.",
    "alternative": "If the team only needs current decisions, compare the search and review time with maintaining a shared decision log and linking each entry to its meeting notes.",
    "sourceUrl": "https://fireflies.ai/pricing"
  },
  {
    "slug": "heygen",
    "heading": "Does a translated presenter video preserve the message?",
    "fit": "Try HeyGen when a short internal explainer needs a script in more than one language. Use a stock presenter and fictional information while evaluating the workflow.",
    "trial": "Write a 35-second instruction explaining where a mock parcel should be collected, including a made-up reference code and a time. Generate an eligible preview, then test translation into a language a fluent colleague can review.",
    "criteria": "Ask the reviewer to repeat the location, code and collection time. Check captions, spoken numbers, pronunciation and visual timing. Note the generation credits used for revisions and review permitted uses before distributing a video.",
    "alternative": "For instructions that require exact timing or sensitive details, compare the result with an original human voiceover and carefully checked subtitles.",
    "sourceUrl": "https://help.heygen.com/en/articles/15125761-heygen-credit-based-pricing-plans-subscriptions-explained"
  },
  {
    "slug": "synthesia",
    "heading": "Will a training video be easy to update?",
    "fit": "Consider Synthesia when the same short training lesson must be revised whenever a process changes.",
    "trial": "Write a fictional three-step tutorial for checking a shared equipment cabinet. Create an eligible stock-avatar preview. Change the second step and one on-screen label, then generate the revised section.",
    "criteria": "Check that the revised speech, visual labels and captions all match. See whether the first and last steps remain unchanged. Record the time, generation allowance and export terms needed to issue the revised lesson.",
    "alternative": "If the audience must see an exact button or real sequence of actions, compare the avatar lesson with a screen recording that you can update in place.",
    "sourceUrl": "https://help.synthesia.io/en/articles/15972650-what-are-synthesia-s-pricing-plans"
  },
  {
    "slug": "photoroom",
    "heading": "Can a cleaner product photo still show the real item?",
    "fit": "Use Photoroom for a product image where a consistent background and accurate edges are important.",
    "trial": "Photograph a household object with a small handle and a plain label. Remove the background, place it on a light grey canvas and compare the exported preview with the original at enlarged size.",
    "criteria": "Inspect the handle opening, corners, printed letters and contact shadow. Ensure the object has not become larger or changed shape. Check export dimensions, available credits and commercial permissions before using the file in a listing.",
    "alternative": "For a listing that must show exact condition or colour, compare the edited version with conventional photo cleanup and a neutral studio background.",
    "sourceUrl": "https://help.photoroom.com/en/articles/6976012-what-are-photoroom-s-plans"
  },
  {
    "slug": "ideogram",
    "heading": "Can an image generator fit a readable headline?",
    "fit": "Try Ideogram when you want a visual concept that includes short text and can be reviewed before a layout is finalized.",
    "trial": "Request a square fictional event poster with the words “OPEN STUDIO” on one line and an empty lower third for later details. Try a second version with a simpler background while keeping the wording fixed.",
    "criteria": "Read the title at thumbnail size. Look for doubled letters, missing characters and a background that reduces contrast. Track usable results per credit and check the visibility and use terms for the account.",
    "alternative": "For a poster with a strict font, exact dates or lengthy copy, generate the background separately and add the final lettering in an editable design application.",
    "sourceUrl": "https://ideogram.ai/features/faq/"
  },
  {
    "slug": "zapier",
    "heading": "Will a workflow handle the same event twice?",
    "fit": "Consider Zapier for transferring structured information between applications. Use test accounts and harmless data when evaluating a workflow.",
    "trial": "Prepare a test form that sends an order reference and status to a test table. Submit the same reference twice and then omit a required field. Try the supported preview or test mode and define the expected handling for duplicates and errors.",
    "criteria": "Confirm that duplicates and incomplete records are handled as intended before enabling the workflow. Inspect the run history and account usage, including steps that fail or repeat. Keep real email recipients disconnected during testing.",
    "alternative": "For a small transfer performed once daily, compare the workflow with importing a checked CSV file. For a business-critical transfer, confirm that the integration can recover from downtime.",
    "sourceUrl": "https://zapier.com/pricing"
  },
  {
    "slug": "make-ai-agents",
    "heading": "Can an agent stop when it lacks a required field?",
    "fit": "Use Make AI Agents for a workflow that requires interpreting a message before passing it to a structured tool. Limit the test to synthetic records and non-production connections.",
    "trial": "Prepare three dummy messages asking for stock information: one with a valid item code, one with an ambiguous name and one that requests an unrelated action. Connect a read-only test table and instruct the agent to return a fixed set of fields.",
    "criteria": "The valid code should produce the matching record. The ambiguous message should ask for the code, and the unrelated request should trigger no extra action. Inspect each tool call, reported credit consumption and malformed output.",
    "alternative": "If the input already contains a valid item code in a fixed format, compare the agent with a simple deterministic lookup scenario. This can reduce unnecessary model calls and simplify troubleshooting.",
    "sourceUrl": "https://www.make.com/ai-agents"
  },
  {
    "slug": "pika",
    "heading": "Does a short animation preserve its starting image?",
    "fit": "Consider Pika when the first visual test is to see how a still scene might move. Use an image that you created and can share.",
    "trial": "Start with your own illustration of a paper kite tied to a fence. Request a short animation in which only the kite sways. Repeat with the camera held still and the movement reduced.",
    "criteria": "Check that the string stays attached, the fence remains straight and the kite keeps its shape. Compare the time and credits needed to obtain one usable clip. Review the selected model's output rights before sharing the result.",
    "alternative": "For controlled movement where the original image must stay exact, animate the kite as a separate layer in a conventional editor.",
    "sourceUrl": "https://pika.art/faq"
  },
  {
    "slug": "leonardo-ai",
    "heading": "Can reference-based images stay consistent?",
    "fit": "Try Leonardo.Ai when you need several concept images with a common style or object. Use a nonconfidential reference you made yourself and check its visibility settings.",
    "trial": "Create a reference sketch of a square ceramic pot with three leaf-shaped markings. Generate a front view and a three-quarter view using the available reference controls.",
    "criteria": "Compare the outline, number of markings and colour in both images. Count how many attempts preserve the design while changing the viewpoint. Check the model's available controls and credit usage.",
    "alternative": "If the object needs exact dimensions or a repeatable multi-angle view, compare with a simple 3D model or conventional illustration.",
    "sourceUrl": "https://intercom.help/leonardo-ai/en/articles/11483692-using-omni-models-and-the-inline-editor"
  },
  {
    "slug": "murf-ai",
    "heading": "Can a voiceover fit without rushing the listener?",
    "fit": "Try Murf for scripted narration when you can prepare and review the words before recording. Choose a stock voice for the exercise.",
    "trial": "Write two short sentences announcing that a fictional exhibit opens at 10:30 and closes at 16:45. Generate an eligible preview with a pause between sentences, then adjust pacing to fit a 15-second slide.",
    "criteria": "Ask a listener to repeat both times. Check whether the adjusted pacing clips any syllables or makes the second time difficult to understand. Review preview, export and usage terms before committing to a plan.",
    "alternative": "When a script contains unfamiliar names or needs a more expressive reading, compare the corrections with recording your own narration.",
    "sourceUrl": "https://murf.ai/text-to-speech"
  },
  {
    "slug": "speechify-studio",
    "heading": "How much work does a script correction require?",
    "fit": "Consider Speechify Studio when you need several short voiceover segments that may change during editing. Use a stock voice and a fictional script.",
    "trial": "Prepare three separate clips introducing a sample library, its opening hours and a collection reminder. Change only the opening hours and generate the revised segment.",
    "criteria": "Listen to the segment boundaries for inconsistent loudness and pauses. Confirm that the other two messages remain unchanged. Check the generation credit history and whether your intended export is supported.",
    "alternative": "If frequent last-minute changes are expected, compare the revised segment with a recording workflow that lets you replace individual sentences directly.",
    "sourceUrl": "https://speechify.com/ai-voice-generator/"
  },
  {
    "slug": "microsoft-copilot",
    "heading": "Can a document summary distinguish a draft from an approval?",
    "fit": "Try Microsoft Copilot for routine workplace reading. Check whether the account you plan to use supports the document integration you need.",
    "trial": "Prepare a synthetic project document containing an early suggestion to buy six desks and a final decision approving four. Include a note that delivery is still undecided. Ask for a short status summary with supporting excerpts.",
    "criteria": "Verify that the summary lists four desks, leaves delivery open and points to the approved decision. Check that no other document was accessed. Review account-specific data controls before using actual workplace files.",
    "alternative": "If the source is a single short note, compare the result with maintaining a compact decision table inside the document.",
    "sourceUrl": "https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365"
  },
  {
    "slug": "grok",
    "heading": "Do web answers distinguish the date of an event from an update?",
    "fit": "Consider Grok when you want a starting point for exploring information from the web. Use a question whose answer can be checked against public records.",
    "trial": "Ask for the first public release date of a well-documented software version, then ask when its documentation was last updated. Request a link for each date and open the source pages yourself.",
    "criteria": "Check that the links actually support the two different dates. Record any cases where a later article or page update is mistaken for the original release. Do not treat a repeated claim as independent corroboration.",
    "alternative": "If the answer depends on current policies or a specific release, compare the result with searching the provider's official archive and changelog directly.",
    "sourceUrl": "https://grok.com/news/x-subscription"
  },
  {
    "slug": "deepseek",
    "heading": "Can an assistant expose a mistake in a calculation?",
    "fit": "Try DeepSeek on a nonconfidential arithmetic or logic exercise when you can independently check the answer.",
    "trial": "Give the assistant a fictional inventory with 18 pencils, 24 pens and 12 notebooks. Remove three pens, add six notebooks and pack as many groups containing two of each item as possible. Request the remaining quantities and calculation steps.",
    "criteria": "Expect nine complete groups and no pencils, three pens and no notebooks left. Check that intermediate totals agree with the stated answer. Ask a follow-up changing one quantity and verify the recalculation independently.",
    "alternative": "For repeated inventory calculations, implement the rule in a spreadsheet or script with test cases and use the assistant to explain unfamiliar formulas.",
    "sourceUrl": "https://www.deepseek.com/en/download/"
  },
  {
    "slug": "mistral-vibe",
    "heading": "Can a document-to-task workflow preserve dependencies?",
    "fit": "Try Mistral Vibe on a dummy project brief when you want help turning unstructured notes into work items. Keep connectors disconnected during the first test.",
    "trial": "Provide a fictional brief requiring a draft before review and approval before printing. Add a note that the print date is unknown. Ask for an ordered checklist with dependencies and explicit unresolved questions.",
    "criteria": "Check that no date or owner has been invented. Reject a sequence that schedules printing before approval. If you later use connected tooling, inspect each proposed action and confirm the relevant permissions and usage limits.",
    "alternative": "For a project with fixed dependencies, compare the checklist with a manually maintained task board that clearly shows which step blocks the next.",
    "sourceUrl": "https://mistral.ai/products/vibe/"
  },
  {
    "slug": "openai-codex",
    "heading": "Can an agent fix a regression while keeping scope small?",
    "fit": "Consider Codex for a bounded code change in a disposable repository with automated tests and a clear definition of success.",
    "trial": "Create a small function that divides a list into pages. Seed a failure for a list whose length is exactly divisible by the page size. Ask Codex to fix the failure, add a targeted test and leave unrelated files alone.",
    "criteria": "Run the full suite yourself, inspect the diff and verify that the agent did not change expected behaviour for empty lists or smaller final pages. Check any commands that request broader access and record the usage needed for the task.",
    "alternative": "For a one-line change you understand, compare with making it directly and running the same tests. Reserve broader delegation for changes where inspecting the resulting diff remains feasible.",
    "sourceUrl": "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan"
  },
  {
    "slug": "claude-code",
    "heading": "Can a coding agent identify the cause before changing files?",
    "fit": "Try Claude Code for a small debugging task with a reproducible error and a controlled permissions setup.",
    "trial": "Use a synthetic command-line app with two settings sources and a test showing that the default unexpectedly overrides an explicit option. Ask the agent first to trace where precedence is decided, then to propose a minimal change and test it.",
    "criteria": "Verify the identified files and the proposed precedence rule. Run tests for missing and explicit values and review the diff. Check authentication and billing mode before the session and decline unnecessary network or secret access.",
    "alternative": "For bugs with unclear symptoms, compare with using a debugger or logging one failing execution before asking an agent to modify the implementation.",
    "sourceUrl": "https://claude.com/product/claude-code"
  },
  {
    "slug": "cursor",
    "heading": "Can an editor trace a changed function across files?",
    "fit": "Try the desktop coding editor listed under Grok Build, formerly Cursor, on a small project you can share. Check the terms and privacy controls of the account you use.",
    "trial": "Create a toy shop module that calculates item subtotals and exposes them through a summary function in a second file. Ask the editor to rename the subtotal function and update all of its callers while preserving the public summary output.",
    "criteria": "Run the existing tests and search the repository for the old function name. Inspect imports, generated edits and any changes outside the two modules. Keep the project isolated from credentials and production services.",
    "alternative": "If a rename is a purely mechanical change, compare the agent's work with the editor's symbol-rename action and the same test suite.",
    "sourceUrl": "https://grok.com/news/cursor-is-now-grok-build"
  },
  {
    "slug": "v0",
    "heading": "Will a generated interface handle empty and crowded lists?",
    "fit": "Try v0 for a small interface with a clear layout and interaction specification. Use sample data and a local or private preview.",
    "trial": "Request a responsive task board with a heading, a status filter and a list of tasks. Test with zero items, one item and twelve items, including one with a long title. Ask for a usable keyboard focus order.",
    "criteria": "Check the empty-state message, overflow at mobile widths, filter behaviour and navigation using Tab and Enter. Review generated dependencies, accessibility and the actual costs of any deployment you choose.",
    "alternative": "If a project already has a component library, compare the generated screen with assembling its existing components and reuse the same accessibility checks.",
    "sourceUrl": "https://v0.app/docs"
  },
  {
    "slug": "kiro",
    "heading": "Can a specification catch an edge case before implementation?",
    "fit": "Consider Kiro when you want to define requirements before asking a coding agent to make changes.",
    "trial": "In a disposable project, describe a coupon calculator. A discount applies only above a specified subtotal, cannot exceed that subtotal and must reject invalid input. Ask for requirements, a design and a test plan before implementing.",
    "criteria": "Check whether the specification distinguishes a subtotal equal to the threshold from one above it. Verify that a discount larger than the subtotal is handled by the stated rule. Run tests covering these boundaries and inspect any automated actions.",
    "alternative": "For a function with only a few rules, compare the generated specification with writing the boundary tests first, then implementing the smallest change.",
    "sourceUrl": "https://kiro.dev/ide/"
  },
  {
    "slug": "devin-desktop",
    "heading": "Can two delegated changes be integrated safely?",
    "fit": "Use Devin Desktop, the successor to Windsurf described in the dated source review, to explore coordination of tasks in a disposable codebase.",
    "trial": "Create a tiny inventory project with a parser and a display module. Assign a parser test to one supported workflow and a display-format improvement to another, keeping their permitted files separate. Use only local dummy data.",
    "criteria": "Inspect each proposed change independently, check that neither overwrites the other's work and run the combined tests. Confirm no external access or broad write permissions were granted unintentionally. Note any reconciliation effort and usage limits.",
    "alternative": "If changes touch the same function or data contract, complete them sequentially and compare the amount of merge and regression work.",
    "sourceUrl": "https://devin.ai/desktop"
  },
  {
    "slug": "scite",
    "heading": "Does citation context justify a claim about a paper?",
    "fit": "Try Scite when you have found a paper and want to understand how later authors discuss it.",
    "trial": "Choose an open-access paper on a familiar, low-stakes scientific topic. Examine a few citing passages with different classifications, where available. Open the original citing papers and record the precise proposition each passage discusses.",
    "criteria": "Distinguish a citation about a method from one that evaluates the main result. Check whether the surrounding text changes the interpretation. A classification does not establish whether the underlying study is sound.",
    "alternative": "For a literature review, combine citation-context reading with an independent database search and direct appraisal of study methods.",
    "sourceUrl": "https://scite.ai/features"
  },
  {
    "slug": "jasper",
    "heading": "Can campaign drafts follow a factual brand brief?",
    "fit": "Try Jasper for marketing copy that needs a consistent voice and a constrained set of approved claims. Use a fictional brand while testing.",
    "trial": "Write a brief for a mock reusable notebook with three verified attributes and no environmental certifications. Request a product paragraph and a short email introduction with the same tone. Change one attribute and regenerate both.",
    "criteria": "Check that both drafts reflect the new attribute and contain no invented certifications, testimonials or performance guarantees. Review word choice, factual consistency and manual corrections before publishing.",
    "alternative": "For repeated campaigns with a stable offer, compare with a reviewed content template and a small set of approved phrases that editors can update directly.",
    "sourceUrl": "https://www.jasper.ai/pricing"
  },
  {
    "slug": "luma-ai",
    "heading": "Can a sequence of shots tell one coherent story?",
    "fit": "Consider Luma AI when exploring a short visual sequence from a fictional storyboard. Use assets you have rights to and review generation costs first.",
    "trial": "Sketch three silent shots of a red toy boat: resting at a dock, moving across a pond and returning to the dock. Request short visual previews and keep the boat description consistent.",
    "criteria": "Check the boat's colour, shape and direction from shot to shot. Look for continuity problems and count the output seconds that could be used without correction. Check the selected model, source rights and plan before commercial use.",
    "alternative": "If continuity depends on an exact object, compare with shooting the physical model or rendering a consistent 3D scene.",
    "sourceUrl": "https://lumalabs.ai/pricing"
  },
  {
    "slug": "clickup-brain",
    "heading": "Will a workspace answer respect task status?",
    "fit": "Try ClickUp Brain on a test workspace when task information is spread across comments, assignments and status changes.",
    "trial": "Create three fictional tasks with different owners. Mark one completed, move another to blocked and leave the third unassigned. Add a comment containing an outdated due date, then request a concise current status report.",
    "criteria": "Check the exact current statuses, owners and due dates against the task records. The report should identify the missing owner and distinguish an old comment from the current task. Confirm that only permitted workspace information is accessible.",
    "alternative": "For recurring status updates, compare the report with a filtered task view that displays owner, status and date directly.",
    "sourceUrl": "https://clickup.com/brain"
  },
  {
    "slug": "n8n",
    "heading": "Will an automated import recover from a malformed record?",
    "fit": "Consider n8n for a configurable data flow when you need to handle errors and verify each execution. Begin with a local or sandbox setup using synthetic records.",
    "trial": "Build a test workflow that reads three records and writes valid entries to a dummy destination. Include one missing identifier. Simulate a temporary failure at the destination and test what happens when the workflow is run again.",
    "criteria": "Inspect the execution history to confirm valid records are processed as intended, the malformed record is isolated and a retry does not duplicate completed writes. Check logging, resource needs and applicable deployment rights before hosting.",
    "alternative": "For infrequent data transfers, compare with a validation script that produces a simple error report. For more complex automation, estimate execution and infrastructure costs separately.",
    "sourceUrl": "https://docs.n8n.io/"
  },
  {
    "slug": "dify",
    "heading": "Can a knowledge-base assistant admit an unanswered question?",
    "fit": "Try Dify for a small document-based assistant when you need to evaluate retrieval and generated answers together. Use fictional public-safe material.",
    "trial": "Create a mock service FAQ listing opening hours, two supported languages and a cancellation deadline. Ask an answerable question about hours, another that combines two facts and a third about a fee not present in the FAQ.",
    "criteria": "Check that the answers match the documents and identify the supporting passage where available. The fee question should be acknowledged as unanswered instead of receiving a fabricated amount. Review retrieval settings, model usage, app-run limits and logs.",
    "alternative": "If all answers are fixed and easy to enumerate, compare the workflow with a searchable FAQ or deterministic response table.",
    "sourceUrl": "https://dify.ai/dify-cloud"
  },
  {
    "slug": "wordtune",
    "heading": "Can a rewrite keep a deliberately cautious claim?",
    "fit": "Try Wordtune when your sentence is clumsy but the qualifications matter. Use an original practice paragraph without confidential facts.",
    "trial": "Write a fictional product note saying a prototype worked in four of five tests and might need another battery. Request two revisions in different tones and compare both with the original.",
    "criteria": "Check that four of five remains four of five and that the battery change is still uncertain. Count any corrections needed to restore meaning before approving a rewrite.",
    "alternative": "If the text contains several technical qualifications, compare the suggested edits with a sentence-by-sentence manual revision that marks every fact to preserve.",
    "sourceUrl": "https://support.wordtune.com/en/articles/9024394-wordtune-editor-writing-features"
  },
  {
    "slug": "languagetool",
    "heading": "Will spelling suggestions respect the intended language?",
    "fit": "Consider LanguageTool for documents that use more than one locale. Check which surfaces and languages your account supports.",
    "trial": "Prepare two short versions of a fictional shop announcement, one using British spelling and one using American spelling. Include a name and an intentional quoted term. Review suggestions for each version under the corresponding language setting.",
    "criteria": "Check whether a suggestion changes a valid regional spelling or a name. Record helpful corrections separately from stylistic choices and see whether a shared rule can prevent a repeated false correction.",
    "alternative": "If the document is produced within an existing publishing workflow, compare with a locale-specific dictionary and an editorial checklist.",
    "sourceUrl": "https://help.languagetool.org/hc/en-us/articles/39254502438551-What-features-are-available-in-the-new-premium-only-version-of-the-LanguageTool-browser-extension"
  },
  {
    "slug": "prowritingaid",
    "heading": "Can editing reports reveal repeated patterns without flattening a narrator's voice?",
    "fit": "Try ProWritingAid for revising an original scene after you have decided what its narrator should sound like.",
    "trial": "Write a 300-word fictional scene that repeats a descriptive phrase and includes one intentionally short sentence. Review the available style reports, then revise only the repetition you find distracting.",
    "criteria": "Compare each changed sentence against the intended mood. Check that intentional fragments and dialogue remain intact. Record which edits you accepted without further work and which needed a manual adjustment.",
    "alternative": "For a scene where rhythm matters more than standard style, compare the report-led revision with reading the draft aloud and asking a human reader where attention drops.",
    "sourceUrl": "https://help.prowritingaid.com/article/95-what-is-the-difference-between-free-premium-premium-pro"
  },
  {
    "slug": "hemingway-editor-plus",
    "heading": "Can simpler language preserve the steps and exceptions?",
    "fit": "Consider Hemingway Editor Plus for making instructions easier to read while keeping their complete meaning.",
    "trial": "Write a practice instruction with three steps for returning a borrowed book. Include an exception for a closed library and a deadline. Review the readability highlights and revise the longest sentence using available suggestions.",
    "criteria": "Ask a reader to explain what to do if the library is closed. Check that every step and deadline remains present. A lower reading-grade estimate is useful only if the instruction is still correct.",
    "alternative": "When an important condition cannot be simplified safely, split the instructions into a short decision tree or checklist and retain the exact condition.",
    "sourceUrl": "https://hemingwayapp.com/help/docs/intro"
  },
  {
    "slug": "quillbot",
    "heading": "Does a paraphrase preserve the boundary of the request?",
    "fit": "Try QuillBot on your own draft when you want to explore alternative phrasing without changing its factual meaning.",
    "trial": "Write a 55-word fictional service notice that contains a date, a numerical limit and a condition for accepting returns. Paraphrase it in Standard and Fluency where offered, keeping the same input.",
    "criteria": "Read both versions beside the original. Verify the date, limit and return condition, and count any extra edits needed to recover the intended meaning. Check the active surface's limits before testing longer text.",
    "alternative": "For an academic passage, create your own explanation from the sources and retain appropriate citations. Paraphrasing alone does not establish originality or accuracy.",
    "sourceUrl": "https://help.quillbot.com/hc/en-us/articles/35855733045143-What-is-the-difference-between-free-and-Premium-in-the-Quillbot-Paraphraser"
  },
  {
    "slug": "jenni-ai",
    "heading": "Does a proposed citation support the sentence it follows?",
    "fit": "Try Jenni AI for drafting a research paragraph when you already have access to the papers and can review the references.",
    "trial": "Pick two public papers on a small non-sensitive research topic. Write one sentence describing each paper's actual result and ask for a draft paragraph with references. Review any proposed citation.",
    "criteria": "Open each cited paper, confirm its authors and title and find the passage supporting the adjacent claim. Note any unsupported suggestions or references you cannot verify. Check export and citation formatting.",
    "alternative": "For a formal literature review, compare with drafting from an independently maintained reference library. Preserve the link between each claim and the source you have actually read.",
    "sourceUrl": "https://jenni.ai/"
  },
  {
    "slug": "napkin-ai",
    "heading": "Can an automatically drawn process show the correct branch?",
    "fit": "Consider Napkin AI when a paragraph describes a process that would benefit from a diagram.",
    "trial": "Use a fictional library checkout process: verify the card, check availability, and either issue the item or offer a reservation. Generate a visual explanation and revise the branch labels if needed.",
    "criteria": "Trace both paths from the first step. Confirm that reservation follows an unavailable item and that the diagram does not invent a payment step. Inspect text readability and the intended export format.",
    "alternative": "For a process where exact symbols or formal notation matter, compare with drawing the branches in a dedicated diagram editor.",
    "sourceUrl": "https://help.napkin.ai/en/articles/15923738-getting-started-with-napkin-ai"
  },
  {
    "slug": "beautiful-ai",
    "heading": "Can a Smart Slide handle a later content change?",
    "fit": "Try Beautiful.ai for a small presentation whose layout must accommodate changing amounts of content.",
    "trial": "Create a three-slide fictional quarterly update. On one slide include three milestones. Add two more milestones and replace a short label with a longer one while keeping the data unchanged.",
    "criteria": "Inspect whether labels remain legible, alignment stays consistent and the visual hierarchy still makes the key point clear. Open the intended presentation format to check that it remains suitable for editing and sharing.",
    "alternative": "For an organization with a fixed template or unusual layout rules, compare the time required to make the same changes in the established slide editor.",
    "sourceUrl": "https://www.beautiful.ai/presentation-software"
  },
  {
    "slug": "slidesai",
    "heading": "Will a presentation generated from notes keep the outline intact?",
    "fit": "Try SlidesAI when you have structured notes and need a first slide draft for an existing presentation workflow.",
    "trial": "Write a short outline of a hypothetical museum visit with two galleries, one break and a return time. Request five slides from the notes and edit the third slide in the presentation application you plan to use.",
    "criteria": "Compare slide order, locations and timing with the original outline. Check that the break was not dropped or turned into another gallery visit. Record any missing information, added claims and manual formatting work.",
    "alternative": "If your notes already have a stable slide-by-slide structure, compare generation with inserting the headings into a reusable slide template yourself.",
    "sourceUrl": "https://www.slidesai.io/"
  },
  {
    "slug": "motion",
    "heading": "Can an automatically scheduled day absorb a calendar change?",
    "fit": "Consider Motion when your task list has deadlines and differing durations. Start with a separate dummy calendar to avoid changing real commitments.",
    "trial": "Create three tasks needing 25, 40 and 60 minutes within a three-hour fictional work block. Add a fixed 30-minute meeting, then move it later and inspect the proposed task schedule.",
    "criteria": "Check that task durations are preserved, no tasks overlap the meeting, and the deadline-constrained task still fits. Note whether the plan makes an impossible deadline visible. Review calendar permissions before connecting actual accounts.",
    "alternative": "For a small number of daily tasks, compare the revised schedule with moving blocks manually on a calendar. Assess whether the automated plan saves enough adjustment time.",
    "sourceUrl": "https://www.usemotion.com/features/ai-task-manager"
  },
  {
    "slug": "scispace",
    "heading": "Can a literature search distinguish a directly relevant study from a near match?",
    "fit": "Try SciSpace when a narrow research question has many superficially related publications. Prepare inclusion criteria before searching.",
    "trial": "Choose a public research question about how light affects seed germination. Specify the plant species, measured outcome and study type. Run a search and select five results, including one that appears to miss a criterion. Read the accessible abstracts or papers.",
    "criteria": "Build a small screening table with title, species, measured outcome and reason for inclusion. Verify every extracted detail against the source. Mark inaccessible papers separately rather than guessing. Check whether search or agent usage affects the chosen account allowance.",
    "alternative": "If a review needs reproducible and comprehensive coverage, compare with a documented search in subject databases and independent manual screening.",
    "sourceUrl": "https://scispace.com/literature-review"
  },
  {
    "slug": "fathom",
    "heading": "Can a meeting summary distinguish a proposal from an agreed decision?",
    "fit": "Consider Fathom when you want searchable meeting material and summaries for follow-up. Use a mock call with informed participants rather than customer recordings.",
    "trial": "With a consenting colleague, hold a short fictional planning call. Propose Tuesday, reject it, agree on Thursday and assign one task to a named participant. Review the available summary and transcript after the call.",
    "criteria": "Verify that the final date and owner are correct, that the rejected option is not presented as an agreement and that the relevant transcript passage can be found. Check which summary options are available on the account and who can access the recording.",
    "alternative": "For brief meetings with straightforward decisions, compare with a shared action log that the participants approve before leaving.",
    "sourceUrl": "https://help.fathom.video/en/articles/5290881"
  },
  {
    "slug": "krisp",
    "heading": "Can transcription remain intelligible when background noise is present?",
    "fit": "Consider Krisp for calls where speech clarity is more important than a studio-quality recording. Confirm that the target device and meeting application are supported.",
    "trial": "Create a consenting practice call with a short script of fictional names, numbers and directions. Read it once in a quiet room and once with a fan running, at a comfortable volume. Compare available noise suppression and transcription settings using the same microphone.",
    "criteria": "Count substitutions and missed words against the script, especially numbers and names. Ask the other participant whether both versions are comfortably audible. Check recording consent, device processing and cloud storage for the enabled features.",
    "alternative": "If microphone placement or room noise is the main issue, compare with moving closer to the microphone or using a quieter room before paying for a processing tool.",
    "sourceUrl": "https://help.krisp.ai/hc/en-us/articles/8214720684956-AI-Meeting-Assistant-overview"
  },
  {
    "slug": "tldv",
    "heading": "Will the notes cover a decision made near the end of a meeting?",
    "fit": "Try tl;dv when you need to revisit discussion across meetings, and verify whether the selected plan covers the full conversation.",
    "trial": "Arrange a consenting fictional planning session longer than ten minutes. Make an initial proposal near the start and a different final decision after minute ten. Compare the automatic notes with the transcript and save a manual timestamp for the later decision where available.",
    "criteria": "Check whether the final decision is captured or only recoverable from the transcript. Note which plan limits affect coverage and retrieval, and check archival, deletion and download windows before using it for records you must retain.",
    "alternative": "For an occasional longer meeting, compare with manually timestamped minutes saved in an approved shared location.",
    "sourceUrl": "https://support.tldv.io/en/articles/8919450-what-are-the-limits-of-the-free-plan"
  },
  {
    "slug": "adobe-podcast",
    "heading": "Does speech enhancement improve clarity without changing the delivery?",
    "fit": "Use Adobe Podcast for a spoken-word recording with room echo or background noise, keeping a copy of the original audio.",
    "trial": "Record your own 40-second voice passage containing quiet words, a proper name and two deliberately emphasized phrases. Process it with Enhance Speech and listen to the original and result at similar playback levels.",
    "criteria": "Check intelligibility and compare consonants, pauses and emphasis. Reject processing that appears to alter words or introduces distracting artifacts. Confirm the selected plan's enhancement and download controls.",
    "alternative": "When speech is already clear, compare with a modest equalization and noise-reduction pass in an audio editor.",
    "sourceUrl": "https://podcast.adobe.com/en/features"
  },
  {
    "slug": "audo-ai",
    "heading": "Can loudness balancing make a two-level voice recording easier to follow?",
    "fit": "Try Audo when an independently recorded spoken passage has noticeable volume changes between sections. Use personal test audio and avoid uploading private conversation.",
    "trial": "Read a fictional notice in two parts, deliberately changing microphone distance between them. Save the raw file, then use the available loudness or enhancement controls on a short excerpt. Check the full-file processing estimate before spending credits.",
    "criteria": "Listen for consistency at a fixed playback volume, clipping, distracting jumps and unnatural artifacts. Confirm that the softer part is understandable and that the complete output preserves the original wording.",
    "alternative": "For regular recordings from a known microphone setup, compare with matching clip gain and a repeatable limiter preset in an offline audio editor.",
    "sourceUrl": "https://audo.ai/about"
  },
  {
    "slug": "cleanvoice-ai",
    "heading": "Can automatic filler removal preserve a useful pause?",
    "fit": "Try Cleanvoice for an owned speech recording with distracting hesitations, while keeping expressive pauses intact.",
    "trial": "Record a short fictional interview answer that includes two filler sounds, a pause before an important phrase and an intentionally repeated word. Run the available filler or pause removal and keep the unedited recording beside the result.",
    "criteria": "Compare the edit at each hesitation. Verify that the deliberate pause and repeated word still serve their purpose, the cut sounds natural and no meaningful words disappeared. Review export and usage allowance.",
    "alternative": "When a recording contains emotional delivery or nuanced silence, compare with manually marking each edit and listening through the joins.",
    "sourceUrl": "https://cleanvoice.ai/"
  },
  {
    "slug": "clipchamp",
    "heading": "Can a simple captioned video meet the delivery requirements?",
    "fit": "Consider Clipchamp for assembling original clips into a straightforward video with readable captions and a defined export target.",
    "trial": "Record three short clips explaining a fictional museum exhibit. Assemble them in order, add a heading and captions, and export in the resolution needed for your intended use. Use your own footage and avoid premium stock for the initial test.",
    "criteria": "Play the exported file outside the editor. Check the caption timing, the spelling of the exhibit name, audio continuity, resolution and any watermark. Check which plan entitlements were required.",
    "alternative": "For a longer project with extensive color or sound work, compare the same editing sequence with a desktop timeline editor before moving all media.",
    "sourceUrl": "https://clipchamp.com/en/pricing/"
  },
  {
    "slug": "kapwing",
    "heading": "Can a horizontal tutorial become a vertical video without losing important text?",
    "fit": "Try Kapwing when a video must be adapted to a different viewing format and the original has on-screen instructions.",
    "trial": "Capture an original short screen tutorial with a fictional interface. Place a key label at each horizontal edge. Resize the video to a vertical layout and add captions, adjusting the framing to keep necessary interface details visible.",
    "criteria": "Watch the export on a phone-sized display. Check whether edge labels survive cropping, captions obscure any controls, and the selected workspace allows the required resolution and export duration. Inspect access settings before collaborating.",
    "alternative": "If automatic resizing removes essential screen details, compare with arranging the original view and enlarged callouts in a manually designed vertical layout.",
    "sourceUrl": "https://www.kapwing.com/video-editor"
  },
  {
    "slug": "opusclip",
    "heading": "Can an automatically selected short clip retain the condition attached to a statement?",
    "fit": "Consider OpusClip for repurposing a longer recording when you own the material and can review each proposed cut.",
    "trial": "Record an original three-minute fictional presentation that states a recommendation and immediately explains when it does not apply. Generate short clips where available, then compare each relevant clip with the surrounding source recording.",
    "criteria": "Check that the recommendation still includes its exception, captions match the audio and the crop keeps the speaker or demonstration visible. Reject misleading cuts regardless of predicted engagement. Confirm editing and export access before relying on the workflow.",
    "alternative": "For explanations with important qualifications, compare with manually selecting one complete question-and-answer segment and writing a caption that describes its scope.",
    "sourceUrl": "https://www.opus.pro/pricing"
  },
  {
    "slug": "removal-ai",
    "heading": "Can background removal preserve thin edges in a transparent PNG?",
    "fit": "Try Removal.AI on a photo when the exported transparency matters more than a decorative background. Keep the original and use a non-sensitive photograph you took.",
    "trial": "Photograph a small houseplant against a contrasting wall, with several narrow stems and spaces between leaves. Remove the background, download an available PNG and place it on both dark and light solid canvases in an image editor.",
    "criteria": "Look for clipped stems, opaque gaps, fringe colors and visible halos. Confirm actual pixel dimensions and alpha transparency, not only the on-site preview. Obtain clarification of applicable commercial-use terms before publishing.",
    "alternative": "For a subject with fine translucent detail, compare with a manual mask using a zoomed edge view and estimate touch-up time.",
    "sourceUrl": "https://removal.ai/faq/"
  },
  {
    "slug": "pixelcut",
    "heading": "Can a generated product setting leave the product itself unchanged?",
    "fit": "Consider Pixelcut if you need varied settings for photographs of a real object. Use an unbranded item you own for the first experiment.",
    "trial": "Photograph an ordinary ceramic mug with a distinctive pattern and a small chip. Make two alternative product-photo backgrounds using the available tools, one on a tabletop and another in a simple studio setting.",
    "criteria": "Check that the pattern, chip, handle and relative dimensions match the original. Reject generated details that misrepresent the item. Compare perceived lighting, output size and credits required for a repeatable set of images.",
    "alternative": "If accuracy takes priority over scene variety, compare with photographing the item on a real backdrop using consistent lighting and a fixed camera position.",
    "sourceUrl": "https://www.pixelcut.ai/about-us"
  },
  {
    "slug": "adobe-express",
    "heading": "Can a short campaign keep its visual identity across two formats?",
    "fit": "Try Adobe Express for a small set of related designs that need consistent typography and a clear message. Use only assets you own or are licensed to use.",
    "trial": "Create a fictional community workshop announcement from an available template with a simple color palette and exact registration instructions. Adapt it to a portrait poster and a square social image, using the available editing or resizing features.",
    "criteria": "Inspect both files at intended display size. Confirm color consistency, text hierarchy, registration information and safe margins. Note any template elements or format changes that require a different plan or asset license.",
    "alternative": "When a campaign already has a detailed brand system, compare with reusable master layouts in your existing design application.",
    "sourceUrl": "https://www.adobe.com/express"
  },
  {
    "slug": "prezi",
    "heading": "Can an interactive presentation make a topic hierarchy easy to follow?",
    "fit": "Consider Prezi when an overview and its subtopics are easier to explain spatially than in a strictly linear deck. Use fictional content and check visibility before publishing.",
    "trial": "Prepare a short outline about a fictional community garden with an overview, three distinct areas and one shared rule. Create a draft presentation with the available AI tools, then arrange the sequence to explain each area and return to the overview.",
    "criteria": "Ask a viewer to identify how each topic relates to the whole. Check whether transitions distract from the explanation, labels stay readable and the intended delivery mode works. Review visibility, credit consumption and export permissions before sharing.",
    "alternative": "If the audience needs a printable handout or a direct sequence of steps, compare with a conventional slide deck or labeled diagram.",
    "sourceUrl": "https://support.prezi.com/hc/en-us/articles/35653601291543-How-do-Prezi-AI-credits-work"
  },
  {
    "slug": "reclaim-ai",
    "heading": "Can flexible habits coexist with protected focus time and meeting buffers?",
    "fit": "Try Reclaim for recurring routines that compete with busy calendar periods. First use an empty test calendar rather than granting access to real work events.",
    "trial": "Create a fictional workweek with two recurring routines, a desired focus block and consecutive mock meetings. Set boundaries for the routines and a buffer preference where available, then examine the proposed weekly layout.",
    "criteria": "Verify that routines stay within their specified availability, that fixed meetings are unchanged and that the focus block remains useful. Make one mock day fully booked to see how unmet goals appear. Check account scheduling horizon and calendar sharing settings.",
    "alternative": "For a predictable weekly routine, compare with recurring calendar events and manually reserved buffers before automating calendar access.",
    "sourceUrl": "https://reclaim.ai/"
  },
  {
    "slug": "trevor-ai",
    "heading": "Do suggested task durations improve a realistic daily time budget?",
    "fit": "Try Trevor for turning an unstructured personal task list into time blocks. Use a dummy calendar with no invitations or real commitments.",
    "trial": "Enter five fictional tasks with different complexity, such as reading a short manual, organizing 12 files and drafting a 100-word message. Compare available duration predictions with your own estimates, then manually adjust two tasks and schedule them in a practice day.",
    "criteria": "Calculate how much of the day each plan reserves and whether the adjusted blocks stay synchronized with calendar entries. Compare actual completion durations for the simple tasks, and check which scheduling functions your account supports.",
    "alternative": "If your tasks have predictable lengths or must remain offline, compare with a paper planner or a locally maintained time-block template.",
    "sourceUrl": "https://docs.trevorai.com/"
  },
  {
    "slug": "scholarcy",
    "heading": "Does a structured summary retain the authors' limitations?",
    "fit": "Consider Scholarcy when you need a first-pass reading aid for a paper you are permitted to upload. Keep the original methods and discussion sections available.",
    "trial": "Choose an open-access paper with an explicit limitations paragraph in a non-sensitive topic such as materials testing. Record the research objective, one result and two limitations in your own notes, then create and read the available summary cards.",
    "criteria": "Locate each summarized finding in the source and check whether conditions and limitations are retained. Note omitted or overstated details and use the original text for any quotation or citation. Review library and export access.",
    "alternative": "For a paper central to a formal review, compare with a manual reading sheet that documents methods, evidence quality and limitations independently.",
    "sourceUrl": "https://www.scholarcy.com/article-summarizer"
  },
  {
    "slug": "explainpaper",
    "heading": "Can a plain-language explanation preserve the technical meaning of a highlighted term?",
    "fit": "Try Explainpaper when a specific passage is difficult to understand, rather than substituting a summary for the full publication. Use a public paper whose upload terms permit this use.",
    "trial": "Choose a passage about measurement uncertainty in an open-access physics or engineering article. Highlight the term and its surrounding sentence, request an explanation and ask for a simple example. Compare the response with the paper's own definition.",
    "criteria": "Check that the explanation distinguishes the measured quantity from its uncertainty and respects the units and assumptions in the text. Verify the example independently and mark any extra claims that the paper does not support. Avoid confidential drafts while data terms are unresolved.",
    "alternative": "If the topic requires precise notation, compare with a textbook definition and work through an elementary example before returning to the article.",
    "sourceUrl": "https://www.explainpaper.com/"
  },
  {
    "slug": "humata",
    "heading": "Can document answers identify which revision contains an instruction?",
    "fit": "Try Humata when readers need to locate a rule in a known document collection. Start with deliberately fictional files and a separate test workspace.",
    "trial": "Make two short mock equipment-loan handbooks, labeled version A and version B, with different borrowing periods and distinct effective dates. Upload them and ask for the rule as of a specified date, requesting the matching filename and supporting page.",
    "criteria": "Open the referenced page and verify both the date and period. Check whether the answer distinguishes the two revisions and whether a question without a date reveals the ambiguity. Review workspace permissions and file deletion before using actual policies.",
    "alternative": "For frequently updated authoritative policies, compare with maintaining a single version-controlled reference document and linking readers directly to the relevant section.",
    "sourceUrl": "https://docs.humata.ai/guides/humata-api/how-to-ask"
  },
  {
    "slug": "activepieces",
    "heading": "Will a draft update wait for explicit human approval?",
    "fit": "Consider Activepieces when an agent should prepare a change but a person must decide whether it happens. Use a sandbox with no connection to real accounts or production records.",
    "trial": "Build a practice workflow that proposes a category change for one synthetic inventory row. Limit the agent to a test table, configure an approval gate before any write, and run one approved case and one rejected case. Inspect the mock record before and after each decision.",
    "criteria": "Confirm that the row remains unchanged while approval is pending and after rejection, and that only the intended test row changes after approval. Inspect permissions, action history and usage costs. Keep external messages and live integrations disconnected.",
    "alternative": "For a recurring rule with no need for generative judgment, compare with a deterministic rule that creates a review queue and requires a manual confirmation.",
    "sourceUrl": "https://www.activepieces.com/product/ai-agent-builder"
  },
  {
    "slug": "gumloop",
    "heading": "Can a reusable agent handle differently structured input without requesting extra access?",
    "fit": "Consider Gumloop when a repeatable information task spans more than one source format. Test with a restricted sandbox and non-sensitive inputs, especially if using a self-serve account.",
    "trial": "Prepare two fictional project updates containing the same three fields, one as a short paragraph and one as a small table. Configure an available agent or skill to return the fields in a common structure, without permission to send messages or change source records.",
    "criteria": "Compare field values and missing-data handling across the two runs. Check the execution trace for unexpected connector calls and record usage costs. Verify the selected account's data terms and tool permissions before introducing work material.",
    "alternative": "If the input structure is predictable, compare the exercise with a simple parsing rule and schema validator that do not need external model calls.",
    "sourceUrl": "https://www.gumloop.com/"
  },
  {
    "slug": "relevance-ai",
    "heading": "Can two specialist agents hand off a result without losing its evidence?",
    "fit": "Try Relevance AI for a multi-step business task that needs a traceable intermediate result. Use fictional organizations and an isolated environment with outbound actions disabled.",
    "trial": "Give one test agent a small invented supplier table and ask it to produce a list of suppliers meeting two explicit conditions. Give a second stage the results to prepare a decision brief, including the reason for each inclusion. Include one record with an unknown condition.",
    "criteria": "Compare both stages with your own classification. Check that the unknown condition remains unresolved, excluded suppliers do not reappear in the brief, and the intermediate record can be traced. Review available approval, logging and usage controls.",
    "alternative": "For stable qualification rules, compare with a filtered spreadsheet and a fixed report template that can be audited without an agent handoff.",
    "sourceUrl": "https://relevanceai.com/"
  },
  {
    "slug": "meetgeek",
    "heading": "Can a searchable transcript recover an exact reference mentioned only once?",
    "fit": "Try MeetGeek when an important detail is easy to miss while taking notes. Use a consented practice recording without customer names or account information.",
    "trial": "Stage a short planning call where participants mention an invented asset identifier once, describe its location earlier and discuss an unrelated item with a similar name. After the call, search the transcript for the identifier and inspect the surrounding passage and available notes.",
    "criteria": "Verify the spelling of the identifier, the associated location and whether the search result points to the correct speaker or timestamp. Check access and retention settings for the recording, and estimate the plan allowance needed for the intended meeting frequency.",
    "alternative": "When only a few precise references matter, compare with copying those references into a shared, participant-verified note during the call.",
    "sourceUrl": "https://meetgeek.ai/"
  },
  {
    "slug": "sembly-ai",
    "heading": "Can meeting task extraction leave an unassigned action visibly unresolved?",
    "fit": "Consider Sembly Notes when a discussion may produce action items that need to be reviewed after the meeting. Check recording consent and the selected plan's capture and upload allowances.",
    "trial": "Stage a consented fictional conversation with a named owner for one task, another task needing a volunteer, and an informal suggestion that no one agrees to undertake. Review its available task list and ask one question about that meeting.",
    "criteria": "Check that the assigned task retains its owner, that the volunteer task is not given an invented owner, and that the informal suggestion is not treated as a commitment. Compare each item with the transcript and check the meeting history access period.",
    "alternative": "If task ownership is crucial, compare with an explicit action register that participants complete and confirm together rather than accepting automatically inferred assignments.",
    "sourceUrl": "https://help.sembly.ai/en/articles/87-free-plan-conditions-for-notes"
  },
  {
    "slug": "avoma",
    "heading": "Can an automated follow-up email avoid promising something that was only requested?",
    "fit": "Try Avoma for reviewing a draft follow-up to a customer-style conversation. Use a mock meeting with consenting participants and keep real CRM and outbound email disconnected.",
    "trial": "Hold a fictional product demonstration in which a participant asks for a feature by Monday, the presenter only agrees to investigate it, and both confirm a separate follow-up call. Review any generated follow-up draft and meeting notes without sending or syncing anything.",
    "criteria": "Check that the draft records the confirmed call, distinguishes the feature request from an actual promise and does not invent a price, delivery date or purchase commitment. Verify who can view recordings and which recorder and draft features the account offers.",
    "alternative": "For conversations with contractual or customer commitments, compare with a human-written recap checked against the transcript and approved before sending.",
    "sourceUrl": "https://www.avoma.com/ai-meeting-assistant"
  },
  {
    "slug": "hyperwrite",
    "heading": "Can predictive writing continue a draft without adding unsupported product details?",
    "fit": "Consider HyperWrite when the challenge is moving from a short outline to usable prose. Work with an original fictional brief rather than sensitive documents or someone else's unpublished text.",
    "trial": "Create a three-point outline for an invented desk lamp, listing only its color, switch location and cord length. Write the first sentence yourself and review the available predictive completions for the next sentences. Accept or reject suggestions one at a time.",
    "criteria": "Count accepted words that preserve the three facts and unsupported additions such as warranty, energy savings or materials. Measure editing time against writing the paragraph directly. Check extension access and account data terms before using real drafts.",
    "alternative": "When the facts must be tightly constrained, compare with drafting each sentence from a fact sheet and asking for feedback only after the full draft is written.",
    "sourceUrl": "https://www.hyperwriteai.com/"
  },
  {
    "slug": "vidu",
    "heading": "Can reference-guided video keep two objects distinct during an interaction?",
    "fit": "Try Vidu for a short original visual concept where two objects must remain distinguishable. Use your own reference images and avoid real people, protected characters or trademarked imagery.",
    "trial": "Draw two simple original paper shapes, a blue triangle and a yellow circle. Use an available reference-guided or image-to-video mode to animate the triangle sliding past the circle, with the circle staying fixed. Keep the scene silent and generate a short preview if access permits.",
    "criteria": "Inspect the beginning, middle and end for shape, color and position stability. Reject merged objects, unwanted camera changes or extra objects. Record the model, settings, required credits and export watermark or rights restrictions.",
    "alternative": "If exact shape and timing are essential, compare with a two-layer keyframe animation in a conventional editor.",
    "sourceUrl": "https://www.vidu.com/ai-video-generator"
  },
  {
    "slug": "invideo-ai",
    "heading": "Can a generated explainer follow a supplied visual sequence and avoid unsupported footage?",
    "fit": "Consider invideo for drafting a short video from a structured original brief. Start with a fictional project and explicitly request no background music or copyrighted clips.",
    "trial": "Prepare a silent three-scene storyboard for organizing craft supplies: show labeled empty boxes, group the items, then show the completed shelf. Include only three original on-screen captions and provide your own reference images. Request a preview and revise one scene where available.",
    "criteria": "Confirm the intended scene order, that the labels remain legible, and that no unrelated footage or unrequested audio was introduced. Check whether you can correct a particular scene and verify the usage allowance and asset rights before export.",
    "alternative": "When a tutorial depends on exact real footage, compare with filming the three steps yourself and assembling them using a simple timeline.",
    "sourceUrl": "https://invideo.io/make/ai-video-generator/"
  },
  {
    "slug": "d-id",
    "heading": "Can a digital presenter read a short script with accurate names and numbers?",
    "fit": "Try D-ID with a licensed stock avatar or your own explicitly authorized likeness when you need a virtual spoken presenter. Avoid imitating someone else or implying an actual endorsement.",
    "trial": "Write a 25-second fictional announcement with an invented place name, a reference number and two different times. Use an eligible presenter and voice from the service, generate a preview and listen alongside the written script. Do not publish the practice output.",
    "criteria": "Check every name, number and time, and inspect mouth movement, pacing and any unintended word changes. Verify access, watermark and plan-specific rights for the chosen face and voice before considering distribution.",
    "alternative": "If a script needs uncommon names or careful delivery, compare with recording a consenting human narrator and editing the timing manually.",
    "sourceUrl": "https://www.d-id.com/creative-reality-studio/"
  },
  {
    "slug": "coda-ai",
    "heading": "Can an AI column respond to a changed record without confusing neighboring rows?",
    "fit": "Consider Coda AI for repetitive text tasks that use information already present in a table. Start with an empty test doc containing invented records and no connected company data.",
    "trial": "Create a table with three fictional workshop listings, each with its own room, capacity and registration status. Configure an available AI column to draft a one-sentence notice using only that row. Change the capacity of one row and refresh the affected output as supported.",
    "criteria": "Verify each notice against its own row, including the changed capacity. Check that no other row's details appear and that missing fields are not invented. Review doc access, refresh behavior and account credits before applying the pattern at scale.",
    "alternative": "If each notice follows a fixed pattern, compare with a formula-based text column that produces exactly the specified fields and updates deterministically.",
    "sourceUrl": "https://help.coda.io/hc/en-us/articles/39555802361613-Coda-AI-features"
  },
  {
    "slug": "suno",
    "heading": "Does your intended song project fit the generation, download and rights allowances?",
    "fit": "Consider Suno for an original song concept using lyrics you wrote and a general musical brief. Decide whether you need a private experiment or an eligible commercial deliverable before choosing a tier.",
    "trial": "Write a short original lyric about a fictional journey, without references to existing songs, artists or voices. Outline two intended uses on paper, then check the account's generation and export limits and whether those uses are permitted. If you choose to preview your own original project, keep it private until the rights are confirmed.",
    "criteria": "Record generation credits separately from available downloads. Check the license applicable at creation and download, consent and submission-training terms, and whether your intended use permits monetization. A preview or subscription alone is not proof of commercial eligibility.",
    "alternative": "If precise editing and a clear rights chain are essential, compare with writing and recording your own original song in an editor before committing to a subscription.",
    "sourceUrl": "https://suno.com/"
  },
  {
    "slug": "udio",
    "heading": "Is an in-service song preview enough for your delivery workflow?",
    "fit": "Consider Udio for experimenting with original musical ideas inside the service, where an exported production asset is not essential. Check current official help for download availability before paying.",
    "trial": "Prepare a fictional project brief for an original, non-imitation instrumental concept and a checklist of required deliverables. Review the creation, variation and extension controls, then compare the available export controls with the checklist. Do not attempt to bypass unavailable export features.",
    "criteria": "Distinguish in-service generation from permission and practical ability to download audio, video or stems. The dated official help audit reports disabled downloads; reconfirm this and the relevant rights before purchase. Note any unanswered privacy or commercial-use questions.",
    "alternative": "For a deliverable that requires editable local files, compare an original composition workflow where you control the source project and export format.",
    "sourceUrl": "https://help.udio.com/en/articles/10716509-explore-the-udio-interface"
  },
  {
    "slug": "meta-ai",
    "heading": "Can a general assistant preserve the constraints of an everyday task?",
    "fit": "Try Meta AI for low-sensitivity everyday questions when it is offered in your region and preferred app. Do not assume that all interfaces expose the same features or privacy settings.",
    "trial": "Invent a weekend plan with four locations, a fixed lunch break and a maximum walking time. Ask for a schedule, then change one constraint and ask the assistant to check the revision. Use fictional locations and no real contact details.",
    "criteria": "Check that the updated plan preserves the unchanged requirements, identifies any missing travel time and does not turn assumptions into facts. Confirm feature availability and distinguish ordinary AI interactions from the specific scope of Incognito Chats.",
    "alternative": "For a task requiring verified places, times and sources, use an official timetable or map directly and compare it with the assistant's draft.",
    "sourceUrl": "https://ai.meta.com/meta-ai/assistant/"
  },
  {
    "slug": "asana-ai",
    "heading": "Can a project summary separate blocked tasks from completed work?",
    "fit": "Assess Asana AI when team work is already organized into projects and you need a useful status draft, rather than an automatic declaration that a project is on track.",
    "trial": "In a restricted sample project, add five invented tasks with owners, dates and statuses. Give one open task a dependency that is blocked and another a completed milestone. Request an available smart summary or status draft, then check the results against the project.",
    "criteria": "Verify the dependency, responsible owner and overdue date; check that a completed milestone is not mistaken for completion of the whole project. Confirm plan access and organization permissions before enabling AI workflows or approvals.",
    "alternative": "If a project uses consistent structured fields and only requires a predictable status dashboard, compare a saved project view or rule-based report.",
    "sourceUrl": "https://help.asana.com/s/article/get-started-with-asana-ai"
  },
  {
    "slug": "todoist-assist",
    "heading": "Does task capture preserve deadlines and separate independent actions?",
    "fit": "Try Todoist AI tools if unstructured notes often need to become actionable tasks. Feature availability and session limits may matter more than the size of a task list.",
    "trial": "Create a fictional note containing three different actions, one explicit due date and a reminder with no specified date. Use an available task-capture feature to propose tasks in a practice project; review them before saving. If available, try a natural-language filter for that practice project.",
    "criteria": "Check for duplicated or missing tasks, correct date interpretation, and whether the undated action stays undated. Compare the generated filter with a manually constructed view and note any feature-specific limits.",
    "alternative": "If your own notes routinely follow a template, compare ordinary task entry and saved filters without AI.",
    "sourceUrl": "https://www.todoist.com/ai-tools"
  },
  {
    "slug": "aiva",
    "heading": "Which composition and editing exports are actually available on your plan?",
    "fit": "Consider AIVA for planning an original instrumental project where editable music data could matter as much as rendered audio. Upload no reference material unless you can license it under the provider's terms.",
    "trial": "Define a fictional original cue with a target duration, intended use and desired editable export format. Review the available style and editing controls and plan-specific format list without uploading any reference track. If evaluating a permitted original project yourself, keep a copy of its provenance and check whether it can be edited.",
    "criteria": "Check format availability, download limits, attribution and allowed distribution against the intended use. Review the Upload Influence license before supplying any material; a contractual rights assignment is not a guarantee of copyright protection.",
    "alternative": "If you need to retain complete control of note-level source files without an upload license, compare composing your own original cue directly in a notation or MIDI editor.",
    "sourceUrl": "https://www.aiva.ai/"
  },
  {
    "slug": "mubert",
    "heading": "Does a background cue license cover the finished project you intend to distribute?",
    "fit": "Consider Mubert Render when planning original background music for a defined media project. First distinguish a personal non-monetized project, a monetized channel, a client deliverable and standalone music distribution.",
    "trial": "Create a mock project sheet for a one-minute fictional nature explainer, with a specified duration and distribution channel. Review generation and download allowances, then compare the applicable licensing category with a second hypothetical client-owned project. No actual publication is needed for this evaluation.",
    "criteria": "Check that the intended media and ownership are within the plan, whether attribution applies, and what happens to an eligible project after subscription expiry. Do not assume standalone distribution or Content ID registration is allowed.",
    "alternative": "If the project requires standalone music distribution or broader reusable rights, compare commissioning or creating an original cue under an agreement that explicitly covers those uses.",
    "sourceUrl": "https://mubert.com/render/faq"
  },
  {
    "slug": "soundraw",
    "heading": "Is the intended use background scoring or distribution of a modified original song?",
    "fit": "Assess SOUNDRAW by the actual publication model: eligible background scoring and distribution of sufficiently modified songs have different requirements. A preview does not establish download or publication rights.",
    "trial": "Make two hypothetical project briefs: a fictional tutorial requiring background scoring and an original songwriter's release requiring an editable production workflow. Compare the official Creator and Artist license scopes, modification requirements and any subscription-dependent conditions before selecting a plan.",
    "criteria": "Check the precisely permitted media, modification and distribution requirements, ongoing subscription obligations and Content ID restrictions. Verify the final project type rather than relying on a generic royalty-free description.",
    "alternative": "If you need rights outside the offered license, use an original composition you control or arrange a project-specific license instead of assuming a background subscription covers the release.",
    "sourceUrl": "https://soundraw.io/license"
  },
  {
    "slug": "reflect",
    "heading": "Can a note answer be traced to the right local Markdown sources?",
    "fit": "Consider Reflect Open if local Markdown and backlinks suit your note-taking habits. Its optional AI and separate provider billing need to be evaluated independently from the notes themselves.",
    "trial": "Create three fictional linked notes: a workshop agenda, a conflicting old agenda and a private practice note. Check the backlinks and Markdown files, then if you enable AI in the test vault, ask which agenda is current and inspect the cited source notes.",
    "criteria": "Confirm that the cited passage supports the answer and that the private note is excluded from AI note access as described for your version. Review sync and backup separately, and check key billing and provider data handling before storing sensitive notes.",
    "alternative": "If search and backlinks are sufficient, compare the same local Markdown workflow without enabling AI or connected synchronization.",
    "sourceUrl": "https://reflect.app/blog/reflect-open"
  },
  {
    "slug": "superhuman-email-assistant",
    "heading": "Can inbox prioritization distinguish an urgent request from an informational message?",
    "fit": "Try the dedicated Superhuman Email Assistant only with an eligible Gmail or Outlook test account when inbox triage and reviewed reply drafts are the priority. Keep permissions restricted to what the test needs.",
    "trial": "Prepare a test inbox with six invented messages: a deadline, an overdue reply, a newsletter, a closed conversation and two ordinary updates. Review proposed labels, priorities and follow-up reminders, and inspect a draft without sending it.",
    "criteria": "Check the deadline and recipient, make sure closed conversations do not become unnecessary reminders, and ensure a draft does not invent a commitment. Review connector scopes and product-specific data terms before connecting a real mailbox.",
    "alternative": "If the main goal is consistent sorting rather than drafting, compare ordinary inbox rules, labels and manual reminders with the same fictional messages.",
    "sourceUrl": "https://superhuman.com/agents/email-assistant"
  }
] as const;

export function getAiProfileGuide(slug: string) {
  return AI_PROFILE_GUIDES.find(guide => guide.slug === slug);
}
