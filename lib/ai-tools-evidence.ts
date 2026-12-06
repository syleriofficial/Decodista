/**
 * Manually reviewed, limited provider statements. Not model benchmarks.
 * Recheck these official sources before changing any feature or plan claim.
 * The site must never silently represent them as live/current provider data.
 */
export const AI_EVIDENCE_CHECKED_ON = "2026-11-21";
export const AI_EVIDENCE_REVIEW_INTERVAL_DAYS = 30;

export type AiToolEvidence = {
  slug: "chatgpt" | "claude" | "gemini" | "perplexity" | "github-copilot"
    | "adobe-firefly" | "canva" | "cursor" | "elevenlabs" | "midjourney" | "notebooklm" | "runway"
    | "bolt" | "gamma" | "lovable" | "replit" | "elicit" | "consensus" | "pika" | "descript" | "leonardo-ai" | "ideogram" | "murf-ai" | "speechify-studio" | "suno" | "udio" | "microsoft-copilot" | "grok" | "deepseek" | "mistral-vibe" | "meta-ai" | "openai-codex" | "claude-code" | "devin-desktop" | "v0" | "kiro" | "grammarly" | "deepl" | "quillbot" | "jasper" | "notion-ai" | "otter-ai" | "fireflies-ai" | "heygen" | "synthesia" | "luma-ai" | "photoroom" | "clickup-brain" | "zapier" | "make-ai-agents" | "n8n" | "dify" | "napkin-ai" | "scite" | "researchrabbit" | "scispace" | "fathom" | "krisp" | "tldv" | "wordtune" | "languagetool" | "prowritingaid" | "adobe-podcast" | "audo-ai" | "cleanvoice-ai" | "clipchamp" | "kapwing" | "opusclip";
  sourceUrl: string;
  sourceLabel: string;
  checkedOn: string;
  findings: readonly string[];
  caveat: string;
};

