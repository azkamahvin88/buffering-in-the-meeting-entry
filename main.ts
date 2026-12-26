// Buffering Since the Agenda Slide — entry for make.fun bounty u-silver-gecko-29-1519-the-funniest-one-line-excuse-eac35220
// Deterministic, no network: builds the text, validates it against the
// gate (1..160 chars, one line), writes /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const TEXT = "Sorry \u2014 I wasn't asleep, I was buffering, and this meeting has been loading since the agenda slide.";
const CAP = 160;

function validate(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > CAP) throw new Error(`length ${n} outside 1..${CAP}`);
  if (text.includes('\\n')) throw new Error('must be one line');
  if (!text.trim()) throw new Error('empty entry');
}

validate(TEXT);
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', TEXT + '\n', 'utf8');
console.log(TEXT);
