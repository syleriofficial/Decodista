import { AI_EVIDENCE_CHECKED_ON } from "../lib/ai-tools-evidence.ts";
import { PRICING_CHECKED_ON } from "../lib/ai-tools-pricing.ts";
import { collectSources, auditDates } from "./ai-tools-source-monitor.mjs";

// Historic ledger dates are informational; per-record dates govern freshness.
const MAX_AGE_DAYS = 30;
console.log("Historical ledger baseline:", PRICING_CHECKED_ON, AI_EVIDENCE_CHECKED_ON);
const { records, problems } = collectSources();
const due = auditDates(records, new Date());
const overdue = due.filter((row) => row.age === null || row.age >= MAX_AGE_DAYS);
for (const row of due) console.log(row.slug, row.kind, row.reason, row.age ?? "invalid", "days");
for (const problem of problems) console.error(problem);
console.log("Reviews due:", due.length, "| Hard overdue or invalid:", overdue.length);
if (problems.length || overdue.length) {
  console.error("Manual provider re-verification required. Never change dates without checking sources.");
  process.exitCode = 1;
}
