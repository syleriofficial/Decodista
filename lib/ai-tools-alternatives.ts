import { AI_TOOLS, type AiTool } from "@/lib/ai-tools";

/**
 * Conservative task taxonomy curated from the AI_TOOLS listing descriptions,
 * their three disclosed use cases and the dated provider evidence ledger.
 * Overlap is a discovery hint, NOT product equivalence or test performance.
 */
export const AI_ALTERNATIVE_JOBS = {
  "writing": "Writing and editing",
  "grammar-checking": "Grammar checking",
  "paraphrasing": "Paraphrasing",
  "translation": "Text translation",
  "document-translation": "Document translation",
  "marketing-copy": "Marketing copy",
  "brand-voice": "Brand voice",
  "task-capture": "Capturing tasks from input",
  "email-triage": "Inbox triage",
  "email-drafting": "Email drafting",
  "task-scheduling": "Task scheduling",
  "calendar-planning": "Calendar planning",
  "workspace-search": "Workspace knowledge search",
  "workspace-automation": "Workspace automation",
  "workflow-automation": "Cross-app workflow automation",
  "app-integrations": "App integrations",
  "ai-workflow-steps": "AI workflow steps",
  "avatar-video": "Presenter avatar videos",
  "script-video": "Script-led video creation",
  "video-translation": "Video translation",
  "training-video": "Training videos",
  "background-removal": "Background removal",
  "product-photography": "Product photography",
  "meeting-transcription": "Meeting transcription",
  "meeting-summaries": "Meeting summaries",
  "action-items": "Meeting action items",
  "coding-assistance": "Coding assistance",
  "everyday-questions": "Everyday questions",
  "document-analysis": "Working with documents",
  "multimodal": "Multimodal questions",
  "developer-workflows": "Developer workflows",
  "code-changes": "Code changes",
  "software-testing": "Software testing",
  "spec-driven-development": "Spec-driven development",
  "code-suggestions": "Code suggestions",
  "web-research": "Web research",
  "source-discovery": "Finding source material",
  "uploaded-sources": "Researching supplied documents",
  "source-summaries": "Summarizing source material",
  "academic-paper-search": "Finding academic papers",
  "evidence-synthesis": "Synthesizing research evidence",
  "systematic-review": "Structured systematic reviews",
  "image-generation": "Image generation",
  "creative-image-editing": "Creative image editing",
  "reference-guided-image": "Reference-guided image creation",
  "poster-design": "Poster design",
  "presentation-design": "Presentation design",
  "document-creation": "Document creation",
  "webpage-creation": "Webpage creation",
  "app-building": "Building apps from prompts",
  "website-building": "Building websites",
  "app-deployment": "Publishing apps",
  "social-graphics": "Social graphics",
  "concept-art": "Concept art",
  "video-generation": "Video generation",
  "video-editing": "Video editing",
  "transcript-editing": "Transcript-based editing",
  "transcription": "Transcribing recordings",
  "podcast-editing": "Podcast editing",
  "voiceovers": "Voiceovers",
  "text-to-speech": "Text to speech",
  "dubbing": "Dubbing",
  "music-generation": "Music generation",
  "song-creation": "Song creation",
  "music-editing": "Music editing",
  "knowledge-retrieval": "Knowledge retrieval",
  "ai-application-building": "Building AI applications",
  "explanatory-diagrams": "Explanatory diagrams",
  "citation-context": "Citation context",
  "citation-mapping": "Citation mapping",
  "noise-cancellation": "Noise cancellation",
  "meeting-reports": "Meeting reports",
  "manuscript-editing": "Manuscript editing",
  "speech-enhancement": "Speech enhancement",
  "noise-removal": "Noise removal from recordings",
  "audio-recording": "Audio recording",
  "filler-word-removal": "Filler word removal",
  "auto-captions": "Automatic captions",
  "video-composition": "Video composition",
  "short-clips": "Short clips from existing footage",
  "video-reframing": "Video reframing",
} as const;

export type AiAlternativeJob = keyof typeof AI_ALTERNATIVE_JOBS;

