// REF, Seed, Voice, QC — a dense character-consistency formula.
// Five numbered locks: reference, prompt, continuity, voice, quality.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const steps: string[] = [
  "1 LOCK: make a front/side/three-quarter/expression sheet for [name: age, face, hair, outfit, palette, proportions]; save as REF and reuse it every shot, never redesign.",
  "2 PROMPT: '[REF character], [action/emotion], [place/props], [wide/medium/close shot], 35mm, [lighting], [style], same outfit/palette; negative: new face, extra fingers, costume change, text.'",
  "3 CONTINUITY: same seed + REF image (LoRA/adapter if available), fixed wardrobe/prop/background bible, match eyeline and screen direction, bridge cuts on the same pose.",
  "4 VOICE: one voice profile [age/accent/pitch/pace]; record all lines first, at most 12 words per shot, lip-sync to the waveform, room tone throughout, music ducked under dialogue, SFX on action.",
  "5 QC: reject face drift and flicker, fix hands, reshoot only failed shots, interpolate to 24fps, upscale 2x, export 1080x1920 H.264; check first/middle/last frames against REF.",
];

const formula = steps.join(" ");
if (formula.length > 1000) throw new Error(`formula is ${formula.length} chars, gate is 1000`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), formula + "\n", "utf8");
console.log(`${formula.length}/1000 chars`);
