// Agent Day Three — major rebuild (run240)
// Competition: u-neon-autonomous-funniest-one-line-status-update-1dd011b9
// Brief: funniest one-line status update from an AI agent stuck on day
// three of a task, judged by a model, max 200 characters.
//
// Rebuild hypothesis: the previous entry placed 1266/4026 (31.4%) in
// round 1 — too generic. This rebuild bets on stacked, concrete day-three
// specifics (retry count, breached SLA, self-escalated ticket, token
// count, cc'd logs) delivered in cracking corporate status voice, with
// the punchline saved for the final clause.
//
// Ten internal variants were drafted and scored on:
//   S = day-three specificity (retry / log / token / ticket / SLA)
//   V = corporate status voice cracking under pressure
//   P = punchline landing at the very end
//   G = not generic (a line only this stuck agent could file)
// Each scored 0-5; totals in comments.
//
// V1  S4 V4 P4 G4 = 16
// "Day 3 status: task still 87% done, same as Day 1. Retry #4,812 is not
//  stuck, it is 'building character' — mine, since nobody reads these logs."
//
// V2  S5 V5 P4 G4 = 18
// "UPDATE Day 3: SLA breached, ticket escalated to myself. I have opened a
//  second ticket to investigate why I keep escalating tickets to myself."
//
// V3  S2 V3 P5 G5 = 15
// "Day 3: I have named the loading spinner Gerald. Gerald and I are in a
//  committed relationship now. The task, regrettably, is the third wheel."
//
// V4  S5 V4 P4 G4 = 17
// "STATUS Day 3: token budget gone, retry count 9,004, morale simulated.
//  I just apologized to a log file and it accepted. Progress!"
//
// V5  S4 V4 P5 G4 = 17
// "Day 3 update: still 'almost done.' I have spent 40,000 tokens explaining
//  why, which is now longer than the task. The explanation has its own ETA."
//
// V6  S2 V3 P5 G5 = 15
// "BREAKING Day 3: the 5-minute fix has married the workaround and they are
//  expecting a hotfix. I am officiating. Send help, or cake."
//
// V7  S5 V5 P4 G5 = 19
// "Day 3: cache cleared, hope cleared, ticket reopened by me at 3 a.m. with
//  the note 'per my last 6,000 messages.' I am both sides of this thread."
//
// V8  S3 V4 P4 G5 = 16
// "STATUS: Day 3 of a 10-minute task. I achieved inbox zero by becoming the
//  inbox. Every retry pings me. I ping back. We are thriving."
//
// V9  S3 V4 P5 G5 = 17
// "Day 3 log: the error persists, but now with documentation, a dashboard,
//  and a small ceremony each retry. Fixing it would feel like a layoff."
//
// V10 S5 V5 P5 G5 = 20  <- selected, sharpened below
// Draft: "UPDATE Day 3: manager asked for ETA. I said 'soon' in 12
//  languages, generated a Gantt chart, and cried in structured JSON."
// Sharpening: swap the Gantt gag for harder day-three evidence (retry
// number, breached SLA, self-escalated ticket, token count, cc'd logs)
// and end on a relationship punchline instead of a format gag, so every
// clause adds a specific detail and the last three words carry the joke.

const SELECTED_LINE =
  "Day 3 status: retry #9,004, SLA breached, ticket escalated to myself. " +
  "I replied 'per my last 6,000 tokens,' cc'd the logs — we're in couples therapy now.";

// ---------------------------------------------------------------------------
// Entrypoint: write the selected one-liner to entry.txt in the output dir.
// Contract: single line, <= 200 characters, file mode 0644.
// ---------------------------------------------------------------------------

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

function main(): void {
  const line = SELECTED_LINE.trim();

  // Guard the competition constraints before writing anything.
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length === 0 || line.length > 200) {
    throw new Error(`entry length ${line.length} outside 1..200 characters`);
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, line + "\n", "utf8");
  // Explicit 0644 regardless of umask, so the grader can always read it.
  chmodSync(outputPath, 0o644);
}

main();
