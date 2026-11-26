import { AbsoluteFill, useCurrentFrame } from "remotion";
import { drop, fr, land, mix, punch } from "../../lib/motion";
import { theme } from "../../lib/theme";

const bars = [
  { width: 520, top: 150, at: 3.59 },
  { width: 660, top: 206, at: 3.83 },
  { width: 420, top: 262, at: 4.31 },
];

// "Today's job market demands real English, not just textbook rules."
export const Scene2: React.FC<{ start: number; end: number }> = ({ start, end }) => {
  const frame = useCurrentFrame() + start;
  const enter = land(frame, start, 7);
  const exit = land(frame, end - 4, 4);
  const real = fr(4.85);
  const english = fr(5.17);
  const checked = land(frame, english, 7);
  const book = fr(5.89);
  const strike = land(frame, fr(6.32), 9);
  const fall = drop(frame, fr(6.83), 9);

  return (
    <AbsoluteFill style={{ opacity: Math.min(land(frame, start, 3), 1 - exit), translate: `0px ${mix(enter, 60, 0) - 50 * exit}px` }}>
      <div style={{ position: "absolute", left: 80, top: 270, fontSize: 70, fontWeight: 700, lineHeight: 1.15 }}>
        Today&rsquo;s job market
      </div>

      <div
        style={{
          position: "absolute",
          left: 80,
          top: 430,
          width: 860,
          height: 520,
          boxSizing: "border-box",
          border: `6px solid ${theme.text}`,
          borderRadius: 44,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 44,
            top: 44,
            backgroundColor: theme.text,
            color: theme.bg,
            borderRadius: 40,
            padding: "8px 28px",
            fontSize: 38,
            fontWeight: 700,
          }}
        >
          Hiring
        </div>
        {bars.map((bar) => (
          <div
            key={bar.top}
            style={{
              position: "absolute",
              left: 44,
              top: bar.top,
              height: 26,
              borderRadius: 13,
              width: bar.width * land(frame, fr(bar.at), 8),
              backgroundColor: theme.text,
              opacity: 0.28,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: 34,
            top: 340,
            width: 780,
            height: 132,
            boxSizing: "border-box",
            border: `6px solid ${frame >= english ? theme.accent : theme.text}`,
            borderRadius: 30,
            opacity: land(frame, real, 3),
            scale: mix(punch(frame, real, 8), 0.8, 1) + 0.04 * Math.sin(Math.PI * checked),
          }}
        >
          <svg width={72} height={72} viewBox="0 0 72 72" style={{ position: "absolute", left: 28, top: 24 }}>
            <rect x={4} y={4} width={64} height={64} rx={16} fill="none" stroke={frame >= english ? theme.accent : theme.text} strokeWidth={6} />
            <path
              d="M 18 37 L 31 50 L 55 23"
              fill="none"
              stroke={theme.accent}
              strokeWidth={9}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - checked}
            />
          </svg>
          <div style={{ position: "absolute", left: 128, top: 22, fontSize: 58, fontWeight: 700 }}>Real English</div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 310,
          top: 1010,
          width: 400,
          height: 220,
          opacity: land(frame, book, 3) * (1 - 0.55 * fall),
          translate: `0px ${mix(land(frame, book, 8), 90, 0) + 26 * fall}px`,
          rotate: `${-5 * fall}deg`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxSizing: "border-box",
            border: `6px solid ${theme.text}`,
            borderRadius: 18,
          }}
        />
        <div style={{ position: "absolute", left: 44, top: 0, width: 6, height: 220, backgroundColor: theme.text }} />
        <div style={{ position: "absolute", left: 82, top: 50, fontSize: 46, fontWeight: 600, lineHeight: 1.25 }}>
          Textbook
          <br />
          rules
        </div>
        <svg width={460} height={280} viewBox="0 0 460 280" style={{ position: "absolute", left: -30, top: -30 }}>
          <path
            d="M 10 250 L 450 30"
            stroke={theme.accent}
            strokeWidth={14}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - strike}
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
