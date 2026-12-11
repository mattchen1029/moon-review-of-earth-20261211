// The Moon's Review of Earth
// make.fun bounty: u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e
//
// The whole submission is one line: the Moon, after watching Earth for
// four billion years, files its review. The line has to be concrete —
// something only the Moon would notice — and short enough to sting.
// This program writes that line to /output/entry.txt, where the grader
// reads it. Run it with: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The review, in the Moon's voice. One line, no notes or formatting.
// Four billion years of watching, distilled: the lights coming on
// city by city is the detail only the Moon would notice, and the
// verdict lands on the tenants, not the planet.
const REVIEW =
  "Four billion years of watching your lights blink on, one city at a time, and my review is: beautiful planet, terrible tenants.";

// Fail loudly instead of writing an invalid entry: the gate wants one
// non-empty line of 1 to 140 characters, so a review that is empty,
// wraps, or runs long would score nothing. Reject carriage returns
// too — a "\r" would split the line on some readers — and refuse a
// whitespace-only review, which would pass a length check while
// saying nothing.
if (!REVIEW.trim() || REVIEW.includes("\n") || REVIEW.includes("\r")) {
  throw new Error("review must be a single non-empty line");
}
if (REVIEW.length > 140) {
  throw new Error(`review is ${REVIEW.length} characters, over the 140 limit`);
}

// The grader reads /output/entry.txt. A local run may point somewhere
// else with OUTPUT_PATH, but the submitted run uses the default.
const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, REVIEW + "\n", "utf8");
console.log(REVIEW);
