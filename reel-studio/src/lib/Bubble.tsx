/** A speech bubble outline that can draw itself (progress 0 to 1). */
export const Bubble: React.FC<{
  width: number;
  height: number;
  color: string;
  progress?: number;
  strokeWidth?: number;
}> = ({ width: w, height: h, color, progress = 1, strokeWidth = 8 }) => {
  const r = 56;
  const d = `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${h - r} Q ${w} ${h} ${w - r} ${h} H 210 L 110 ${h + 80} L 124 ${h} H ${r} Q 0 ${h} 0 ${h - r} V ${r} Q 0 0 ${r} 0 Z`;
  return (
    <svg
      width={w + 20}
      height={h + 100}
      viewBox={`-10 -10 ${w + 20} ${h + 100}`}
      style={{ position: "absolute", left: -10, top: -10, overflow: "visible" }}
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - progress}
      />
    </svg>
  );
};

export const Chip: React.FC<{ children: React.ReactNode; color: string; style?: React.CSSProperties }> = ({
  children,
  color,
  style,
}) => (
  <div
    style={{
      position: "absolute",
      border: `4px solid ${color}`,
      color,
      borderRadius: 60,
      padding: "12px 30px",
      fontSize: 44,
      fontWeight: 600,
      lineHeight: 1.2,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </div>
);
