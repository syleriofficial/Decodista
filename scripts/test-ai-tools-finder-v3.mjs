import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import ts from "typescript";

// Developer-authored regression cases, not user logs, independent benchmarks,
// or a claim of real-world accuracy. Historical fixtures remain unchanged.
const root = new URL("../", import.meta.url);
const [source, ui, catalogSource] = await Promise.all([
  readFile(new URL("lib/ai-tools-smart-finder.ts", root), "utf8"),
  readFile(new URL("components/ai-task-finder.tsx", root), "utf8"),
  readFile(new URL("lib/ai-tools.ts", root), "utf8"),
]);
async function loadTs(input) {
  const js = ts.transpileModule(input, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  return import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
}
const { SMART_FINDER_TASK_IDS, matchSmartFinderTask } = await loadTs(source);
const { AI_TOOLS } = await loadTs(catalogSource);
const cases = [
  [
    "Generate music for a podcast",
    [
      "music"
    ]
  ],
  [
    "Create an original song",
    [
      "music"
    ]
  ],
  [
    "Compose an instrumental soundtrack",
    [
      "music"
    ]
  ],
  [
    "Create a music video",
    [
      "video"
    ]
  ],
  [
    "Identify a song playing in a cafe",
    []
  ],
  [
    "Edit a podcast transcript",
    [
      "podcast-editing"
    ]
  ],
  [
    "Remove filler words from my podcast",
    [
      "podcast-editing"
    ]
  ],
  [
    "Transcribe a podcast recording",
    [
      "podcast-editing"
    ]
  ],
  [
    "Generate a podcast intro voice",
    [
      "voice"
    ]
  ],
  [
    "Edit my videos",
    [
      "video-editing"
    ]
  ],
  [
    "Add subtitles to a video",
    [
      "video-editing"
    ]
  ],
  [
    "Edit footage from my holiday",
    [
      "video-editing"
    ]
  ],
  [
    "Edit my story",
    [
      "writing"
    ]
  ],
  [
    "Generate a cinematic video",
    [
      "video"
    ]
  ],
  [
    "Create an AI avatar video",
    [
      "avatar-video"
    ]
  ],
  [
    "Edit product photos",
    [
      "product-photos"
    ]
  ],
  [
    "Remove the background from a product photo",
    [
      "product-photos"
    ]
  ],
  [
    "Remove the background from a photo",
    [
      "visuals"
    ]
  ],
  [
    "Turn a product photo into a promo clip",
    [
      "video"
    ]
  ],
  [
    "Connect Gmail to Slack",
    [
      "automation"
    ]
  ],
  [
    "Sync Google Sheets with Notion",
    [
      "automation"
    ]
  ],
  [
    "Reset my Gmail password",
    []
  ],
  [
    "Automate repetitive tasks",
    [
      "automation"
    ]
  ],
  [
    "Organize workspace",
    [
      "productivity"
    ]
  ],
  [
    "Ask everyday questions",
    [
      "everyday-questions"
    ]
  ],
  [
    "General purpose AI assistant",
    [
      "everyday-questions"
    ]
  ],
  [
    "Generate music and design a logo",
    [
      "music",
      "visuals"
    ]
  ],
  [
    "Generate a video and edit a video clip",
    [
      "video",
      "video-editing"
    ]
  ],
  [
    "Generate a podcast intro voice and cut together a video teaser",
    [
      "voice",
      "video-editing"
    ]
  ],
  [
    "Compress my PDF",
    []
  ],
  [
    "Transcribe my Zoom call",
    [
      "meetings"
    ]
  ],
  [
    "Translate text into Spanish",
    [
      "translation"
    ]
  ],
  [
    "Edit my audio recording",
    []
  ],
  [
    "",
    []
  ]
];

for (const [query, expected] of cases) {
  test("Smart Finder 3.0: " + (query || "empty input"), () => {
    const result = matchSmartFinderTask(query);
    assert.deepEqual([...result.matchedTasks].sort(), [...expected].sort());
    assert.equal(result.ambiguous, expected.length > 1);
  });
}
test("Every catalog listing is reachable through a documented task, and task IDs stay aligned", () => {
  const tasks = [...ui.matchAll(/^    id: "([^"]+)"/gm)].map((match) => match[1]);
  const slugs = new Set([...ui.matchAll(/\{ slug: "([^"]+)"/g)].map((match) => match[1]));
  assert.equal(new Set(tasks).size, tasks.length);
  assert.deepEqual([...tasks].sort(), [...SMART_FINDER_TASK_IDS].sort());
  assert.deepEqual([...slugs].sort(), AI_TOOLS.map((tool) => tool.slug).sort());
});
