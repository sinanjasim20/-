import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bubble, Chip } from "../../lib/Bubble";
import { fr, land, mix, punch } from "../../lib/motion";
import { theme } from "../../lib/theme";

const chips = [
  { text: "interview", left: 44, top: 44, at: 0.17 },
  { text: "experience", left: 366, top: 58, at: 0.33 },
  { text: "deadline", left: 78, top: 172, at: 0.5 },
  { text: "meeting", left: 400, top: 186, at: 0.66 },
  { text: "teamwork", left: 44, top: 300, at: 0.82 },
  { text: "salary", left: 380, top: 314, at: 0.98 },
];

// "You know the words, yet you still hesitate to speak."
export const Scene1: React.FC<{ start: number; end: number }> = ({ start, end }) => {
  const frame = useCurrentFrame() + start;
  const hesitate = fr(1.84);
  const stuck = land(frame, hesitate, 6);
  const exit = land(frame, end - 4, 4);

  return (
    <AbsoluteFill style={{ opacity: 1 - exit, translate: `0px ${-50 * exit}px` }}>
      <div style={{ position: "absolute", left: 80, top: 262, fontSize: 70, fontWeight: 700, lineHeight: 1.15 }}>
        <div>You know the words.</div>
        <div
          style={{
            opacity: land(frame, fr(1.46), 4),
            translate: `0px ${mix(land(frame, fr(1.46), 7), 40, 0)}px`,
          }}
        >
          Still, you{" "}
          <span style={{ color: frame >= hesitate ? theme.accent : theme.text }}>hesitate.</span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 80,
          top: 600,
          width: 780,
          height: 440,
          transformOrigin: "110px 520px",
          scale: 1 - 0.07 * stuck,
        }}
      >
        <Bubble width={780} height={440} color={theme.text} progress={land(frame, 0, 16)} />
        {chips.map((chip, i) => {
          const shake = frame >= hesitate && frame < hesitate + 14 ? Math.sin((frame - hesitate) * 2.4 + i) * 7 : 0;
          return (
            <Chip
              key={chip.text}
              color={theme.text}
              style={{
                left: chip.left,
                top: chip.top,
                opacity: land(frame, fr(chip.at), 3) * (1 - 0.6 * stuck),
                scale: mix(punch(frame, fr(chip.at), 7), 0.4, 1),
                translate: `${shake}px 0px`,
              }}
            >
              {chip.text}
            </Chip>
          );
        })}
      </div>

      {[0, 1, 2].map((i) => {
        const at = hesitate + i * 3;
        const beat = Math.max(0, Math.sin(((frame - hesitate) / 30) * Math.PI * 3.2 - i * 0.9));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 300 + i * 84,
              top: 1118,
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: theme.accent,
              scale: punch(frame, at, 7) * (1 + 0.4 * beat),
              translate: `0px ${-16 * beat}px`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
