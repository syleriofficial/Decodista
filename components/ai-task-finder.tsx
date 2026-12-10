"use client";

import { useState, type FormEvent } from "react";
import Link from "@/components/app-link";
import { ArrowRight, BookOpen, GitCompareArrows, Search, Sparkles } from "lucide-react";
import { AI_TOOLS, findAiTool } from "@/lib/ai-tools";
import { trackAiToolsInteraction } from "@/lib/ai-tools-interactions";
import { getAiToolEvidence } from "@/lib/ai-tools-evidence";
import { matchSmartFinderTask, type SmartFinderResult } from "@/lib/ai-tools-smart-finder";

type Task = {
  id: string;
  label: string;
  intro: string;
  options: readonly { slug: string; purpose: string }[];
  caution: string;
};

/**
 * Human-curated workflow entry points from the existing source-checked catalog.
 * Order is for illustrating complementary product purposes, NOT an editorial
 * ranking, live scoring system or tested winner.
 */
const TASKS: readonly Task[] = [
  {
    id: "research",
    label: "Research a topic",
    intro: "Explore web sources, supplied documents and scholarly literature.",
    options: [
      { slug: "perplexity", purpose: "Explore web information and follow source links." },
      { slug: "notebooklm", purpose: "Study your own documents and inspect source-linked answers." },
      { slug: "elicit", purpose: "Find academic studies and explore structured literature-review workflows." },
      { slug: "consensus", purpose: "Search scholarly research and inspect cited evidence summaries." },
      { slug: "scite", purpose: "Inspect citation context and scholarly evidence with a research assistant." },
      { slug: "researchrabbit", purpose: "Follow citation networks and collect related research papers." },
      { slug: "scispace", purpose: "Explore literature and ask questions about research PDFs." },
      { slug: "scholarcy", purpose: "Create structured summary flashcards from supplied research documents." },
      { slug: "explainpaper", purpose: "Explain difficult passages and ask follow-up questions while reading research papers." },
      { slug: "humata", purpose: "Ask questions about uploaded documents and inspect page references; check page and answer limits." },
    ],
    caution: "Web citations and source-linked summaries still need verification against the original material.",
  },
  {
    id: "writing",
    label: "Write and edit",
    intro: "Explore general-purpose assistants and specialized writing tools for drafting and improving text.",
    options: [
      { slug: "chatgpt", purpose: "Draft, revise and discuss written work." },
      { slug: "claude", purpose: "Work on drafts and document-heavy writing tasks." },
      { slug: "gemini", purpose: "Explore writing and planning in Google's assistant." },
      { slug: "microsoft-copilot", purpose: "Draft text and explore web-grounded answers in personal Copilot." },
      { slug: "mistral-vibe", purpose: "Draft and revise text in Mistral Vibe, formerly Le Chat." },
      { slug: "grammarly", purpose: "Review grammar, clarity and tone in supported writing apps." },
      { slug: "wordtune", purpose: "Rewrite sentences and refine wording, grammar and tone." },
      { slug: "languagetool", purpose: "Check grammar across supported languages and refine phrasing." },
      { slug: "prowritingaid", purpose: "Refine longer writing and manuscripts using editing reports and AI rephrasing." },
      { slug: "quillbot", purpose: "Revise wording and paraphrase text while reviewing its meaning." },
      { slug: "jasper", purpose: "Draft marketing content with brand-specific context." },
      { slug: "hemingway-editor-plus", purpose: "Review readability and rewrite unclear sentences; distinguish basic editing from the AI trial." },
      { slug: "hyperwrite", purpose: "Draft and revise text with predictive suggestions and source-linked research." },
      { slug: "jenni-ai", purpose: "Draft academic documents and manage citations while checking original sources." },
    ],
    caution: "These are documented product roles, not measured writing-quality scores.",
  },
  {
    id: "coding",
    label: "Build software",
    intro: "Choose a starting point for assistance inside developer workflows.",
    options: [
      { slug: "cursor", purpose: "Explore code and edit files in an AI-focused editor." },
      { slug: "github-copilot", purpose: "Get coding support in supported developer environments." },
      { slug: "openai-codex", purpose: "Delegate repository changes and review generated code and tests." },
      { slug: "claude-code", purpose: "Work on code changes and tests through terminal or supported IDE clients." },
      { slug: "devin-desktop", purpose: "Use the Windsurf-based IDE and manage delegated coding work." },
      { slug: "kiro", purpose: "Plan and implement software using specification-driven workflows." },
    ],
    caution: "Generated code requires testing, review and security checks before release.",
  },
  {
    id: "app-building",
    label: "Build an app",
    intro: "Explore prompt-driven app builders. Deployment options, source-code control and usage billing differ.",
    options: [
      { slug: "lovable", purpose: "Build web apps from prompts, with databases and hosted app features." },
      { slug: "bolt", purpose: "Create websites and web apps and iterate on generated projects." },
      { slug: "replit", purpose: "Use an AI Agent inside an integrated development and deployment workspace." },
      { slug: "v0", purpose: "Build web interfaces and applications with Vercel deployment integration." },
    ],
    caution: "Check generated code, deployment configuration and recurring infrastructure costs before launch.",
  },
  {
    id: "visuals",
    label: "Create visuals",
    intro: "Explore AI-assisted image generation, visual editing and design.",
    options: [
      { slug: "adobe-firefly", purpose: "Create and edit visuals with Adobe's generative tools." },
      { slug: "midjourney", purpose: "Explore visual concepts and generated artwork." },
      { slug: "leonardo-ai", purpose: "Generate images using prompts and references, then refine them with instructions." },
      { slug: "ideogram", purpose: "Explore poster layouts and generated images with text." },
      { slug: "canva", purpose: "Combine design templates and AI-assisted creative tools." },
    ],
    caution: "Check each provider's licensing, plan access and image-use permissions.",
  },
  {
    id: "video",
    label: "Generate video",
    intro: "Explore tools for creating moving-image assets.",
    options: [
      { slug: "runway", purpose: "Try text- or image-led generative video workflows." },
      { slug: "pika", purpose: "Generate short video clips from text or images and explore creative effects." },
      { slug: "luma-ai", purpose: "Generate and refine moving-image assets using supported video models." },
      { slug: "vidu", purpose: "Generate short clips from prompts, stills and visual references." },
      { slug: "invideo-ai", purpose: "Assemble narrated videos from scripts and prompts, then revise them." },
      { slug: "adobe-firefly", purpose: "Explore video generation inside Adobe's creative ecosystem." },
    ],
    caution: "Video credits, supported models and output rights depend on the selected plan.",
  },
  {
    id: "voice",
    label: "Narration and dubbing",
    intro: "Explore speech generation and dubbing platforms with different usage and export allowances.",
    options: [
      { slug: "elevenlabs", purpose: "Explore text-to-speech, voiceover and dubbing workflows." },
      { slug: "murf-ai", purpose: "Generate narration from scripts with voice and pacing controls." },
      { slug: "speechify-studio", purpose: "Create voiceovers and explore dubbing in the separate Studio product." },
    ],
    caution: "Use voices only with the necessary consent and commercial permissions.",
  },
  {
    id: "translation",
    label: "Translate text",
    intro: "Explore text translation and check language and document support.",
    options: [
      { slug: "deepl", purpose: "Translate text and supported files with plan-specific glossary and document allowances." },
      { slug: "quillbot", purpose: "Translate text using the language tools in its writing suite." },
    ],
    caution: "Review translations for meaning. Do not upload confidential or personal data to DeepL Free.",
  },
  {
    id: "meetings",
    label: "Capture meeting notes",
    intro: "Explore meeting transcription, summaries and searchable recordings.",
    options: [
      { slug: "otter-ai", purpose: "Capture meeting transcripts and review AI meeting summaries." },
      { slug: "fireflies-ai", purpose: "Transcribe calls and explore summaries and action items." },
      { slug: "fathom", purpose: "Record conversations and review transcripts and AI meeting summaries." },
      { slug: "krisp", purpose: "Reduce call noise and capture transcripts and meeting notes." },
      { slug: "tldv", purpose: "Review meeting transcripts and explore AI notes and multi-meeting reports." },
      { slug: "notion-ai", purpose: "Explore AI Meeting Notes within an eligible Notion workspace." },
      { slug: "meetgeek", purpose: "Capture and search meeting transcripts and summaries; compare recording and retention limits." },
      { slug: "sembly-ai", purpose: "Capture meeting notes and extract tasks; verify the applicable free recording limits." },
      { slug: "avoma", purpose: "Capture transcripts and notes for customer meetings and evaluate CRM follow-up options." },
    ],
    caution: "Obtain participant consent, check recording rules and verify decisions against the original conversation.",
  },
  {
    id: "productivity",
    label: "Organize workspace",
    intro: "Explore AI-assisted document organization, task planning and workspace automation.",
    options: [
      { slug: "notion-ai", purpose: "Search workspace knowledge, draft documents and explore agent workflows." },
      { slug: "clickup-brain", purpose: "Explore AI-assisted task management and workspace automation in ClickUp." },
      { slug: "motion", purpose: "Schedule tasks around deadlines and calendar events; compare trial and credit terms." },
      { slug: "reclaim-ai", purpose: "Protect focus time, schedule flexible tasks and manage recurring calendar events." },
      { slug: "trevor-ai", purpose: "Plan a day by placing tasks into calendar time slots, with AI duration and scheduling suggestions." },
      { slug: "coda-ai", purpose: "Draft documents, ask questions about workspace content and generate table columns; check Doc Maker access." },
      { slug: "asana-ai", purpose: "Explore project summaries, work priorities and AI-assisted project workflows on eligible plans." },
      { slug: "todoist-assist", purpose: "Capture tasks from natural-language input and email, and create task filters; check the free allowance." },
      { slug: "reflect", purpose: "Search and summarize personal notes using your own AI provider; review separate AI charges." },
      { slug: "superhuman-email-assistant", purpose: "Organize an inbox, prepare drafts and track replies; review permissions and trial terms." },
    ],
    caution: "Review data access, AI credits and agent permissions before connecting workplace sources.",
  },
  {
    id: "avatar-video",
    label: "Create avatar videos",
    intro: "Explore presenter-led videos made from scripts and synthetic avatars.",
    options: [
      { slug: "heygen", purpose: "Create presenter-led videos and explore video translation workflows." },
      { slug: "synthesia", purpose: "Produce avatar-led training and communication videos." },
      { slug: "d-id", purpose: "Create and localize presenter-led videos with permission and suitable licensing." },
    ],
    caution: "Obtain permission for voices and likenesses, verify scripts and check export terms.",
  },
  {
    id: "automation",
    label: "Automate workflows",
    intro: "Connect apps and configure AI-assisted workflows that can run on triggers or schedules.",
    options: [
      { slug: "zapier", purpose: "Connect apps and configure event-triggered workflows with optional AI steps." },
      { slug: "make-ai-agents", purpose: "Combine visual scenarios, app integrations and AI agent steps." },
      { slug: "n8n", purpose: "Connect apps and AI nodes in cloud or self-hosted workflows." },
      { slug: "dify", purpose: "Build AI application workflows with model connections and knowledge retrieval." },
      { slug: "activepieces", purpose: "Connect app actions and configure AI agents with optional human approval." },
      { slug: "gumloop", purpose: "Build app-connected business agents and monitor their AI spending." },
      { slug: "relevance-ai", purpose: "Coordinate specialist agents for business processes with enterprise governance." },
    ],
    caution: "Test with sample data, limit permissions and check task or credit costs before enabling actions.",
  },
  {
    id: "product-photos",
    label: "Edit product photos",
    intro: "Explore background removal, product scenes and creative image editing.",
    options: [
      { slug: "photoroom", purpose: "Remove backgrounds and edit product photographs or generate product scenes." },
      { slug: "removal-ai", purpose: "Remove backgrounds for transparent cutouts; free low-resolution access is for personal use. Confirm commercial rights before business use." },
      { slug: "pixelcut", purpose: "Edit product photos and backgrounds; verify plan-specific HD export and batch access." },
      { slug: "adobe-express", purpose: "Edit photographs and create visual designs using templates and AI-assisted object editing." },
      { slug: "adobe-firefly", purpose: "Explore generative image editing for creative assets." },
    ],
    caution: "Verify product accuracy and commercial permissions; Photoroom Free is non-commercial.",
  },
  {
    id: "music",
    label: "Generate music",
    intro: "Explore prompt-led original song and music creation.",
    options: [
      { slug: "suno", purpose: "Generate songs from prompts or lyrics and explore eligible editing workflows." },
      { slug: "udio", purpose: "Explore prompt-based song creation and variations; check current download restrictions." },
      { slug: "aiva", purpose: "Generate and edit compositions in different styles, including MIDI workflows; check noncommercial free terms." },
      { slug: "mubert", purpose: "Create background tracks and edit music; verify usage rights and generation versus download limits." },
      { slug: "soundraw", purpose: "Generate instrumental background scores or beats; check paid download and distribution licenses." },
    ],
    caution: "Check licensing, download availability and permissions for musical material before publishing.",
  },
  {
    id: "podcast-editing",
    label: "Edit podcasts",
    intro: "Explore transcript-based editing, speech cleanup and automated podcast editing.",
    options: [
      { slug: "descript", purpose: "Edit podcast recordings through transcripts and explore audio cleanup." },
      { slug: "adobe-podcast", purpose: "Record and edit podcasts in Studio and enhance recorded speech." },
      { slug: "audo-ai", purpose: "Clean recorded audio, remove filler words and refine speech." },
      { slug: "cleanvoice-ai", purpose: "Remove filler words, reduce noise and clean podcast recordings." },
    ],
    caution: "Review transcription accuracy, editing decisions, export limits and consent for recorded voices.",
  },
  {
    id: "video-editing",
    label: "Edit videos",
    intro: "Explore transcript-based editing and AI-assisted changes to existing video assets.",
    options: [
      { slug: "descript", purpose: "Edit recorded media through transcripts and explore audio cleanup." },
      { slug: "clipchamp", purpose: "Edit existing footage, add automatic subtitles and assemble clips." },
      { slug: "kapwing", purpose: "Edit videos using a timeline or transcript and add automatic subtitles." },
      { slug: "opusclip", purpose: "Turn longer videos into captioned short clips; advanced editing requires paid access." },
      { slug: "runway", purpose: "Explore AI-assisted creative video editing workflows." },
      { slug: "pika", purpose: "Explore AI editing tools for existing video." },
      { slug: "luma-ai", purpose: "Explore video-to-video creative transformations." },
      { slug: "invideo-ai", purpose: "Revise assembled videos using text instructions and timeline editing." },
    ],
    caution: "Subtitle tools, timeline controls, editing capabilities and export options differ. Verify the exact operation and required plan.",
  },
  {
    id: "everyday-questions",
    label: "Ask everyday questions",
    intro: "Explore general-purpose AI assistants for questions, explanations and everyday help.",
    options: [
      { slug: "chatgpt", purpose: "Explore everyday questions and general assistant workflows." },
      { slug: "gemini", purpose: "Ask questions in Google's general-purpose AI assistant." },
      { slug: "microsoft-copilot", purpose: "Explore personal Copilot for everyday questions." },
      { slug: "grok", purpose: "Explore general chat through Grok's supported apps." },
      { slug: "deepseek", purpose: "Explore general consumer chat and creative tasks." },
      { slug: "meta-ai", purpose: "Ask questions in the Meta AI assistant on supported services." },
    ],
    caution: "Verify important answers against reliable sources and check privacy controls before sharing information.",
  },
  {
    id: "presentations",
    label: "Make presentations",
    intro: "Explore slide and design workflows without claiming a cross-product winner.",
    options: [
      { slug: "canva", purpose: "Design presentation slides with templates and AI assistance." },
      { slug: "gamma", purpose: "Generate presentations and make AI-assisted slide edits." },
      { slug: "napkin-ai", purpose: "Turn written ideas into explanatory visuals and presentations." },
      { slug: "beautiful-ai", purpose: "Draft presentation content and automatically arrange slide layouts; check trial and export terms." },
      { slug: "slidesai", purpose: "Turn topics or notes into slides and export to existing presentation workflows." },
      { slug: "prezi", purpose: "Create AI-assisted visual presentations with a zoomable canvas; verify sharing and credit limits." },
    ],
    caution: "Feature access and template/export rights can vary between plans.",
  },
] as const;

