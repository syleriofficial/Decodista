import { readFile, writeFile, mkdir } from "node:fs/promises";
import { collectSources, auditDates, monitor } from "./ai-tools-source-monitor.mjs";

const { records, problems } = collectSources();
const now = new Date();
let previous = {};
try {
  const data = JSON.parse(await readFile("source-monitor-previous/state.json", "utf8"));
  if (data.version === 1 && data.sources && typeof data.sources === "object" && !Array.isArray(data.sources)) previous = data.sources;
  else throw new Error("Unexpected baseline schema");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
const due = auditDates(records, now);
const { state, signals, uniqueUrls } = await monitor(records, previous);
const report = [
  "# AI Tools source review queue",
  "",
  "Run (UTC): " + now.toISOString(),
  "",
  "Source records: " + records.length + " | Unique URLs: " + uniqueUrls,
  "Manual reviews due: " + due.length + " | Network/content signals: " + signals.length + " | Ledger problems: " + problems.length,
  "",
  "Automated signals are not evidence of accuracy or a verified change. A readable response can be incomplete, regional or dynamically generated. Check providers manually; never update checkedOn solely from this report.",
  "",
  "## Ledger problems",
  ...problems.map((problem) => "- " + problem),
  "",
  "## Manual review due",
  ...due.map((row) => "- " + row.slug + " / " + row.kind + " — " + row.reason + " (" + (row.age ?? "invalid") + " days; target " + row.maxAge + "; " + row.checkedOn + ")"),
  "",
  "## Possible source changes / unavailable sources",
  ...signals.map((row) => "- " + (row.tools?.join(", ") ?? row.slug + "/" + row.kind) + " — " + row.signal + (row.http ? " (HTTP " + row.http + ")" : "")),
  "",
  "The JSON report includes original source URLs for editorial review. No page text, credentials or response headers are stored.",
].join("\n");
await mkdir("source-monitor-output", { recursive: true });
await writeFile("source-monitor-output/state.json", JSON.stringify({ version: 1, sources: state }, null, 2));
await writeFile("source-monitor-output/report.json", JSON.stringify({ runAt: now.toISOString(), uniqueUrls, problems, due, signals }, null, 2));
await writeFile("source-monitor-output/report.md", report + "\n");
console.log(report);
if (process.env.GITHUB_OUTPUT) {
  const { appendFile } = await import("node:fs/promises");
  await appendFile(process.env.GITHUB_OUTPUT, "needs_review=" + Boolean(due.length || problems.length || signals.length) + "\n");
}
