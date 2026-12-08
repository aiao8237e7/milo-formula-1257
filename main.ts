import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Scene-locked animation formula for "Milo the Orange Cat and the Rain
// Lantern": a locked character sheet, a prompt template, a tool chain with
// exact settings, and the scene-by-scene application, from the first rainy
// street to the lantern's glow. Deterministic: the same text every run.
const FORMULA = `MILO AND THE RAIN LANTERN — SCENE-LOCKED FORMULA
LOCK (verbatim every prompt): Milo, small orange tabby, coat #E8853B, cream belly, 3 forehead stripes, white paws, green eyes, pink nose, white tail tip; seed 42, 24fps, 16:9.
TEMPLATE: [LOCK] + [scene] + [action] + [camera] + [light] + [sound]. Style: soft 3D, Pixar-like; teal night, amber lantern glow #FFB347.
S1 Rainy street, wide shot: Milo under an awning, rain -18dB. S2 Alley, close-up: wet whiskers, paws in puddles. S3 Lantern shop, medium shot: Milo reaches for the lantern; hum 60Hz begins. S4 The glow, slow push-in: amber light fills his face, rain fades, piano swells.
SOUND: rain -18dB all scenes; hum 60Hz from S3; piano 72bpm, C major; no dialogue, one soft meow.
TOOLS: Runway Gen-4 (720p) > Topaz 1080p > DaVinci: LUT Teal-Amber, sat +8, denoise.
NEG: no extra stripes, no colour shift, no second cat, no text, no blur.
CHECK: freeze S1 vs S4 — same stripes, eyes, nose; if drift, re-run shot with S1 as reference.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} characters to ${join(outDir, "entry.txt")}`);
