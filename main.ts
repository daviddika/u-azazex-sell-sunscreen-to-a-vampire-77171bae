// make.fun "Sell Sunscreen to a Vampire" entry (Node 22, standard library only).
// One line, at most 199 characters, that sells sunscreen to a vampire.
// The pitch: the vampire's actual problem is not the dark — it is daylight
// itself, so SPF 50 is sold as a daylight passport, not as sunburn cream.
// No coffin, mirror or garlic joke: the twist is brunch, the one sunny
// meal a vampire can never have without protection, and the closing riff
// turns "suns out, guns out" into a vampire's own slogan.
// Deterministic, no network: the line below is a constant, and the program
// writes exactly those bytes to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR)
// on every run, with no trailing newline so the character count is exact.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "SPF 50: the one cream that lets a vampire do brunch in daylight without bursting into flames — sun's out, fangs out.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
