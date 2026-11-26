// One-time (per machine) setup for the free voice:
// installs whisper.cpp + a timing model, and warms the Kokoro model cache.
// Run: npm run setup-voice
import path from "path";
import { downloadWhisperModel, installWhisperCpp } from "@remotion/install-whisper-cpp";
import { KokoroTTS } from "kokoro-js";
import { WHISPER_MODEL, WHISPER_PATH, WHISPER_VERSION, KOKORO_MODEL, KOKORO_DTYPE } from "./voice-config.mjs";

await installWhisperCpp({ to: WHISPER_PATH, version: WHISPER_VERSION });
await downloadWhisperModel({ model: WHISPER_MODEL, folder: WHISPER_PATH });
await KokoroTTS.from_pretrained(KOKORO_MODEL, { dtype: KOKORO_DTYPE, device: "cpu" });
console.log("Voice tools ready in", path.relative(process.cwd(), WHISPER_PATH));
