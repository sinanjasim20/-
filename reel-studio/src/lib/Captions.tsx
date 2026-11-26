import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, punch } from "./motion";
import { theme } from "./theme";

export type Word = { text: string; start: number; end: number };

/**
 * Word-timed captions: each word appears when it is spoken, and the word
 * being spoken is highlighted. `lines` gives the number of words per line.
 */
export const Captions: React.FC<{ words: Word[]; lines: number[]; top?: number }> = ({
  words,
  lines,
  top = 1340,
}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  const groups: Word[][] = [];
  let cursor = 0;
  for (const count of lines) {
    groups.push(words.slice(cursor, cursor + count));
    cursor += count;
  }
  const index = groups.findIndex((group, i) => {
    const next = groups[i + 1];
    return t >= group[0].start - 0.05 && (next ? t < next[0].start - 0.05 : true);
  });
  if (index === -1) {
    return null;
  }
  const group = groups[index];

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 80,
          width: 860,
          top,
          display: "flex",
          justifyContent: "center",
          gap: 18,
          fontFamily: theme.font,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.2,
          whiteSpace: "nowrap",
        }}
      >
        {group.map((word, i) => {
          const next = group[i + 1];
          const spoken = t >= word.start - 0.03;
          const current = spoken && (next ? t < next.start - 0.03 : true);
          return (
            <span
              key={i}
              style={{
                visibility: spoken ? "visible" : "hidden",
                color: current ? theme.accent : theme.text,
                display: "inline-block",
                scale: 0.9 + 0.1 * punch(frame, Math.round(word.start * FPS) - 1, 5),
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
