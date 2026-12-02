/**
 * Builds the hero video files from assets/hero.mp4:
 *   public/video/hero.mp4  (H.264)   public/video/hero.webm (VP9)   public/video/hero-poster.jpg
 *
 * Usage: 1. put the brand video at assets/hero.mp4   2. npm run video
 * Audio is stripped (the hero is always muted) and each file targets < 6 MB.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import ffmpeg from "ffmpeg-static";

const SRC = process.argv[2] ?? "assets/hero.mp4";
const OUT = "public/video";
const LIMIT = 6 * 1024 * 1024;

if (!existsSync(SRC)) {
  console.error(`Missing ${SRC}. Add the brand video there, then run "npm run video" again.`);
  process.exit(1);
}
mkdirSync(OUT, { recursive: true });
const run = (args) => execFileSync(ffmpeg, ["-y", "-loglevel", "error", ...args], { stdio: "inherit" });
const scale = "scale='min(1920,iw)':-2";
const mb = (f) => (statSync(f).size / 1024 / 1024).toFixed(2) + " MB";

/** Re-encode with a stronger compression step until the file fits. */
function encode(file, argsFor, steps) {
  for (const crf of steps) {
    run(["-i", SRC, "-an", "-vf", scale, ...argsFor(crf), file]);
    console.log(`${file}  crf ${crf}  ${mb(file)}`);
    if (statSync(file).size <= LIMIT) return;
  }
  console.warn(`! ${file} is still over 6 MB. Consider a shorter loop.`);
}

encode(`${OUT}/hero.mp4`, (crf) => ["-c:v", "libx264", "-preset", "slow", "-crf", crf, "-pix_fmt", "yuv420p", "-movflags", "+faststart"], ["25", "28", "31"]);
encode(`${OUT}/hero.webm`, (crf) => ["-c:v", "libvpx-vp9", "-crf", crf, "-b:v", "0", "-row-mt", "1", "-cpu-used", "2"], ["36", "40", "44"]);
run(["-i", SRC, "-frames:v", "1", "-vf", scale, "-q:v", "3", `${OUT}/hero-poster.jpg`]);
console.log(`${OUT}/hero-poster.jpg  ${mb(`${OUT}/hero-poster.jpg`)}`);