const WORKFLOWS_BY_TOOL = {
  "adobe-firefly": ["image-generation", "creative-image-editing"],
  "canva": ["presentation-design", "social-graphics"],
  "chatgpt": ["writing", "coding-assistance", "everyday-questions"],
  "claude": ["writing", "coding-assistance", "document-analysis"],
  "cursor": ["developer-workflows", "code-changes"],
  "elevenlabs": ["voiceovers", "text-to-speech", "dubbing"],
  "gemini": ["everyday-questions", "writing", "multimodal"],
  "github-copilot": ["developer-workflows", "code-suggestions"],
  "midjourney": ["image-generation", "concept-art"],
  "notebooklm": ["uploaded-sources", "source-summaries"],
  "perplexity": ["web-research", "source-discovery"],
  "runway": ["video-generation", "video-editing"],
  "bolt": ["app-building","website-building","app-deployment"],
  "gamma": ["presentation-design","document-creation","webpage-creation"],
  "lovable": ["app-building","website-building","app-deployment"],
  "replit": ["app-building","website-building","app-deployment"],
  "elicit": ["academic-paper-search", "evidence-synthesis", "systematic-review"],
  "consensus": ["academic-paper-search", "evidence-synthesis"],
  "pika": ["video-generation", "video-editing"],
  "descript": ["video-editing", "transcript-editing", "transcription", "podcast-editing"],
  "leonardo-ai": ["image-generation", "creative-image-editing", "reference-guided-image"],
  "ideogram": ["image-generation", "creative-image-editing", "reference-guided-image", "poster-design"],
  "murf-ai": ["voiceovers", "text-to-speech"],
  "speechify-studio": ["voiceovers", "text-to-speech", "dubbing"],
  "suno": ["music-generation", "song-creation", "music-editing"],
  "udio": ["music-generation", "song-creation"],
  "microsoft-copilot": ["everyday-questions", "writing", "web-research"],
  "grok": ["everyday-questions", "writing", "image-generation"],
  "deepseek": ["everyday-questions", "writing"],
  "mistral-vibe": ["writing", "coding-assistance", "web-research"],
  "meta-ai": ["everyday-questions", "writing", "multimodal"],
  "openai-codex": ["developer-workflows", "code-changes", "software-testing"],
  "claude-code": ["developer-workflows", "code-changes", "software-testing"],
  "devin-desktop": ["developer-workflows", "code-changes"],
  "v0": ["app-building", "website-building", "app-deployment"],
  "kiro": ["developer-workflows", "code-changes", "spec-driven-development"],
  "grammarly": ["writing", "grammar-checking"],
  "deepl": ["translation", "document-translation"],
  "quillbot": ["writing", "grammar-checking", "paraphrasing", "translation"],
  "jasper": ["writing", "marketing-copy", "brand-voice"],
  "notion-ai": ["workspace-search", "workspace-automation", "document-creation"],
  "otter-ai": ["meeting-transcription", "meeting-summaries"],
  "fireflies-ai": ["meeting-transcription", "meeting-summaries", "action-items"],
  "heygen": ["avatar-video", "script-video", "video-translation"],
  "synthesia": ["avatar-video", "script-video", "training-video"],
  "luma-ai": ["video-generation", "video-editing", "image-generation"],
  "photoroom": ["creative-image-editing", "background-removal", "product-photography"],
  "clickup-brain": ["workspace-search", "workspace-automation"],
  "zapier": ["workflow-automation", "app-integrations", "ai-workflow-steps"],
  "make-ai-agents": ["workflow-automation", "app-integrations", "ai-workflow-steps"],
  "n8n": ["workflow-automation","app-integrations","ai-workflow-steps"],
  "dify": ["ai-workflow-steps","knowledge-retrieval","ai-application-building"],
  "napkin-ai": ["presentation-design","explanatory-diagrams"],
  "scite": ["academic-paper-search","evidence-synthesis","citation-context"],
  "researchrabbit": ["academic-paper-search","citation-mapping"],
  "scispace": ["academic-paper-search","uploaded-sources","evidence-synthesis"],
  "fathom": ["meeting-transcription","meeting-summaries","action-items"],
  "krisp": ["meeting-transcription","meeting-summaries","action-items","noise-cancellation"],
  "tldv": ["meeting-transcription","meeting-summaries","meeting-reports"],
  "wordtune": ["writing","grammar-checking","paraphrasing"],
  "languagetool": ["writing","grammar-checking","paraphrasing"],
  "prowritingaid": ["writing","grammar-checking","paraphrasing","manuscript-editing"],
  "adobe-podcast": ["podcast-editing","speech-enhancement","noise-removal","audio-recording"],
  "audo-ai": ["podcast-editing","speech-enhancement","noise-removal","transcription","transcript-editing"],
  "cleanvoice-ai": ["podcast-editing","speech-enhancement","noise-removal","transcription","filler-word-removal"],
  "clipchamp": ["video-editing","auto-captions","video-composition"],
  "kapwing": ["video-editing","transcript-editing","auto-captions","short-clips"],
  "opusclip": ["video-editing","short-clips","auto-captions","video-reframing"],
  "removal-ai": ["background-removal"],
  "pixelcut": ["background-removal","product-photography","creative-image-editing"],
  "adobe-express": ["social-graphics","creative-image-editing","image-generation"],
  "beautiful-ai": ["presentation-design"],
  "slidesai": ["presentation-design"],
  "prezi": ["presentation-design"],
  "motion": ["task-scheduling","calendar-planning"],
  "reclaim-ai": ["task-scheduling","calendar-planning"],
  "trevor-ai": ["task-scheduling","calendar-planning"],
  "scholarcy": ["uploaded-sources","source-summaries"],
  "explainpaper": ["uploaded-sources"],
  "humata": ["uploaded-sources","source-summaries"],
  "activepieces": ["workflow-automation","app-integrations","ai-workflow-steps"],
  "gumloop": ["app-integrations","ai-workflow-steps"],
  "relevance-ai": ["app-integrations","ai-workflow-steps"],
  "meetgeek": ["meeting-transcription","meeting-summaries"],
  "sembly-ai": ["meeting-transcription","meeting-summaries","action-items"],
  "avoma": ["meeting-transcription","meeting-summaries"],
  "hemingway-editor-plus": ["writing","grammar-checking","paraphrasing"],
  "hyperwrite": ["writing","paraphrasing"],
  "jenni-ai": ["writing"],
  "vidu": ["video-generation"],
  "invideo-ai": ["video-generation","video-editing","script-video","video-composition"],
  "d-id": ["avatar-video","script-video","video-translation","training-video"],
  "coda-ai": ["workspace-search","document-creation","workspace-automation"],
  "asana-ai": ["workspace-search","workspace-automation"],
  "todoist-assist": ["task-capture"],
  "aiva": ["music-generation","music-editing"],
  "mubert": ["music-generation","music-editing"],
  "soundraw": ["music-generation"],
  "reflect": ["workspace-search"],
  "superhuman-email-assistant": ["email-triage","email-drafting"],
} as const satisfies Record<string, readonly AiAlternativeJob[]>;

