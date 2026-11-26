import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bubble, Chip } from "../../lib/Bubble";
import { drop, fr, land, mix, punch } from "../../lib/motion";
import { theme } from "../../lib/theme";

const chips = [
  { text: "interview", left: 96, top: 336, at: 13.63 },
  { text: "meeting", left: 560, top: 372, at: 13.69 },
  { text: "deadline", left: 60, top: 1000, at: 13.9 },
  { text: "teamwork", left: 520, top: 1000, at: 13.96 },
];

// "Unlock your English with Nova Center."
export const Scene4: React.FC<{ start: number }> = ({ start }) => {
  const frame = useCurrentFrame() + start;
  const enter = land(frame, start, 6);
  const open = punch(frame, fr(13.02), 6);
  const fall = drop(frame, fr(13.25), 11);
  const english = fr(13.63);
  const hit = punch(frame, english, 9);
  const brand = fr(14.48);

  return (
    <AbsoluteFill style={{ opacity: land(frame, start, 3), translate: `0px ${mix(enter, 60, 0)}px` }}>
      {chips.map((chip) => {
        const out = land(frame, fr(chip.at), 8);
        return (
          <Chip
            key={chip.text}
            color={theme.text}
            style={{
              left: mix(out, 400, chip.left),
              top: mix(out, 640, chip.top),
              opacity: land(frame, fr(chip.at), 2),
              scale: mix(out, 0.5, 1),
            }}
          >
            {chip.text}
          </Chip>
        );
      })}

      <div
        style={{
          position: "absolute",
          left: 150,
          top: 500,
          width: 700,
          height: 380,
          backgroundColor: theme.bg,
          borderRadius: 56,
          scale: 1 + 0.05 * Math.sin(Math.PI * land(frame, english, 9)),
        }}
      >
        <Bubble width={700} height={380} color={frame >= english ? theme.accent : theme.text} />
        <div
          style={{
            position: "absolute",
            left: 0,
            width: 700,
            top: 108,
            textAlign: "center",
            fontSize: 124,
            fontWeight: 700,
            lineHeight: 1.2,
            color: frame >= english ? theme.accent : theme.text,
            scale: mix(hit, 0.9, 1),
          }}
        >
          English
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 700,
          top: 380,
          width: 140,
          height: 190,
          opacity: 1 - land(frame, fr(13.25) + 8, 3),
          translate: `${40 * fall}px ${520 * fall}px`,
          rotate: `${28 * fall}deg`,
        }}
      >
        <svg
          width={140}
          height={110}
          viewBox="0 0 140 110"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transformOrigin: "108px 96px",
            translate: `0px ${-16 * open}px`,
            rotate: `${32 * open}deg`,
          }}
        >
          <path d="M 32 110 V 60 A 38 38 0 0 1 108 60 V 110" fill="none" stroke={theme.text} strokeWidth={18} strokeLinecap="round" />
        </svg>
        <div style={{ position: "absolute", left: 0, top: 86, width: 140, height: 104, borderRadius: 24, backgroundColor: theme.accent }} />
        <div style={{ position: "absolute", left: 60, top: 118, width: 20, height: 40, borderRadius: 10, backgroundColor: theme.bg }} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 80,
          width: 860,
          top: 1110,
          textAlign: "center",
          fontSize: 104,
          fontWeight: 700,
          lineHeight: 1.15,
          opacity: land(frame, brand, 3),
          scale: mix(punch(frame, brand, 9), 0.7, 1),
        }}
      >
        Nova Center
      </div>
      <div
        style={{
          position: "absolute",
          left: 510 - 300 * land(frame, fr(14.78), 10),
          top: 1244,
          width: 600 * land(frame, fr(14.78), 10),
          height: 12,
          borderRadius: 6,
          backgroundColor: theme.accent,
        }}
      />
    </AbsoluteFill>
  );
};
