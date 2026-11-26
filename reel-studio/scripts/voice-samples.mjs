// Makes one sample sentence in three Kokoro voices, saved to voice-samples/.
import { KokoroTTS } from "kokoro-js";

const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", {
  dtype: "fp32",
  device: "cpu",
});
const text =
  "Here is how this voice sounds on a reel: clear, steady, and easy to follow from the first word.";
for (const voice of process.argv.slice(2)) {
  const audio = await tts.generate(text, { voice });
  await audio.save(`voice-samples/${voice}.wav`);
  console.log("saved", voice);
}
