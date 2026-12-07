// Best AI Video Formula for Animation — entry program (Node 22, stdlib only).
//
// The entry is a compact, repeatable formula (not a one-liner): a prompt
// template, a workflow, a tool chain and exact settings that lock one
// character, one sound and one look across every scene, applied scene by
// scene to the Milo the Orange Cat story from the bounty. Milo's locks
// are a fixed character sheet plus seed 424242 plus the same reference
// image in every prompt; the sound locks are one voice per character,
// a rain-and-piano design and one music plan; quality locks are 9:16,
// 24fps, one Pixar-style 3D look and one LUT. At 811 characters it fits
// the gate of 1-1000 characters of UTF-8 text.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const TEXT = [
  'FORMULA: [CHARACTER] Milo, small orange tabby, big green eyes, blue knitted scarf | [SEED] 424242 fixed | [REF] ref-milo.png in every prompt.',
  "TEMPLATE: 'Pixar-style 3D, 9:16, 24fps, soft warm light, [SCENE], Milo [ACTION], seed 424242, ref image attached'.",
  'TOOLS: Midjourney (stills) + Runway Gen-4 (motion) + ElevenLabs (Milo voice: warm, childlike) + CapCut (edit).',
  'WORKFLOW: 1) lock sheet, seed, ref; 2) stills per scene; 3) animate 5s clips, slow push-in; 4) voice, SFX, score; 5) one LUT grade.',
  'SOUND: rain loop, gentle piano, same Milo meow voice every scene.',
  'SCENES: 1) Milo walks in rain, lantern unlit; 2) lantern glows gold, rain turns to sparkles; 3) Milo shares the light under one umbrella.',
  'CONSISTENCY: same seed, ref, voice, LUT and style line in every prompt; re-check scarf and eyes each scene.',
].join('\n');

// The sealed scorer takes 1-1000 characters of UTF-8 text, not only
// white space. A bad text must fail here, loudly, instead of scoring
// zero in silence at the judge.
function checkText(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`text must be 1-1000 chars, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error('text must not be blank or whitespace-only');
  }
  if (text.startsWith(' ') || text.endsWith(' ') || text.endsWith('\n')) {
    throw new Error('text must not start or end with whitespace');
  }
  if (text.includes('\t') || text.includes('  ')) {
    throw new Error('text must not contain tabs or double spaces (use single spaces only)');
  }
}

checkText(TEXT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, TEXT, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different text.
const landed = readFileSync(dest, 'utf8');
if (landed !== TEXT) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(TEXT)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${TEXT.length} chars, ${TEXT.split('\n').length} lines)`);
