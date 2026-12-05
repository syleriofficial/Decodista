import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import ts from "typescript";

async function loadTs(path) {
  const input = await readFile(new URL("../" + path, import.meta.url), "utf8");
  const js = ts.transpileModule(input, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  return import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
}
const { AI_TOOLS } = await loadTs("lib/ai-tools.ts");
const { AI_DECISION_DIMENSIONS, AI_DECISION_EVIDENCE, getAiDecisionEvidence, compareAiDecisionEvidence } = await loadTs("lib/ai-tools-decision-evidence.ts");

test("Decision notes are uniquely identified, catalog-backed and source-dated", () => {
  const slugs = new Set(AI_TOOLS.map(x => x.slug));
  const dimensions = new Set(AI_DECISION_DIMENSIONS.map(x => x.id));
  const keys = AI_DECISION_EVIDENCE.map(x => x.slug + ":" + x.dimension);
  assert.equal(new Set(keys).size, keys.length);
  assert.equal(AI_DECISION_EVIDENCE.length, 18);
  assert.equal(new Set(AI_DECISION_EVIDENCE.map(x => x.slug)).size, 12);
  for (const note of AI_DECISION_EVIDENCE) {
    assert(slugs.has(note.slug), note.slug);
    assert(dimensions.has(note.dimension), note.dimension);
    assert(note.summary.length > 40);
    assert.equal(new URL(note.sourceUrl).protocol, "https:");
    assert.match(note.checkedOn, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("Known restrictions stay separate from unknown permissions and privacy", () => {
  assert.match(getAiDecisionEvidence("suno", "rights").summary, /non-commercial/);
  assert.match(getAiDecisionEvidence("udio", "export").summary, /disabled/);
  assert.equal(getAiDecisionEvidence("udio", "rights"), undefined);
  assert.equal(getAiDecisionEvidence("suno", "privacy"), undefined);
  assert.match(getAiDecisionEvidence("midjourney", "privacy").summary, /Pro and Mega/);
  assert.match(getAiDecisionEvidence("otter-ai", "export").summary, /TXT only/);
  assert.equal(getAiDecisionEvidence("bolt", "privacy"), undefined);
  assert.equal(getAiDecisionEvidence("unlisted-tool", "rights"), undefined);
});

test("All 1,540 distinct pairs preserve four dimensions, exact sources and swap symmetry", () => {
  let pairs = 0;
  for (let i = 0; i < AI_TOOLS.length; i++) {
    for (let j = i + 1; j < AI_TOOLS.length; j++) {
      const a = AI_TOOLS[i].slug, b = AI_TOOLS[j].slug;
      const forward = compareAiDecisionEvidence(a, b);
      const reverse = compareAiDecisionEvidence(b, a);
      assert.deepEqual(forward.map(x => x.id), ["limits", "rights", "export", "privacy"]);
      for (let k = 0; k < forward.length; k++) {
        assert.equal(forward[k].first, getAiDecisionEvidence(a, forward[k].id));
        assert.equal(forward[k].second, getAiDecisionEvidence(b, forward[k].id));
        assert.equal(forward[k].first, reverse[k].second);
        assert.equal(forward[k].second, reverse[k].first);
      }
      pairs++;
    }
  }
  assert.equal(pairs, 1540);
});
