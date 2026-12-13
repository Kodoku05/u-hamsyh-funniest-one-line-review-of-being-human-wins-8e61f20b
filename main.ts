import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review = 'Beautiful world, awful controls: I bite my tongue, forget why I entered rooms, and leak when I sneeze. ★★☆☆☆';

try {
  const characters = [...review].length;
  if (characters < 1 || characters > 180 || !review.trim()) {
    throw new Error('Review must contain 1–180 code points and non-whitespace text.');
  }
  if (review.trim().split(/\s+/u).length > 25) {
    throw new Error('Review exceeds 25 words.');
  }
  if (!/[★☆]{5}$/u.test(review)) {
    throw new Error('Review must end with a five-star rating.');
  }
  // Keep the artifact on one line even if a future edit changes the literal.
  if (/[\r\n\u2028\u2029]/u.test(review)) {
    throw new Error('Review must remain on one line.');
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), review, 'utf8');
} catch (error) {
  console.error(`Unable to write entry: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