export const AI_TOOL_EVIDENCE: readonly AiToolEvidence[] = [
  {
    slug: "chatgpt",
    sourceUrl: "https://chatgpt.com/pricing/",
    sourceLabel: "ChatGPT official plans",
    checkedOn: AI_EVIDENCE_CHECKED_ON,
    findings: [
      "The public individual plans include Free, Go, Plus and Pro.",
      "The Free plan lists limits for uploads, image creation, voice and research.",
      "The Go plan describes expanded usage compared with Free.",
    ],
    caveat: "Limits, tools and checkout currencies can differ by plan, region and time.",
  },
  {
    slug: "claude",
    sourceUrl: "https://claude.com/pricing",
    sourceLabel: "Claude official pricing",
    checkedOn: AI_EVIDENCE_CHECKED_ON,
    findings: [
      "The individual pricing page lists Free, Pro, Max and Ultra plans.",
      "Free includes web, desktop and mobile chat, plus Artifacts.",
      "Pro adds features such as Projects and higher usage, subject to limits.",
    ],
    caveat: "Plan feature availability and usage limits may change. Monthly and annual billing are different.",
  },
  {
    slug: "gemini",
    sourceUrl: "https://one.google.com/intl/en_in/about/google-ai-plans/",
    sourceLabel: "Google One AI plan details (India)",
    checkedOn: AI_EVIDENCE_CHECKED_ON,
    findings: [
      "Google lists AI Plus, AI Pro and AI Ultra subscriptions.",
      "The AI plans page describes Gemini-related benefits and Google app integrations.",
      "Storage allowances and AI access differ by plan.",
    ],
    caveat: "Google benefits and local plan totals vary by location and account. Check local checkout.",
  },
  {
    slug: "perplexity",
    sourceUrl: "https://www.perplexity.ai/pro",
    sourceLabel: "Perplexity Pro and Max overview",
    checkedOn: AI_EVIDENCE_CHECKED_ON,
    findings: [
      "Pro and Max are distinct individual subscription tiers.",
      "The Pro page describes deep research, model selection and file/app creation.",
      "Some prominently displayed prices are annual-billing equivalents or promotional offers.",
    ],
    caveat: "Research limits and promotional offers can change. Confirm the actual billing term at checkout.",
  },
  {
    slug: "github-copilot",
    sourceUrl: "https://docs.github.com/en/copilot/get-started/plans",
    sourceLabel: "GitHub Copilot plan documentation",
    checkedOn: AI_EVIDENCE_CHECKED_ON,
    findings: [
      "GitHub describes Copilot Free, Pro, Pro+ and Max individual tiers.",
      "GitHub AI Credits and available models differ between tiers.",
      "Student and organizational plans have different eligibility and controls.",
    ],
    caveat: "Model access and agent allowances are affected by plan, credits, admin policy and region.",
  },

  {
    slug: "adobe-firefly",
    sourceUrl: "https://www.adobe.com/in/products/firefly.html",
    sourceLabel: "Adobe Firefly product features (India)",
    checkedOn: "2026-11-22",
    findings: [
      "Adobe describes text-driven image and video creation as Firefly capabilities.",
      "Its image workflows include AI editing and Generative Fill.",
      "Some premium and partner-model generations consume plan-based generative credits.",
    ],
    caveat: "Model availability, credit consumption, usage rights and promotional entitlements depend on feature, plan and market.",
  },
  {
    slug: "canva",
    sourceUrl: "https://www.canva.com/help/use-magic-design/",
    sourceLabel: "Canva Help: Magic Design",
    checkedOn: "2026-11-22",
    findings: [
      "Magic Design uses a prompt, uploaded images or ideas to generate design suggestions.",
      "Suggested designs can be customized with a user's own photos, video and text.",
      "Canva also offers stock media and AI-generated media for design workflows.",
    ],
    caveat: "Feature access, stock-asset rights and template availability may differ by plan; generated outputs still require human checking.",
  },
  {
    slug: "cursor",
    sourceUrl: "https://cursor.com/docs/agent/overview",
    sourceLabel: "Cursor Docs: Agent overview",
    checkedOn: "2026-11-22",
    findings: [
      "Cursor Agent can inspect a codebase and edit project files.",
      "Its supported tools can search files and run terminal commands.",
      "Agent checkpoints can preserve snapshots before significant edits.",
    ],
    caveat: "Review and test generated changes before deployment; tool permissions, environments and plan limits may vary.",
  },
  {
    slug: "elevenlabs",
    sourceUrl: "https://elevenlabs.io/docs/eleven-creative/quickstart",
    sourceLabel: "ElevenLabs: ElevenCreative quickstart",
    checkedOn: "2026-11-22",
    findings: [
      "ElevenCreative supports text-to-speech and voice-changing workflows.",
      "Its creative tools include sound effects and dubbing workflows.",
      "The documentation describes voice-cloning and Studio narration workflows.",
    ],
    caveat: "Obtain consent for voice use; verify cloning permissions, commercial rights and generation limits for the account.",
  },
  {
    slug: "midjourney",
    sourceUrl: "https://docs.midjourney.com/hc/en-us/articles/32764383466893-Editor",
    sourceLabel: "Midjourney documentation: Editor",
    checkedOn: "2026-11-22",
    findings: [
      "The Midjourney Editor can modify images from a user's gallery.",
      "Its editing tools include regional erasure and broader retexturing workflows.",
      "Layers can be used to add reference imagery to an edit.",
    ],
    caveat: "The Editor's availability, permitted source material, privacy options and output rights require checking the current account terms.",
  },
  {
    slug: "notebooklm",
    sourceUrl: "https://workspace.google.com/intl/en_in/products/gemini-notebook/",
    sourceLabel: "Google Workspace: Gemini Notebook (formerly NotebookLM)",
    checkedOn: "2026-11-22",
    findings: [
      "Google renamed NotebookLM to Gemini Notebook in July 2026.",
      "The product accepts source material such as PDFs, Google Docs and web URLs.",
      "It helps research and learning with source-grounded responses and citations.",
    ],
    caveat: "Supported formats, citation quality, app availability and usage limits may differ by plan and surface; verify against original sources.",
  },
  {
    slug: "runway",
    sourceUrl: "https://help.runwayml.com/hc/en-us/articles/37425232841875-Getting-Started-with-Generative-Video",
    sourceLabel: "Runway Help: Getting Started with Generative Video",
    checkedOn: "2026-11-22",
    findings: [
      "Runway's creative workspace provides text-to-video generation.",
      "Image-to-video lets a supplied image guide a generated scene.",
      "Model choices can differ in generation speed, output behavior and required credits.",
    ],
    caveat: "Available models, credit costs, output restrictions and rights change; check the selected model and account terms.",
  },
  {
    slug: "bolt",
    sourceUrl: "https://support.bolt.new/building/intro-bolt",
    sourceLabel: "Bolt: introduction to building",
    checkedOn: "2026-11-23",
    findings: [
      "Bolt describes building websites, web apps and mobile apps with AI.",
      "The product provides a project editing workflow and publishing through Bolt Cloud.",
      "Deployment access and AI token usage are subject to account limits."
    ],
    caveat: "Hosted app behavior, framework support, token allowances and publishing rights vary by plan and should be checked.",
  },
  {
    slug: "gamma",
    sourceUrl: "https://help.gamma.app/en/articles/7838093-how-do-i-create-a-new-presentation-document-or-webpage-in-gamma",
    sourceLabel: "Gamma Help: create presentations, documents and webpages",
    checkedOn: "2026-11-23",
    findings: [
      "Gamma's creation flow supports presentation, document and webpage formats.",
      "Users can generate a new visual project from a prompt or supplied content.",
      "The editor permits AI-assisted revisions after generation."
    ],
    caveat: "Export format, branding options, AI credits and team permissions depend on the active plan.",
  },
  {
    slug: "lovable",
    sourceUrl: "https://lovable.dev/build/web-app-builder",
    sourceLabel: "Lovable: AI web app builder",
    checkedOn: "2026-11-23",
    findings: [
      "Lovable describes prompt-driven creation of full-stack web applications.",
      "The product supports app databases, logins and hosting capabilities.",
      "It describes integrations for services such as payments and email."
    ],
    caveat: "Generated code needs independent security review; cloud and AI credit charges can be separate from workspace subscription terms.",
  },
  {
    slug: "replit",
    sourceUrl: "https://replit.com/products/agent",
    sourceLabel: "Replit: Agent product overview",
    checkedOn: "2026-11-23",
    findings: [
      "Replit Agent supports building apps and websites from natural-language requirements.",
      "Replit provides a cloud environment to edit and work on app code.",
      "Publishing and deployments are supported within the platform."
    ],
    caveat: "Agent usage, hosting, compute, collaboration and deployment allowances vary by plan and resource use.",
  },
  {
    slug: "elicit",
    sourceUrl: "https://support.elicit.com/en/articles/14757543-getting-started-with-elicit-which-workflow-should-i-use",
    sourceLabel: "Elicit Help: choosing a research workflow",
    checkedOn: "2026-11-30",
    findings: ["The Research Agent can find studies and work with uploaded materials.","Research Reports produce referenced answers to research questions.","The dedicated Systematic Review workflow supports paper selection, screening and extraction on eligible paid tiers."],
    caveat: "Plan usage limits apply; check the selected search sources, screening criteria and extracted values against original papers.",
  },
  {
    slug: "consensus",
    sourceUrl: "https://help.consensus.app/en/articles/9922673-how-consensus-works",
    sourceLabel: "Consensus Help: how the search engine works",
    checkedOn: "2026-11-30",
    findings: ["Search combines semantic and keyword matching for scholarly literature.","AI analysis can compare findings and study characteristics.","Generated syntheses include citations to the underlying studies."],
    caveat: "Search coverage and full-text access vary. Citations and AI summaries do not replace appraisal of study methods or evidence quality.",
  },
  {
    slug: "pika",
    sourceUrl: "https://pika.art/video-studio",
    sourceLabel: "Pika: Video Studio",
    checkedOn: "2026-11-30",
    findings: ["The workspace describes generating video from text or images.","It includes AI-assisted editing tools for existing video.","The provider offers different model options for video creation."],
    caveat: "Model access, generation duration, credits and commercial-use rights vary by plan and workflow; check current terms.",
  },
  {
    slug: "descript",
    sourceUrl: "https://www.descript.com/video-editing",
    sourceLabel: "Descript: AI video editing",
    checkedOn: "2026-11-30",
    findings: ["Uploaded recordings can be transcribed into editable text.","Editing words in the transcript changes the corresponding media.","The editor describes audio cleanup and filler-word removal tools."],
    caveat: "Transcription and automated edits require human review; export allowances, AI credits and privacy settings vary.",
  },
  {
    slug: "leonardo-ai",
    sourceUrl: "https://intercom.help/leonardo-ai/en/articles/11483692-using-omni-models-and-the-inline-editor",
    sourceLabel: "Leonardo.Ai Help: image models and inline editing",
    checkedOn: "2026-11-30",
    findings: ["Supported image models can generate new images and refine existing ones.","Instruction-based editing supports visual changes and text adjustments.","Reference images can guide composition, subject or style, with model-specific limits."],
    caveat: "Not all models support the same reference controls or relaxed generation. Verify image visibility and provider terms before uploading sensitive or licensed material.",
  },
  {
    slug: "ideogram",
    sourceUrl: "https://docs.ideogram.ai/create/create",
    sourceLabel: "Ideogram Docs: create images",
    checkedOn: "2026-11-30",
    findings: ["The Image app generates pictures from written prompts.","Compatible models accept image references for editing and composition.","The documented workflows include posters, targeted inpainting and editable text layers in Studio."],
    caveat: "Text rendering is not guaranteed accurate. Model compatibility, credit consumption, privacy and editing availability vary.",
  },
  {
    slug: "murf-ai",
    sourceUrl: "https://murf.ai/text-to-speech",
    sourceLabel: "Murf: text-to-speech product overview",
    checkedOn: "2026-11-30",
    findings: ["The Studio workflow accepts scripts or pasted text for speech generation.","Users can choose voices and adjust speaking speed and tone.","The provider describes narration for creator, education and business workflows."],
    caveat: "Voice and language availability vary; confirm usage rights and obtain consent for any voice imitation.",
  },
  {
    slug: "speechify-studio",
    sourceUrl: "https://speechify.com/ai-voice-generator/",
    sourceLabel: "Speechify: AI voice generator",
    checkedOn: "2026-11-30",
    findings: ["The creator product offers synthetic speech for voiceovers.","Studio supports adjustments to generated speech.","The provider also describes dubbing as a Studio workflow."],
    caveat: "Studio differs from the read-aloud app. Verify current voice permissions, credit costs and export rights.",
  },
  {
    slug: "suno",
    sourceUrl: "https://suno.com/",
    sourceLabel: "Suno: music creation product overview",
    checkedOn: "2026-11-30",
    findings: ["Songs can be generated from a prompt or lyrics.","The provider describes remix and stem separation workflows.","Suno Studio offers browser-based arrangement and editing on eligible subscriptions."],
    caveat: "Downloads, model availability and usage rights depend on plan and terms. Avoid using protected material without permission.",
  },
  {
    slug: "udio",
    sourceUrl: "https://help.udio.com/en/articles/10716509-explore-the-udio-interface",
    sourceLabel: "Udio Help: interface and song creation",
    checkedOn: "2026-11-30",
    findings: ["The creation workflow begins with a music prompt.","Creation controls allow variations and adjustments.","The platform supports listening to, organizing and sharing tracks."],
    caveat: "Udio's February 2026 partnership notice says audio, video and stem downloads are disabled; verify current export and licensing terms.",
  },
  {
    slug: "microsoft-copilot",
    sourceUrl: "https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365",
    sourceLabel: "Microsoft Support: free Copilot and Microsoft 365 differences",
    checkedOn: "2026-11-30",
    findings: ["Free Copilot supports chat, writing and web-grounded answers.","Eligible Microsoft 365 subscriptions add integrations in desktop productivity apps.","Access and AI allowances differ for subscription owners and shared users."],
    caveat: "Availability varies by region. Consumer training settings are documented at https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls; business data protection terms are separate.",
  },
  {
    slug: "grok",
    sourceUrl: "https://x.ai/news/x-subscription",
    sourceLabel: "SpaceXSI: X Subscription announcement",
    checkedOn: "2026-11-30",
    findings: ["Grok is available via its own apps and within X.","The new bundle pools eligible Grok usage across apps and Cursor.","The plan comparison describes chat, media and coding features with different allowances."],
    caveat: "Legacy subscriptions can continue. Consumer privacy controls differ between Grok and X; see https://x.ai/legal/faq. Verify outputs independently.",
  },
  {
    slug: "deepseek",
    sourceUrl: "https://www.deepseek.com/en/download/",
    sourceLabel: "DeepSeek: official assistant download",
    checkedOn: "2026-11-30",
    findings: ["The official consumer assistant is advertised as free.","The provider offers iOS and Android versions for chat and creative tasks.","The separate Harness desktop product is not the consumer chat app described here."],
    caveat: "The consumer privacy policy at https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html describes collection, processing and storage in China; check privacy and local organizational rules.",
  },
  {
    slug: "mistral-vibe",
    sourceUrl: "https://mistral.ai/products/vibe/",
    sourceLabel: "Mistral: Vibe product and Le Chat transition",
    checkedOn: "2026-11-30",
    findings: ["Le Chat has been renamed Vibe, retaining existing accounts and plans.","The product includes web search and a chat assistant for work.","Vibe for code supports coding through terminal and supported development environments."],
    caveat: "Review https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training for training controls; connectors and code execution require careful permission review.",
  },
  {
    slug: "meta-ai",
    sourceUrl: "https://ai.meta.com/meta-ai/assistant/",
    sourceLabel: "Meta: AI assistant overview",
    checkedOn: "2026-11-30",
    findings: ["Meta AI is available through its website, app and supported Meta services.","The assistant supports questions, image generation and multimodal interactions.","Some compute-intensive features have usage limits."],
    caveat: "Features differ by account and region. Meta's help at https://www.meta.com/help/artificial-intelligence/943942350800511/ describes use of AI interactions to improve AI; check app-specific privacy controls.",
  },
  {
    slug: "openai-codex",
    sourceUrl: "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan",
    sourceLabel: "OpenAI Help: Codex clients and account access",
    checkedOn: "2026-12-05",
    findings: ["Codex offers desktop, command-line, editor and web access.","Local workflows operate on a selected project.","Managed accounts can configure local and cloud access separately."],
    caveat: "Personal data controls and business policies differ. Review repository permissions and validate all generated changes.",
  },
  {
    slug: "claude-code",
    sourceUrl: "https://claude.com/product/claude-code",
    sourceLabel: "Anthropic: Claude Code product",
    checkedOn: "2026-12-05",
    findings: ["Claude Code can work on bugs, tests and software migrations.","Supported clients include terminal, IDE and web.","Users configure permissions and review the agent's work."],
    caveat: "Check command permissions and test outputs. Authentication method determines whether subscription usage or API billing applies.",
  },
  {
    slug: "devin-desktop",
    sourceUrl: "https://windsurf.com/editor",
    sourceLabel: "Cognition: Devin Desktop (Windsurf transition)",
    checkedOn: "2026-12-05",
    findings: ["Devin Desktop is the renamed Windsurf editor.","The product combines the IDE with a multi-agent management workspace.","Existing settings, extensions and work migrate during the update."],
    caveat: "Existing subscription terms can differ from new plans. Review agent access, code and deployment actions.",
  },
  {
    slug: "v0",
    sourceUrl: "https://v0.app/docs",
    sourceLabel: "Vercel: v0 documentation",
    checkedOn: "2026-12-05",
    findings: ["v0 accepts natural-language instructions for web interfaces.","It can connect backend services and work from design references.","Projects can be deployed on Vercel or submitted for review."],
    caveat: "Generated applications still need security review, testing and infrastructure budgeting.",
  },
  {
    slug: "kiro",
    sourceUrl: "https://kiro.dev/ide/",
    sourceLabel: "AWS: Kiro IDE",
    checkedOn: "2026-12-05",
    findings: ["Kiro supports spec-led development workflows.","The IDE is compatible with VS Code extensions and settings.","The product offers agentic coding with model selection."],
    caveat: "AWS recommends Kiro for new users migrating from Q Developer IDE plugins. Existing Q IDE support ends April 30, 2027; AWS Console Q features are unaffected.",
  },
  {
    slug: "grammarly",
    sourceUrl: "https://www.grammarly.com/plans",
    sourceLabel: "Grammarly official product and feature documentation",
    checkedOn: "2026-12-05",
    findings: ["Checks basic writing issues.","Offers sentence rewrites and tone suggestions on eligible plans.","Supports generative writing assistance."],
    caveat: "Review suggestions for meaning and accuracy; check organizational rules before sending sensitive drafts.",
  },
  {
    slug: "deepl",
    sourceUrl: "https://www.deepl.com/en/pro",
    sourceLabel: "DeepL official product and feature documentation",
    checkedOn: "2026-12-05",
    findings: ["Translator supports text and file translation.","Paid tiers have different character and document allowances.","Glossaries and team administration vary by plan."],
    caveat: "Free-service terms prohibit submitting confidential or personal data. Review translations of important documents with a qualified human.",
  },
  {
    slug: "quillbot",
    sourceUrl: "https://quillbot.com/premium",
    sourceLabel: "QuillBot official product and feature documentation",
    checkedOn: "2026-12-05",
    findings: ["Paraphraser offers different rewriting modes.","Grammar checking and summarization are included in the tool suite.","Translation is available as a separate tool within the suite."],
    caveat: "Verify meaning and citations. AI detection is not proof of authorship; follow academic and workplace rules.",
  },
  {
    slug: "jasper",
    sourceUrl: "https://www.jasper.ai/pricing",
    sourceLabel: "Jasper official product and feature documentation",
    checkedOn: "2026-12-05",
    findings: ["Canvas supports marketing content creation.","Brand Voice and knowledge assets guide outputs.","Business includes additional marketing agents and administration."],
    caveat: "Review marketing claims and brand assets before publishing. Do not treat generated copy as independently verified.",
  },
  {
    slug: "notion-ai",
    sourceUrl: "https://www.notion.com/product/ai",
    sourceLabel: "Notion AI official product and feature documentation",
    checkedOn: "2026-12-05",
    findings: ["The workspace offers document generation and database autofill.","Notion AI includes workspace agents and search.","Meeting notes and administration are available with eligible access."],
    caveat: "Check permissions for connected sources and agent actions. AI credits and data retention depend on workspace plan.",
  },
  {
    slug: "otter-ai",
    sourceUrl: "https://otter.ai/pricing",
    sourceLabel: "Otter.ai official product and feature documentation",
    checkedOn: "2026-12-05",
    findings: ["Supports live transcription and speaker identification.","Supports major online meeting services.","AI meeting chat and workflows depend on access."],
    caveat: "Notify participants and obtain necessary consent before recording. Verify speaker names and decisions.",
  },
  {
    slug: "fireflies-ai",
    sourceUrl: "https://fireflies.ai/pricing",
    sourceLabel: "Fireflies.ai official product and feature documentation",
    checkedOn: "2026-12-05",
    findings: ["Transcribes supported online meetings and uploaded recordings.","Offers meeting search and AI summaries.","Paid access includes additional action-item, export and integration features."],
    caveat: "Get recording consent and review access controls, retention and sharing settings before enabling automatic attendance.",
  },
  {
    slug: "heygen",
    sourceUrl: "https://help.heygen.com/en/articles/15125761-heygen-credit-based-pricing-plans-subscriptions-explained",
    sourceLabel: "HeyGen official product and plan documentation",
    checkedOn: "2026-12-05",
    findings: ["Supports stock and custom avatars and script-led video creation.","Offers video translation and voice cloning with plan-dependent access.","Business adds shared workspace features and a common credit pool."],
    caveat: "Use only voices and likenesses you have permission to reproduce; check language support, export limits and credit charges.",
  },
  {
    slug: "synthesia",
    sourceUrl: "https://help.synthesia.io/en/articles/15972650-what-are-synthesia-s-pricing-plans",
    sourceLabel: "Synthesia official product and plan documentation",
    checkedOn: "2026-12-05",
    findings: ["Basic provides access to explore avatars and voices.","Self-serve plans expand video production allowances.","Team includes a shared credit pool and multilingual player; enterprise features depend on contract."],
    caveat: "Check consent for custom avatars, language accuracy and content usage permissions before distributing videos.",
  },
  {
    slug: "luma-ai",
    sourceUrl: "https://lumalabs.ai/pricing",
    sourceLabel: "Luma AI official product and plan documentation",
    checkedOn: "2026-12-05",
    findings: ["Current pricing documents text-to-video, image-to-video and video-to-video workflows.","The creative workspace supports multiple image and video models.","Individual tiers differ in credit allocations and agent usage."],
    caveat: "Review model-specific usage, resolution and commercial rights. Video-to-video processing may cost more than short draft generation.",
  },
  {
    slug: "photoroom",
    sourceUrl: "https://help.photoroom.com/en/articles/6976012-what-are-photoroom-s-plans",
    sourceLabel: "Photoroom official product and plan documentation",
    checkedOn: "2026-12-05",
    findings: ["Provides background removal and AI-generated product scenes.","Offers object removal and other image editing workflows.","Plans differ in credits, exports and batch capabilities."],
    caveat: "Free is for personal, non-commercial use only. Review generated product images for accuracy and confirm rights before using in listings.",
  },
  {
    slug: "clickup-brain",
    sourceUrl: "https://clickup.com/brain",
    sourceLabel: "ClickUp Brain² official product and plan documentation",
    checkedOn: "2026-12-05",
    findings: ["Brain is integrated into the ClickUp workspace.","Eligible plans offer AI model access and pooled credits.","Higher tiers add expanded agent, governance and connected search capabilities."],
    caveat: "Review which workspace data and connected apps the AI can access. Confirm premium model allowances and agent permissions.",
  },
  {
    slug: "zapier",
    sourceUrl: "https://zapier.com/pricing",
    sourceLabel: "Zapier official product and plan documentation",
    checkedOn: "2026-12-05",
    findings: ["Zaps can run automatically on app events or schedules.","The platform offers AI steps and tools for building from an AI assistant.","MCP access and workflow governance features are documented in plan comparisons."],
    caveat: "Review app permissions, approval requirements and task consumption; test workflows on safe sample data before enabling actions.",
  },
  {
    slug: "make-ai-agents",
    sourceUrl: "https://www.make.com/ai-agents",
    sourceLabel: "Make AI Agents official product and plan documentation",
    checkedOn: "2026-12-05",
    findings: ["Agents can operate within visual scenarios alongside automation modules.","Make documents AI Agents access across its plans.","Workflow actions and AI features consume credits according to the selected module and provider."],
    caveat: "Limit agent permissions, test action paths and set spending controls; review external model billing when using your own provider connection.",
  },
  {
    slug: "n8n",
    sourceUrl: "https://docs.n8n.io/",
    sourceLabel: "n8n official documentation",
    checkedOn: "2026-12-06",
    findings: ["Connects applications through configurable workflows.","Supports AI functionality alongside workflow nodes.","Offers cloud and self-hosted deployment options."],
    caveat: "Self-hosting requires infrastructure and maintenance. Review the Sustainable Use License and external model costs before commercial deployment.",
  },
  {
    slug: "dify",
    sourceUrl: "https://dify.ai/dify-cloud",
    sourceLabel: "Dify Cloud official product overview",
    checkedOn: "2026-12-06",
    findings: ["Provides an environment for building AI applications and workflows.","Supports knowledge retrieval and model integrations.","Offers managed workspaces with monitoring and team controls."],
    caveat: "Review model API expenses, knowledge-base limits, permissions and deployment responsibilities before using private documents or production workloads.",
  },
  {
    slug: "napkin-ai",
    sourceUrl: "https://help.napkin.ai/en/articles/15923738-getting-started-with-napkin-ai",
    sourceLabel: "Napkin AI official getting-started documentation",
    checkedOn: "2026-12-06",
    findings: ["Creates visual representations from selected text.","Allows visual styles to be adjusted before exporting.","Documents image, vector, PDF and presentation export options."],
    caveat: "Check generated labels and relationships for accuracy. Free exports carry branding and some formats have export limits.",
  },
  {
    slug: "scite",
    sourceUrl: "https://scite.ai/features",
    sourceLabel: "Scite official features",
    checkedOn: "2026-12-06",
    findings: ["Assistant answers draw on scholarly sources.","Search includes citation statements from articles.","Smart Citation reports provide citation context and classifications."],
    caveat: "Inspect the original citation passage and study design. Supporting or contrasting citations are not independent proof of a claim; full-text access may vary.",
  },
  {
    slug: "researchrabbit",
    sourceUrl: "https://learn.researchrabbit.ai/en/articles/12454456-what-is-researchrabbit-and-how-does-it-use-the-citation-network",
    sourceLabel: "ResearchRabbit official citation network guide",
    checkedOn: "2026-12-06",
    findings: ["Discovers related research using citation networks.","Supports visual exploration and research collections.","Free and premium tiers support literature discovery with differing workflow features."],
    caveat: "Use multiple seed papers and independent database searches to reduce discovery bias. Citation connections do not establish study quality.",
  },
  {
    slug: "scispace",
    sourceUrl: "https://scispace.com/literature-review",
    sourceLabel: "SciSpace official literature review tool",
    checkedOn: "2026-12-06",
    findings: ["Supports literature search and review workflows.","Offers tools for asking questions about PDF papers.","Agent tasks use plan-dependent credits, distinct from other research tools."],
    caveat: "Check source passages, references and extracted data before relying on AI explanations. Review document privacy and Agent credit consumption.",
  },
  {
    slug: "fathom",
    sourceUrl: "https://help.fathom.video/en/articles/5290881",
    sourceLabel: "Fathom official individual plan feature guide",
    checkedOn: "2026-12-06",
    findings: ["Free includes recordings and transcripts.","Advanced summary templates have limited free access.","Paid plans include more advanced AI features and collaboration options."],
    caveat: "Get participant consent and review sharing defaults, retention and integration permissions before recording confidential meetings.",
  },
  {
    slug: "krisp",
    sourceUrl: "https://help.krisp.ai/hc/en-us/articles/8214720684956-AI-Meeting-Assistant-overview",
    sourceLabel: "Krisp official meeting assistant overview",
    checkedOn: "2026-12-06",
    findings: ["Captures and transcribes meetings.","Creates notes and action items from conversations.","Supports real-time noise cancellation on supported devices."],
    caveat: "Check device compatibility, recording consent and data policies. Noise reduction availability varies by device and product.",
  },
  {
    slug: "tldv",
    sourceUrl: "https://support.tldv.io/en/articles/8919450-what-are-the-limits-of-the-free-plan",
    sourceLabel: "tl;dv official free plan limitations",
    checkedOn: "2026-12-06",
    findings: ["Free provides recording and transcription workflows.","Full-meeting AI notes have a limited free allowance.","Paid plans expand AI features and integration capabilities."],
    caveat: "Obtain consent before recording. Review account-level AI allowances, export access, recording retention and sharing settings.",
  },
  {
    slug: "wordtune",
    sourceUrl: "https://support.wordtune.com/en/articles/9024394-wordtune-editor-writing-features",
    sourceLabel: "Wordtune official editor feature guide",
    checkedOn: "2026-12-06",
    findings: ["Suggests rewrites and grammar refinements.","Supports paragraph rewriting and tone adjustments.","Free AI generation has a daily limit."],
    caveat: "Review suggested wording for changes in meaning and factual accuracy. Daily AI limits and regional pricing apply.",
  },
  {
    slug: "languagetool",
    sourceUrl: "https://help.languagetool.org/hc/en-us/articles/39254502438551-What-features-are-available-in-the-new-premium-only-version-of-the-LanguageTool-browser-extension",
    sourceLabel: "LanguageTool official extension and access update",
    checkedOn: "2026-12-06",
    findings: ["Free web tools include grammar checking and limited paraphrasing.","Premium adds more extensive style suggestions and integrations.","The browser extension is Premium-only."],
    caveat: "Free grammar and paraphrasing are web-based; the browser extension requires Premium. Check language-specific coverage and privacy terms.",
  },
  {
    slug: "prowritingaid",
    sourceUrl: "https://help.prowritingaid.com/article/95-what-is-the-difference-between-free-premium-premium-pro",
    sourceLabel: "ProWritingAid official plan feature comparison",
    checkedOn: "2026-12-06",
    findings: ["Free allows editing up to 500 words at a time.","Free includes ten daily Rephrases and three Sparks.","Paid plans expand editing and chapter critique access."],
    caveat: "Review suggested edits against author intent. Full manuscript analysis can require additional story credits.",
  },
  {
    slug: "adobe-podcast",
    sourceUrl: "https://podcast.adobe.com/en/features",
    sourceLabel: "Adobe Podcast official feature comparison",
    checkedOn: "2026-12-06",
    findings: ["Enhance Speech reduces noise and echo in recorded speech.","Studio provides browser-based recording and editing.","Premium expands enhancement controls and download options."],
    caveat: "Listen to enhanced speech for artifacts and changes in clarity. Free and premium processing and export limits differ.",
  },
  {
    slug: "audo-ai",
    sourceUrl: "https://audo.ai/about",
    sourceLabel: "Audo AI official product overview",
    checkedOn: "2026-12-06",
    findings: ["Includes noise removal and speech restoration tools.","Supports transcript-assisted editing and filler word removal.","The current suite uses pay-as-you-go credits instead of a subscription."],
    caveat: "Free processing applies only to short portions of files for many tools. Review output and upload privacy before processing longer recordings.",
  },
  {
    slug: "cleanvoice-ai",
    sourceUrl: "https://cleanvoice.ai/",
    sourceLabel: "Cleanvoice official product overview",
    checkedOn: "2026-12-06",
    findings: ["Removes filler words, mouth sounds and pauses.","Offers background noise reduction and voice enhancement.","Supports podcast transcription and video podcast editing."],
    caveat: "Review automatic cuts for lost context and natural timing. Check upload retention and consent before sharing sensitive recordings.",
  },
  {
    slug: "clipchamp",
    sourceUrl: "https://clipchamp.com/en/pricing/",
    sourceLabel: "Microsoft Clipchamp official pricing and features",
    checkedOn: "2026-12-06",
    findings: ["Personal Free includes automatic subtitles, text-to-speech and silence removal.","Free personal accounts can export qualifying projects at up to 1080p without a watermark.","Premium benefits include higher-resolution exports and premium assets."],
    caveat: "Personal and work accounts have different licenses. Premium assets and 4K personal exports require qualifying access; captions use cloud speech processing.",
  },
  {
    slug: "kapwing",
    sourceUrl: "https://www.kapwing.com/video-editor",
    sourceLabel: "Kapwing official video editor overview",
    checkedOn: "2026-12-06",
    findings: ["Offers timeline and transcript-based editing.","Includes automatic subtitles and AI-assisted repurposing.","Free exports have a watermark; paid plans expand export quality and AI access."],
    caveat: "Check caption accuracy and upload rights. Free exports are watermarked and subject to duration and resolution limits.",
  },
  {
    slug: "opusclip",
    sourceUrl: "https://www.opus.pro/pricing",
    sourceLabel: "OpusClip official feature and plan comparison",
    checkedOn: "2026-12-06",
    findings: ["Free includes automated clipping based on speech, reframing and captions.","Free excludes timeline and text-based editing.","Paid plans expand editing, clip export and publishing features."],
    caveat: "Review selected excerpts for context, caption accuracy and rights. Do not rely on predicted virality as a guarantee of views.",
  },
];

export const AI_TOOL_EVIDENCE_MAP = Object.fromEntries(
  AI_TOOL_EVIDENCE.map((record) => [record.slug, record])
) as Partial<Record<string, AiToolEvidence>>;

export function getAiToolEvidence(slug: string) {
  return AI_TOOL_EVIDENCE_MAP[slug];
}

export function daysSinceEvidenceCheck(date: string, now: Date): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return Number.POSITIVE_INFINITY;
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return Number.POSITIVE_INFINITY;
  return Math.max(0, Math.floor((now.getTime() - parsed.getTime()) / 86_400_000));
}

export function isAiEvidenceFresh(date: string, now: Date): boolean {
  return daysSinceEvidenceCheck(date, now) <= AI_EVIDENCE_REVIEW_INTERVAL_DAYS;
}
