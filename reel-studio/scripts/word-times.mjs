// Times every word of a spoken script with Remotion's Whisper tooling.
// Usage: node scripts/word-times.mjs <audio.wav> <out.words.json>
// Needs <audio>.sentences.json from speak.mjs next to the audio.
// The script is the truth: its words and spelling are kept, and only the
// times come from what Whisper heard.
import { execFileSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
import { toCaptions, transcribe } from "@remotion/install-whisper-cpp";
import { WHISPER_MODEL, WHISPER_PATH, WHISPER_VERSION } from "./voice-config.mjs";

const [audioPath, outPath] = process.argv.slice(2);
if (!audioPath || !outPath) {
  console.error("Usage: node scripts/word-times.mjs <audio.wav> <out.words.json>");
  process.exit(1);
}
const { duration, sentences } = JSON.parse(
  fs.readFileSync(audioPath.replace(/\.wav$/, ".sentences.json"), "utf8"),
);

// Whisper needs a 16-bit, 16 kHz WAV file.
const tmp = path.join(os.tmpdir(), `reel-16k-${process.pid}.wav`);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", audioPath, "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le", tmp]);
const whisperCppOutput = await transcribe({
  inputPath: tmp,
  whisperPath: WHISPER_PATH,
  whisperCppVersion: WHISPER_VERSION,
  model: WHISPER_MODEL,
  tokenLevelTimestamps: true,
  printOutput: false,
});
fs.unlinkSync(tmp);
const { captions } = toCaptions({ whisperCppOutput });

// Merge Whisper's tokens into whole words (a leading space starts a word).
const heard = [];
for (const c of captions) {
  if (!c.text.trim()) continue;
  if (c.text.startsWith(" ") || heard.length === 0) {
    heard.push({ text: c.text.trim(), start: c.startMs / 1000, end: c.endMs / 1000 });
  } else {
    const last = heard[heard.length - 1];
    last.text += c.text;
    last.end = c.endMs / 1000;
  }
}

const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
const words = [];
for (const [sentenceIndex, sentence] of sentences.entries()) {
  const scriptWords = sentence.text.split(/\s+/).filter(Boolean);
  const pool = heard.filter(
    (h) => (h.start + h.end) / 2 >= sentence.start - 0.15 && (h.start + h.end) / 2 <= sentence.end + 0.15,
  );
  // Longest common subsequence between the script's words and the heard words.
  const n = scriptWords.length;
  const m = pool.length;
  const lcs = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i][j] =
        norm(scriptWords[i]) && norm(scriptWords[i]) === norm(pool[j].text)
          ? lcs[i + 1][j + 1] + 1
          : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }
  const timed = scriptWords.map((text) => ({ text, start: null, end: null, sentence: sentenceIndex }));
  for (let i = 0, j = 0; i < n && j < m; ) {
    if (norm(scriptWords[i]) === norm(pool[j].text) && norm(scriptWords[i])) {
      timed[i].start = pool[j].start;
      timed[i].end = pool[j].end;
      i++;
      j++;
    } else if (lcs[i + 1][j] >= lcs[i][j + 1]) i++;
    else j++;
  }
  // Words Whisper heard differently share the gap between their timed
  // neighbours, split by word length.
  for (let i = 0; i < n; ) {
    if (timed[i].start !== null) {
      i++;
      continue;
    }
    let k = i;
    while (k < n && timed[k].start === null) k++;
    let from = i === 0 ? sentence.start : timed[i - 1].end;
    const to = k === n ? sentence.end : timed[k].start;
    // No room left (Whisper heard "40%" for "40 percent"): share the
    // previous word's time as well.
    if (i > 0 && to - from < 0.12 * (k - i)) {
      i--;
      from = timed[i].start;
    }
    const lengths = timed.slice(i, k).map((w) => Math.max(1, norm(w.text).length));
    const sum = lengths.reduce((a, b) => a + b, 0);
    let t = from;
    for (let x = i; x < k; x++) {
      const span = ((to - from) * lengths[x - i]) / sum;
      timed[x].start = t;
      timed[x].end = t + span;
      t += span;
    }
    i = k;
  }
  // Keep every word inside its sentence and in order.
  let prev = sentence.start;
  for (const w of timed) {
    w.start = Math.min(Math.max(w.start, prev, sentence.start), sentence.end);
    w.end = Math.min(Math.max(w.end, w.start + 0.04), sentence.end + 0.05);
    prev = w.start;
  }
  words.push(...timed);
}
const round = (x) => Math.round(x * 1000) / 1000;
fs.writeFileSync(
  outPath,
  JSON.stringify(
    {
      duration,
      sentences: sentences.map((s) => ({ ...s, start: round(s.start), end: round(s.end) })),
      words: words.map((w) => ({ ...w, start: round(w.start), end: round(w.end) })),
    },
    null,
    2,
  ),
);
console.log(`Saved ${outPath}: ${words.length} words over ${duration.toFixed(2)} s`);
