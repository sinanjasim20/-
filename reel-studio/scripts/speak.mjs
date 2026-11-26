// Speaks a script with Kokoro, one sentence at a time, into one WAV file.
// Usage: node scripts/speak.mjs <script.txt> <voice> <out.wav> [pauseSeconds]
// script.txt holds one sentence per line. Also writes <out>.sentences.json
// with the start and end of every sentence, in seconds.
import fs from "fs";
import { KokoroTTS } from "kokoro-js";
import { KOKORO_DTYPE, KOKORO_MODEL } from "./voice-config.mjs";

const [scriptPath, voice, outPath, pauseArg] = process.argv.slice(2);
if (!scriptPath || !voice || !outPath) {
  console.error("Usage: node scripts/speak.mjs <script.txt> <voice> <out.wav> [pauseSeconds]");
  process.exit(1);
}
const pauseSeconds = pauseArg ? Number(pauseArg) : 0.28;
const sentences = fs
  .readFileSync(scriptPath, "utf8")
  .split("\n")
  .map((s) => s.trim())
  .filter(Boolean);

const tts = await KokoroTTS.from_pretrained(KOKORO_MODEL, { dtype: KOKORO_DTYPE, device: "cpu" });

// Trim silence at both ends of a sentence so the pauses between them are ours.
const trim = (samples, rate) => {
  const threshold = 0.004;
  const pad = Math.round(rate * 0.03);
  let start = 0;
  let end = samples.length - 1;
  while (start < end && Math.abs(samples[start]) < threshold) start++;
  while (end > start && Math.abs(samples[end]) < threshold) end--;
  return samples.subarray(Math.max(0, start - pad), Math.min(samples.length, end + pad));
};

let rate = 24000;
const parts = [];
const marks = [];
let cursor = Math.round(rate * 0.1); // short lead-in
parts.push(new Float32Array(cursor));
for (const [i, text] of sentences.entries()) {
  const audio = await tts.generate(text, { voice });
  rate = audio.sampling_rate;
  const samples = trim(audio.audio, rate);
  marks.push({ text, start: cursor / rate, end: (cursor + samples.length) / rate });
  parts.push(samples);
  cursor += samples.length;
  const gap = Math.round(rate * (i === sentences.length - 1 ? 0.35 : pauseSeconds));
  parts.push(new Float32Array(gap));
  cursor += gap;
}

const total = parts.reduce((n, p) => n + p.length, 0);
const pcm = Buffer.alloc(44 + total * 2);
pcm.write("RIFF", 0);
pcm.writeUInt32LE(36 + total * 2, 4);
pcm.write("WAVEfmt ", 8);
pcm.writeUInt32LE(16, 16);
pcm.writeUInt16LE(1, 20);
pcm.writeUInt16LE(1, 22);
pcm.writeUInt32LE(rate, 24);
pcm.writeUInt32LE(rate * 2, 28);
pcm.writeUInt16LE(2, 32);
pcm.writeUInt16LE(16, 34);
pcm.write("data", 36);
pcm.writeUInt32LE(total * 2, 40);
let offset = 44;
for (const part of parts) {
  for (const s of part) {
    pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, s)) * 32767), offset);
    offset += 2;
  }
}
fs.writeFileSync(outPath, pcm);
fs.writeFileSync(
  outPath.replace(/\.wav$/, ".sentences.json"),
  JSON.stringify({ duration: total / rate, sentences: marks }, null, 2),
);
console.log(`Saved ${outPath} (${(total / rate).toFixed(2)} s, ${sentences.length} sentences)`);
