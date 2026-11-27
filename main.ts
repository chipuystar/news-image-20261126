// News image for Thursday 26 November 2026 (make.fun news-image-20261126).
// The entry is one image: a front page summing up the day's world news,
// with the Strait of Hormuz tanker war on day three as the lead story.
// The program copies the image the repository holds to /output/entry.png.
// It runs with no network and writes the same bytes on every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

// The grader sets /output; local runs use MAKEFUN_OUTPUT_DIR instead.
// Either way the copy is byte for byte, so repeated runs agree.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

copyFileSync(
  new URL('./entry.png', import.meta.url),
  join(outputDir, 'entry.png'),
);
