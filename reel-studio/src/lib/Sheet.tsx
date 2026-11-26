import { AbsoluteFill, CalculateMetadataFunction, Img, staticFile } from "remotion";

// A contact sheet: numbered stills with a caption under each.
// Used for storyboards and for checking a finished reel.
export type SheetProps = { items: { src: string; caption: string }[]; columns: number };

const CELL = 405;
const GAP = 28;
const PAD = 32;
const CAPTION = 150;

export const sheetMetadata: CalculateMetadataFunction<SheetProps> = ({ props }) => {
  const columns = Math.max(1, Math.min(props.columns, props.items.length));
  const rows = Math.ceil(props.items.length / columns);
  return {
    width: PAD * 2 + columns * CELL + (columns - 1) * GAP,
    height: PAD * 2 + rows * (CELL * (1920 / 1080) + CAPTION) + (rows - 1) * GAP,
  };
};

export const Sheet: React.FC<SheetProps> = ({ items, columns }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1b1d22",
        padding: PAD,
        display: "grid",
        gridTemplateColumns: `repeat(${Math.max(1, Math.min(columns, items.length))}, ${CELL}px)`,
        gap: GAP,
        alignContent: "start",
        fontFamily: "sans-serif",
        fontSize: 25,
        lineHeight: 1.35,
        color: "#eeeeee",
      }}
    >
      {items.map((item, i) => (
        <div key={i} style={{ height: CELL * (1920 / 1080) + CAPTION }}>
          <Img src={staticFile(item.src)} style={{ width: CELL, display: "block", outline: "1px solid #444444" }} />
          <div style={{ padding: "12px 4px 0" }}>
            <b style={{ color: "#FF5A1F", marginRight: 8 }}>{i + 1}</b>
            {item.caption}
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
