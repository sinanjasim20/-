// Makes the small sound effects in code and saves them to public/sfx/.
// Run: node scripts/make-sfx.mjs
import fs from "fs";

const RATE = 44100;
const save = (name, seconds, fn) => {
  const n = Math.round(seconds * RATE);
  const buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(RATE, 24);
  buf.writeUInt32LE(RATE * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const t = i / RATE;
    const v = Math.max(-1, Math.min(1, fn(t, t / seconds)));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  fs.mkdirSync("public/sfx", { recursive: true });
  fs.writeFileSync(`public/sfx/${name}.wav`, buf);
};

// A phase-accumulating sweep, so the pitch can glide without clicks.
const sweep = (f0, f1, seconds) => {
  let phase = 0;
  return (p) => {
    phase += (2 * Math.PI * (f0 + (f1 - f0) * p)) / RATE;
    return Math.sin(phase);
  };
};
let seed = 7;
const noise = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

const pop = sweep(720, 380, 0.09);
save("pop", 0.09, (t, p) => pop(p) * Math.exp(-p * 5) * 0.8);

const tick = sweep(1900, 1500, 0.05);
save("tick", 0.05, (t, p) => (tick(p) * 0.6 + noise() * 0.25) * Math.exp(-p * 8));

const thud = sweep(150, 55, 0.22);
save("thud", 0.22, (t, p) => thud(p) * Math.exp(-p * 5) * 0.95);

let low = 0;
save("swish", 0.2, (t, p) => {
  low += (noise() - low) * (0.08 + 0.4 * p);
  return low * Math.sin(Math.PI * p) * 0.9;
});

const rise = sweep(420, 980, 0.24);
save("rise", 0.24, (t, p) => rise(p) * Math.sin(Math.PI * p) * 0.6);
console.log("Saved pop, tick, thud, swish and rise to public/sfx/");
