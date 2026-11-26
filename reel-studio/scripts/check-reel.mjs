// Measures a finished reel, then builds a sheet of frames to look at.
// Usage: node scripts/check-reel.mjs <reel.mp4> <words.json> [maxStillSeconds] [maxMoving]
// The two numbers come from style.md (defaults: 1 second, 2 things).
import { execFileSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";

const [video, wordsPath, stillArg, movingArg] = process.argv.slice(2);
const maxStill = Number(stillArg ?? 1);
const maxMoving = Number(movingArg ?? 2);
const W = 108;
const H = 192;
const FPS = 30;
const CAPTION_TOP = Math.round((1300 / 1920) * H); // captions always change; judge the picture above them

const raw = execFileSync(
  "ffmpeg",
  ["-loglevel", "error", "-i", video, "-vf", `scale=${W}:${H},format=gray`, "-f", "rawvideo", "-"],
  { maxBuffer: 1 << 30 },
);
const frames = raw.length / (W * H);
const px = (f, x, y) => raw[f * W * H + y * W + x];

// Share of the picture (above the captions) that differs between two frames.
const changed = (a, b) => {
  let n = 0;
  for (let y = 0; y < CAPTION_TOP; y++) for (let x = 0; x < W; x++) if (Math.abs(px(a, x, y) - px(b, x, y)) > 12) n++;
  return n / (W * CAPTION_TOP);
};

// Number of separate things moving between two frames: connected groups of changed blocks.
const moving = (a, b) => {
  const B = 6;
  const cols = Math.ceil(W / B);
  const rows = Math.ceil(CAPTION_TOP / B);
  const grid = new Uint8Array(cols * rows);
  for (let y = 0; y < CAPTION_TOP; y++)
    for (let x = 0; x < W; x++)
      if (Math.abs(px(a, x, y) - px(b, x, y)) > 12) grid[Math.floor(y / B) * cols + Math.floor(x / B)] = 1;
  let groups = 0;
  for (let i = 0; i < grid.length; i++) {
    if (grid[i] !== 1) continue;
    groups++;
    const stack = [i];
    grid[i] = 2;
    while (stack.length) {
      const c = stack.pop();
      const cx = c % cols;
      const cy = Math.floor(c / cols);
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const nx = cx + dx;
          const ny = cy + dy;
          if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
          const k = ny * cols + nx;
          if (grid[k] === 1) {
            grid[k] = 2;
            stack.push(k);
          }
        }
    }
  }
  return groups;
};

const step = FPS / 2;
const report = { video, seconds: frames / FPS, deadSpots: [], tooBusy: [], samples: [] };
let stillSince = null;
for (let f = step; f < frames; f += step) {
  const share = changed(f - step, f);
  // "Moving right now": this frame against the one three frames later.
  const later = Math.min(frames - 1, f + 3);
  const things = moving(f, later);
  const nowShare = changed(f, later);
  report.samples.push({ t: f / FPS, changedSinceLast: +share.toFixed(4), movingNow: things, changingNow: +nowShare.toFixed(4) });
  if (share < 0.002) {
    stillSince ??= (f - step) / FPS;
  } else if (stillSince !== null) {
    if ((f - step) / FPS - stillSince > maxStill) report.deadSpots.push({ from: stillSince, to: (f - step) / FPS });
    stillSince = null;
  }
  if (things > maxMoving) report.tooBusy.push({ t: f / FPS, why: `${things} things moving` });
  else if (nowShare > 0.5) report.tooBusy.push({ t: f / FPS, why: `${Math.round(nowShare * 100)}% of the picture changing` });
}
if (stillSince !== null && frames / FPS - stillSince > maxStill) report.deadSpots.push({ from: stillSince, to: frames / FPS });

// Sound: the audio must run past the last word.
const audio = Number(
  execFileSync("ffprobe", ["-v", "error", "-select_streams", "a:0", "-show_entries", "stream=duration", "-of", "csv=p=0", video])
    .toString()
    .trim(),
);
const words = JSON.parse(fs.readFileSync(wordsPath, "utf8")).words;
const lastWord = words[words.length - 1].end;
report.sound = { audioSeconds: audio, lastWordEnds: lastWord, ok: audio >= lastWord + 0.1 };

// A sheet of frames every half second, with their times.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "reel-check-"));
execFileSync("ffmpeg", ["-loglevel", "error", "-i", video, "-vf", `select='not(mod(n,${step}))',scale=540:-1`, "-vsync", "vfr", path.join(tmp, "f%03d.png")]);
const shots = fs.readdirSync(tmp).sort().map((name, i) => `${path.join(tmp, name)}=${(i * 0.5).toFixed(1)} s`);
const sheet = video.replace(/\.mp4$/, ".check.png");
execFileSync("node", ["scripts/make-sheet.mjs", sheet, ...shots], { stdio: "inherit", env: { ...process.env, SHEET_COLUMNS: "8" } });
fs.rmSync(tmp, { recursive: true, force: true });

fs.writeFileSync(video.replace(/\.mp4$/, ".check.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ seconds: report.seconds, deadSpots: report.deadSpots, tooBusy: report.tooBusy, sound: report.sound }, null, 2));
console.log(report.samples.map((s) => `${s.t.toFixed(1)}s since-last ${(s.changedSinceLast * 100).toFixed(1)}%  moving ${s.movingNow}  now ${(s.changingNow * 100).toFixed(1)}%`).join("\n"));
