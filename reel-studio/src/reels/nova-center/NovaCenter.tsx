import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Captions } from "../../lib/Captions";
import "../../lib/fonts";
import { fr } from "../../lib/motion";
import { theme } from "../../lib/theme";
import { Scene1 } from "./Scene1";
import { Scene2 } from "./Scene2";
import { Scene3 } from "./Scene3";
import { Scene4 } from "./Scene4";
import timing from "./words.json";

export const NOVA_CENTER_FRAMES = 456;

// Scene cuts sit in the pauses between sentences.
const cuts = [0, fr(3.0), fr(7.38), fr(12.85), NOVA_CENTER_FRAMES];
const captionLines = [4, 3, 3, 3, 3, 2, 2, 3, 2, 2, 3, 3, 3, 3];

const effects = [
  { src: "sfx/thud.wav", at: 1.84, volume: 0.3 },
  { src: "sfx/tick.wav", at: 5.17, volume: 0.35 },
  { src: "sfx/swish.wav", at: 6.32, volume: 0.3 },
  { src: "sfx/pop.wav", at: 9.75, volume: 0.3 },
  { src: "sfx/tick.wav", at: 13.02, volume: 0.35 },
  { src: "sfx/rise.wav", at: 13.63, volume: 0.22 },
  { src: "sfx/thud.wav", at: 14.48, volume: 0.3 },
];

export const NovaCenter: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg, color: theme.text, fontFamily: theme.font }}>
      <Sequence name="1 Hesitate" from={cuts[0]} durationInFrames={cuts[1] - cuts[0]}>
        <Scene1 start={cuts[0]} end={cuts[1]} />
      </Sequence>
      <Sequence name="2 Job market" from={cuts[1]} durationInFrames={cuts[2] - cuts[1]} premountFor={30}>
        <Scene2 start={cuts[1]} end={cuts[2]} />
      </Sequence>
      <Sequence name="3 Live practice" from={cuts[2]} durationInFrames={cuts[3] - cuts[2]} premountFor={30}>
        <Scene3 start={cuts[2]} end={cuts[3]} />
      </Sequence>
      <Sequence name="4 Unlock" from={cuts[3]} durationInFrames={cuts[4] - cuts[3]} premountFor={30}>
        <Scene4 start={cuts[3]} />
      </Sequence>
      <Captions words={timing.words} lines={captionLines} />
      <Audio src={staticFile("nova-center/voice.wav")} />
      {effects.map((effect, i) => (
        <Audio key={i} from={fr(effect.at)} src={staticFile(effect.src)} volume={effect.volume} />
      ))}
    </AbsoluteFill>
  );
};