const SMART_FINDER_EXAMPLES = [
  "Build a website without coding",
  "Summarize research PDFs",
  "Make presentation slides",
  "Generate a voiceover",
  "Create an original song",
  "Edit a podcast transcript",
] as const;

export function AiTaskFinder() {
  const [activeTask, setActiveTask] = useState(TASKS[0].id);
  const [request, setRequest] = useState("");
  const [finderResult, setFinderResult] = useState<SmartFinderResult | null>(null);
  const task = TASKS.find((item) => item.id === activeTask) ?? TASKS[0];
  // Never show an earlier task's recommendations for an unknown or ambiguous request.
  const canShowTaskPanel = !finderResult || (!finderResult.ambiguous && finderResult.matchedTasks.length === 1);
  const pair = task.options.length > 1
    ? "/ai-tools/compare?first=" + encodeURIComponent(task.options[0].slug) + "&second=" + encodeURIComponent(task.options[1].slug)
    : null;

  const chooseTask = (id: string) => {
    if (id === activeTask) return;
    setActiveTask(id);
    trackAiToolsInteraction({ name: "ai_tools_task_select", task_id: id });
  };

  const interpret = (value: string) => {
    const result = matchSmartFinderTask(value);
    setRequest(value);
    setFinderResult(result);
    if (result.matchedTasks.length === 1) setActiveTask(result.matchedTasks[0]);
    // Ambiguous or unrecognized text never silently selects an intent.
  };

  const onFind = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    interpret(request);
  };

  return (
    <section className="ai-task-finder wrap" aria-labelledby="ai-task-finder-heading" id="ai-task-finder">
      <div className="ai-task-finder-heading">
        <span className="ai-tools-eyebrow">Smart Finder 3.0 / Start with your job</span>
        <h2 id="ai-task-finder-heading">What do you want AI to help you do?</h2>
        <p>Describe your goal or choose a task. We map it to documented uses among {AI_TOOLS.length} tools—without sending your words to an AI service.</p>
      </div>

      <div className="ai-task-smart" aria-label="Describe what you need">
        <form className="ai-task-smart-form" onSubmit={onFind}>
          <label htmlFor="ai-smart-finder-input">Describe what you want to accomplish</label>
          <div className="ai-task-smart-input-row">
            <input id="ai-smart-finder-input" type="search" maxLength={220}
              placeholder="e.g. Build a website without coding"
              value={request}
              onChange={(event) => {
                setRequest(event.target.value);
                setFinderResult(null);
              }}
              autoComplete="off"
            />
            <button type="submit" disabled={!request.trim()}>
              <Search size={17} aria-hidden="true" /> Find tools
            </button>
          </div>
        </form>
        <div className="ai-task-smart-examples" aria-label="Example requests">
          <span>Try an example</span>
          {SMART_FINDER_EXAMPLES.map((example) => (
            <button type="button" key={example} onClick={() => interpret(example)}>{example}</button>
          ))}
        </div>
        <p className="ai-task-smart-privacy">
          <Sparkles size={15} aria-hidden="true" /> On-device keyword matching. Your request stays in this tab—no API call, account, stored prompt or text sent to analytics.
        </p>
      </div>

      {finderResult && (
        <div className="ai-task-smart-result" role="status" aria-live="polite" aria-atomic="true">
          {finderResult.matchedTasks.length === 0 ? (
            <>
              <strong>No confident task match yet.</strong>
              <p>Try describing the output you need (app, slides, image, research, code, video, voice, writing, translation, meetings, workspace tasks, avatar videos, automation or product photography, music, podcast editing, video editing or everyday questions), or choose a task below. No tools are suggested for this request.</p>
            </>
          ) : finderResult.ambiguous ? (
            <>
              <strong>More than one type of work could fit.</strong>
              <p>Select the closest task below. These are possible interpretations, not tool rankings.</p>
              <div className="ai-task-smart-choices">
                {finderResult.matchedTasks.map((id) => (
                  <button key={id} type="button" onClick={() => {
                    setActiveTask(id);
                    setFinderResult({ matchedTasks: [id], ambiguous: false });
                    trackAiToolsInteraction({ name: "ai_tools_task_select", task_id: id });
                  }}>
                    {TASKS.find((item) => item.id === id)?.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <strong>Possible task: {TASKS.find((item) => item.id === finderResult.matchedTasks[0])?.label}</strong>
              <p>Start with the source-linked options below. This is keyword-based task matching—not a test, quality score, cheapest-price verdict or guaranteed feature match.</p>
            </>
          )}
        </div>
      )}

      <div className="ai-task-options" role="group" aria-label="Choose an AI task">
        {TASKS.map((item) => (
          <button
            type="button"
            key={item.id}
            className={canShowTaskPanel && item.id === activeTask ? "ai-task-option is-active" : "ai-task-option"}
            aria-pressed={canShowTaskPanel && item.id === activeTask}
            onClick={() => {
              // Even the previously selected task must recover from no-match.
              setFinderResult(null);
              chooseTask(item.id);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      {canShowTaskPanel && (
      <div className="ai-task-panel" aria-live="polite" aria-atomic="true">
        <div className="ai-task-panel-intro">
          <h3>{task.label}</h3>
          <p>{task.intro}</p>
        </div>
        <div className="ai-task-matches">
          {task.options.map((option) => {
            const tool = findAiTool(option.slug);
            const evidence = getAiToolEvidence(option.slug);
            return (
              <article key={option.slug} className="ai-task-match">
                <h4><Link href={"/ai-tools/" + tool.slug}>{tool.name}</Link></h4>
                <p>{option.purpose}</p>
                <small><BookOpen size={14} aria-hidden="true" /> {evidence ? "Official docs checked " + evidence.checkedOn : "Documentation review pending"}</small>
                <Link href={"/ai-tools/" + tool.slug} className="ai-task-match-link">
                  Explore profile <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
        <div className="ai-task-panel-foot">
          <p><strong>Before you choose:</strong> {task.caution} This is a descriptive shortlist, not a comparative benchmark.</p>
          {pair && <Link href={pair} className="ai-task-compare-link"><GitCompareArrows size={16} aria-hidden="true" /> Compare two starting points</Link>}
        </div>
      </div>
      )}
    </section>
  );
}
