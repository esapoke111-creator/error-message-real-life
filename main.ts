import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  'Error 404: Motivation not found. You opened the fridge four times hoping snacks would respawn; please close the tab and go to bed.';

const words = line.trim().split(/\s+/).length;
if (line.trim().length === 0 || [...line].length > 180 || words > 25) {
  throw new Error(`entry must be 1-180 characters and at most 25 words, got ${[...line].length} chars / ${words} words`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n');
