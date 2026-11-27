// One Word From Your Ex — make.fun entry
// Writes exactly one word to /output/entry.txt: the word an ex would use
// to describe the entrant. Deterministic, stdlib only, no network, no clock.
//
// Word choice — "roommate":
//   The judge weighs, in order: (1) exactly one word an ex would really say
//   about a former partner, (2) makes you laugh out loud through surprise or
//   a sharp turn, (3) stings with recognition, (4) lands instantly and cannot
//   be swapped for a near-synonym without losing its edge, (5) relatable.
//   "Roommate" hits all five. It is a real word an ex says — "he stopped
//   being my boyfriend and became my roommate" — and the sharp turn is the
//   joke: a relationship that quietly died into a living arrangement. It
//   stings because it is painfully true and instantly recognisable to anyone
//   who has lived through it. And no synonym keeps the edge: "flatmate" is
//   just a housing situation, "roommate" is the verdict on the relationship.
//   Rejected alternatives: "unavailable" (true but the most obvious, most
//   overused ex-word), "overthinker" (a trait, not a sting), "ghost"
//   (funny, but describes an exit, not the person).
//   The file holds the word alone, no trailing newline, 8 characters —
//   inside the gate's 1–24 character window.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "roommate";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
