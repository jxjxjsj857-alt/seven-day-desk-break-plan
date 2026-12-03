// Seven-Day Desk-Break Plan entry (Node 22, standard library only): it writes one
// fixed text, a day-by-day seven-day desk-break plan for office workers, to
// /output/entry.txt. The gate takes UTF-8 text of 1 to 1,000 characters that is not
// only white space, and the judge reads exactly the bytes written, line ends
// included, so the text is kept at 990 characters with no trailing newline.
// The program runs twice with no network, and both runs must write the same bytes.
// Each day is one routine of five minutes or less, no equipment, at the desk:
// exact moves with reps and holds, a time of day, and a daily closer of eye rest
// plus a breathing reset. Every move is gentle and seated or standing at the desk;
// the header tells the reader to stop any move that hurts.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINES = [
  '7-Day Desk-Break Plan: 5 min a day, no equipment, at your desk. Move gently; stop if it hurts.',
  'Day 1 10:30 - Neck and shoulders: chin tucks x10 (3s); shoulder rolls x10 each way; ear-to-shoulder 20s a side.',
  'Day 2 15:00 - Chest and upper back: hands clasped behind back, lift 15s x3; shoulder-blade squeezes x10 (3s); arm across chest 20s a side.',
  'Day 3 10:30 - Eyes and jaw: look 20 feet away 20s; slow blinks x10; jaw open-close x5; slow neck turns x5 each way.',
  'Day 4 15:00 - Hands and wrists: wrist circles x10 each way; finger spreads x10; prayer stretch 15s x2; shake hands loose 10s.',
  'Day 5 11:00 - Lower back and hips (standing): hands on hips, side bends x5 each way; knee lifts x5 a side; calf raises x10.',
  'Day 6 15:00 - Posture and core: belly button in, hold 10s x5; shoulder-blade squeezes x10; chin tucks x10.',
  'Day 7 10:30 - Full reset: repeat your favourite Day 1-6 move twice, then arms overhead 20s.',
  'Every day ends with: look 20 feet away 20s, then 4 slow breaths, in 4s, out 6s.',
];

const TEXT = LINES.join('\n');

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT);
