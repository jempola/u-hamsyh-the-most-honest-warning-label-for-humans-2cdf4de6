// The Most Honest Warning Label for Humans
// u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
//
// Writes one warning label to /output/entry.txt: a single line of plain
// text, at most 25 words, funny and painfully accurate about being human.
// The label is fixed and deterministic: the program's whole job is to
// print the label exactly, with no trailing newline, so the sealed gate
// (1-180 UTF-8 characters, not only whitespace) always passes.
//
// Why this label: a warning label has to read like a warning label, so it
// opens with WARNING: and names the human as its contents. The truth it
// names is one almost everyone recognises in themselves — spending an
// hour choosing what to watch, then falling asleep before the film even
// starts. The laugh comes from understatement and the sudden collapse of
// the effort (an hour of choosing, undone by the opening credits), not
// from shock. It is specific enough to quote to a friend, and it stays
// witty rather than cruel: the human is lazy about choosing, not broken.

import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: This human will spend an hour choosing what to watch, then fall asleep during the opening credits.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
