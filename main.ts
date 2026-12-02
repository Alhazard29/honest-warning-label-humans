// The Most Honest Warning Label for Humans — make.fun entry.
// Writes exactly one warning label, one line, to /output/entry.txt.
// The label is a single deterministic constant: no input, no randomness,
// no network, no environment reads — every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

// The label, revised: the first draft ended "right up until it is very
// much not fine" — wordy and flat. The tighter ending lands the
// understatement harder ("the exact moment it is not"), drops 3 words
// (21 -> 18) and 13 bytes (tie-break favours the smaller text), while
// keeping the classic warning-label voice ("Contents under pressure")
// and the universal truth (everyone insists they are fine until they
// suddenly are not).
const LABEL =
  "WARNING: Contents under pressure: this human will insist it is fine until the exact moment it is not.";

process.umask(0o022);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, { encoding: "utf8", mode: 0o644 });