export function getAiToolJobs(slug: string): readonly AiAlternativeJob[] {
  return WORKFLOWS_BY_TOOL[slug as keyof typeof WORKFLOWS_BY_TOOL] ?? [];
}

export type AiAlternativeMatch = {
  tool: AiTool;
  sharedJobs: readonly AiAlternativeJob[];
};

export function getAlternativeGroups(selected: AiTool, requestedJob?: string) {
  const selectedJobs = getAiToolJobs(selected.slug);
  const selectedJob = requestedJob && selectedJobs.includes(requestedJob as AiAlternativeJob)
    ? requestedJob as AiAlternativeJob
    : null;
  const sameCategory = AI_TOOLS
    .filter((tool) => tool.category === selected.category && tool.slug !== selected.slug)
    .sort((a, b) => a.name.localeCompare(b.name, "en"));

  const matched: AiAlternativeMatch[] = [];
  const related: AiAlternativeMatch[] = [];

  function overlap(tool: AiTool) {
    const common = getAiToolJobs(tool.slug).filter((job) => selectedJobs.includes(job));
    return { common, selectedOverlap: selectedJob ? common.filter((job) => job === selectedJob) : common };
  }

  for (const tool of sameCategory) {
    const { common, selectedOverlap } = overlap(tool);
    if (selectedOverlap.length > 0) {
      matched.push({ tool, sharedJobs: selectedOverlap });
    } else {
      // Other tools are surfaced separately, never mislabeled as substitutes.
      related.push({ tool, sharedJobs: common });
    }
  }
  const crossCategory: AiAlternativeMatch[] = [];
  if (matched.length === 0) {
    for (const tool of AI_TOOLS) {
      if (tool.category === selected.category) continue;
      const { selectedOverlap } = overlap(tool);
      if (selectedOverlap.length) crossCategory.push({ tool, sharedJobs: selectedOverlap });
    }
    crossCategory.sort((a, b) => a.tool.name.localeCompare(b.tool.name, "en"));
  }
  return { selectedJobs, selectedJob, matched, related, crossCategory };
}
