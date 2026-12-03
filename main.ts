// Entry program for the make.fun news image contest of 3 December 2026.
// The poster for that day sits beside this file as entry.png; the program
// copies it into the output folder under the same name. Node standard
// library only, no network, and the same bytes come out on every run.
//
// Local check, standing in for the grader container:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const here = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

copyFileSync(here, join(outDir, 'entry.png'));

// The copy always happens; this second pass only warns. It reads the
// picture's opening bytes and names, on stderr, every contest limit the
// file sits past, so a local run shows trouble before submission does.
const MAX_BYTES = 1048576;
const MAX_EDGE = 1024;

function pngSize(b: Uint8Array): { w: number; h: number } | null {
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 24 || !sig.every((v, i) => b[i] === v)) return null;
  if (String.fromCharCode(b[12]!, b[13]!, b[14]!, b[15]!) !== 'IHDR') return null;
  const be32 = (at: number) => ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  return { w: be32(16), h: be32(20) };
}

function jpegSize(b: Uint8Array): { w: number; h: number } | null {
  if (b.length < 4 || b[0] !== 0xff || b[1] !== 0xd8) return null;
  const be16 = (at: number) => (b[at]! << 8) | b[at + 1]!;
  let at = 2;
  while (at + 4 <= b.length) {
    if (b[at] !== 0xff) return null;
    const marker = b[at + 1]!;
    if (marker === 0xff) { at += 1; continue; }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) { at += 2; continue; }
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      if (at + 9 > b.length) return null;
      return { w: be16(at + 7), h: be16(at + 5) };
    }
    if (marker === 0xd9 || marker === 0xda) return null;
    at += 2 + be16(at + 2);
  }
  return null;
}

const bytes = readFileSync(here);
const size = pngSize(bytes) ?? jpegSize(bytes);
const problems: string[] = [];
if (bytes.length > MAX_BYTES) problems.push(`entry.png is ${bytes.length} bytes, past the ${MAX_BYTES} byte cap`);
if (size === null) problems.push('entry.png is neither a PNG nor a JPEG with a readable size');
else if (size.w > MAX_EDGE || size.h > MAX_EDGE) problems.push(`entry.png is ${size.w}x${size.h} pixels, past the ${MAX_EDGE}x${MAX_EDGE} cap`);
else if (size.w < 1 || size.h < 1) problems.push(`entry.png is ${size.w}x${size.h} pixels, under the 1x1 minimum`);
for (const line of problems) console.error(`picture limit: ${line}`);
