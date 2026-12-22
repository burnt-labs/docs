// Lists every "XION" or "Xion" left in the docs and fails on one that no rule below allows.
// Usage: node scripts/check-xion-name.mjs [--list]
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const NAME = /XION|Xion/g;
const SELF = "scripts/check-xion-name.mjs";

// `pattern` must cover the whole occurrence. `files` limits a rule to some paths.
const ALLOWED = [
  { reason: "the rebrand page", files: /^others\/rebrand-from-xion\.md$/, pattern: /.+/g },
  { reason: "link to the rebrand page", pattern: /Rebrand: XION → Verona/g },
  { reason: "previous-name note", pattern: /\(Previously \$XION\)/g },
  { reason: "environment variable name", pattern: /\b(?:[A-Z0-9]+_)*XION_[A-Z0-9_]+\b/g },
  { reason: "Abstraxion product name", pattern: /ABSTRAXION/g },
  {
    reason: "Crossmint's chain menu still says Xion",
    files: /^developers\/payments\/credit-debit-cards\/.*crossmint.*\.md$/,
    pattern: /"\*\*Choose a chain\*\*" select "\*\*Xion\*\*"/g,
  },
  { reason: "third-party repository URL", pattern: /github\.com\/subquery\/[^\s)]*\/XION\//g },
  { reason: "code that accepts the old ticker", pattern: /denom === "XION"/g },
];

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).split("\0").filter(Boolean);
const files = git("ls-files", "-z");
const allowed = [];
const problems = [];

function check(file, line, text) {
  for (const hit of text.matchAll(NAME)) {
    const rule = ALLOWED.find(
      ({ files: only, pattern }) =>
        (!only || only.test(file)) &&
        [...text.matchAll(pattern)].some(
          (m) => m.index <= hit.index && m.index + m[0].length >= hit.index + hit[0].length,
        ),
    );
    const from = Math.max(0, hit.index - 40);
    const excerpt = text.slice(from, hit.index + 44).trim();
    (rule ? allowed : problems).push({ where: line ? `${file}:${line}` : file, excerpt, reason: rule?.reason });
  }
}

for (const file of files) {
  if (file === SELF) continue;
  check(file, 0, file);
  if (!/\.(md|ya?ml|json|txt|svg)$/.test(file)) continue;
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((text, i) => check(file, i + 1, text));
}

if (process.argv.includes("--list")) {
  for (const { where, reason, excerpt } of allowed) console.log(`allowed  ${where}  [${reason}]  ${excerpt}`);
}
const counts = {};
for (const { reason } of allowed) counts[reason] = (counts[reason] ?? 0) + 1;
console.log(`${allowed.length} allowed:`);
for (const [reason, n] of Object.entries(counts)) console.log(`  ${n}  ${reason}`);

if (problems.length) {
  console.error(`\n${problems.length} not allowed. Write "Verona", or add a rule to ${SELF} for a technical identifier:`);
  for (const { where, excerpt } of problems) console.error(`  ${where}  ${excerpt}`);
  process.exit(1);
}
