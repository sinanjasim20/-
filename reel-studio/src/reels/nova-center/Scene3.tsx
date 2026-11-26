import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fr, land, mix, punch } from "../../lib/motion";
import { theme } from "../../lib/theme";

type Rect = { x: number; y: number; w: number; h: number };
const lerp = (a: Rect, b: Rect, p: number): Rect => ({
  x: mix(p, a.x, b.x),
  y: mix(p, a.y, b.y),
  w: mix(p, a.w, b.w),
  h: mix(p, a.h, b.h),
});

const full: Rect = { x: 30, y: 120, w: 800, h: 550 };
const grid: Rect[] = [
  { x: 30, y: 120, w: 390, h: 265 },
  { x: 440, y: 120, w: 390, h: 265 },
  { x: 30, y: 405, w: 390, h: 265 },
  { x: 440, y: 405, w: 390, h: 265 },
];
const pair: Rect[] = [
  { x: 30, y: 170, w: 390, h: 450 },
  { x: 440, y: 170, w: 390, h: 450 },
];

const Tile: React.FC<{
  rect: Rect;
  scale?: number;
  outlined?: boolean;
  talking?: number;
  frame: number;
  seed: number;
}> = ({ rect, scale = 1, outlined = false, talking = 0, frame, seed }) => {
  const head = Math.min(rect.w, rect.h) * 0.17;
  return (
    <div
      style={{
        position: "absolute",
        left: rect.x,
        top: rect.y,
        width: rect.w,
        height: rect.h,
        boxSizing: "border-box",
        borderRadius: 30,
        backgroundColor: "rgba(244, 241, 234, 0.1)",
        border: `6px solid ${outlined ? theme.accent : "transparent"}`,
        overflow: "hidden",
        scale,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: rect.w / 2 - head - 6,
          top: rect.h * 0.2,
          width: head * 2,
          height: head * 2,
          borderRadius: head,
          backgroundColor: theme.text,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: rect.w / 2 - head * 2 - 6,
          top: rect.h * 0.2 + head * 2.3,
          width: head * 4,
          height: head * 3,
          borderRadius: `${head * 2}px ${head * 2}px 0 0`,
          backgroundColor: theme.text,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          width: rect.w - 12,
          bottom: 22,
          height: 70,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 9,
          opacity: talking,
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            style={{
              width: 11,
              borderRadius: 6,
              backgroundColor: theme.accent,
              height: 12 + 54 * talking * Math.abs(Math.sin(frame * 0.42 + i * 1.3 + seed) * Math.cos(frame * 0.19 + i * 0.7)),
            }}
          />
        ))}
      </div>
    </div>
  );
};

const labels = [
  { text: "Speaking practice", from: 8.59, to: 10.25 },
  { text: "Online course", from: 10.25, to: 11.44 },
  { text: "One-on-one", from: 11.44, to: 99 },
];

// "At Nova Center, you practice speaking live, in online courses and one-on-one sessions."
export const Scene3: React.FC<{ start: number; end: number }> = ({ start, end }) => {
  const frame = useCurrentFrame() + start;
  const enter = land(frame, start, 7);
  const exit = land(frame, end - 4, 4);
  const live = fr(9.75);
  const toGrid = land(frame, fr(10.25), 9);
  const toPair = land(frame, fr(11.44), 9);
  const me = lerp(lerp(full, grid[0], toGrid), pair[0], toPair);
  const teacher = lerp(grid[1], pair[1], toPair);

  return (
    <AbsoluteFill style={{ opacity: Math.min(land(frame, start, 3), 1 - exit), translate: `0px ${mix(enter, 60, 0) - 50 * exit}px` }}>
      <div style={{ position: "absolute", left: 80, top: 262, fontSize: 84, fontWeight: 700, lineHeight: 1.15 }}>
        Nova Center
      </div>
      <div
        style={{
          position: "absolute",
          left: 690,
          top: 282,
          display: "flex",
          alignItems: "center",
          gap: 14,
          backgroundColor: theme.accent,
          color: theme.bg,
          borderRadius: 50,
          padding: "10px 30px 10px 24px",
          fontSize: 46,
          fontWeight: 700,
          lineHeight: 1.2,
          scale: punch(frame, live, 8),
        }}
      >
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: 11,
            backgroundColor: theme.bg,
            scale: 0.75 + 0.35 * Math.abs(Math.sin(((frame - live) / 30) * Math.PI * 1.5)),
          }}
        />
        LIVE
      </div>

      <div
        style={{
          position: "absolute",
          left: 80,
          top: 450,
          width: 860,
          height: 700,
          boxSizing: "border-box",
          border: `6px solid ${theme.text}`,
          borderRadius: 44,
          scale: mix(punch(frame, fr(7.79), 9), 0.9, 1),
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 40 + i * 38,
              top: 44,
              width: 22,
              height: 22,
              borderRadius: 11,
              backgroundColor: theme.text,
              opacity: 0.4,
            }}
          />
        ))}
        {labels.map((label) => {
          const on = frame >= fr(label.from) && frame < fr(label.to);
          return on ? (
            <div
              key={label.text}
              style={{
                position: "absolute",
                right: 44,
                top: 24,
                fontSize: 42,
                fontWeight: 600,
                opacity: land(frame, fr(label.from), 3),
                translate: `0px ${mix(land(frame, fr(label.from), 7), 30, 0)}px`,
              }}
            >
              {label.text}
            </div>
          ) : null;
        })}

        <div style={{ position: "absolute", left: 0, top: 0, scale: 1 }}>
          {[2, 3].map((i) => (
            <Tile
              key={i}
              frame={frame}
              seed={i}
              rect={grid[i]}
              scale={punch(frame, fr(i === 2 ? 10.45 : 10.71), 7) * (1 - toPair)}
            />
          ))}
          <Tile
            frame={frame}
            seed={5}
            rect={teacher}
            scale={punch(frame, fr(10.25), 7)}
            outlined={frame >= fr(11.44)}
            talking={land(frame, fr(12.14), 5)}
          />
          <div style={{ opacity: land(frame, fr(7.95), 3), scale: mix(punch(frame, fr(7.95), 8), 0.85, 1), transformOrigin: "430px 400px" }}>
            <Tile
              frame={frame}
              seed={0}
              rect={me}
              outlined={frame >= fr(11.44)}
              talking={land(frame, fr(9.18), 5) * (1 - 0.75 * land(frame, fr(12.14), 5))}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
