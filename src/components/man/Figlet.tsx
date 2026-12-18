import type { CSSProperties, ReactElement } from "react";

/**
 * Renders figlet "ANSI Shadow" art as SVG instead of text.
 *
 * Block glyphs set as text leave hairline seams between cells, because each glyph is
 * anti-aliased on its own. Drawing the cells as shapes on a 6×12 grid (the 1:2 terminal cell)
 * gives seamless blocks at any size. Runs of "█" become rectangles; the double-line shadow
 * glyphs become strokes.
 */

const CW = 6;
const CH = 12;

/** Double-line box glyphs as polylines in cell coordinates: [x0, y0, x1, y1, ...]. */
const BOX: Record<string, number[][]> = {
  "═": [
    [0, 4.5, 6, 4.5],
    [0, 7.5, 6, 7.5],
  ],
  "║": [
    [1.5, 0, 1.5, 12],
    [4.5, 0, 4.5, 12],
  ],
  "╗": [
    [0, 4.5, 4.5, 4.5, 4.5, 12],
    [0, 7.5, 1.5, 7.5, 1.5, 12],
  ],
  "╔": [
    [6, 4.5, 1.5, 4.5, 1.5, 12],
    [6, 7.5, 4.5, 7.5, 4.5, 12],
  ],
  "╝": [
    [0, 7.5, 4.5, 7.5, 4.5, 0],
    [0, 4.5, 1.5, 4.5, 1.5, 0],
  ],
  "╚": [
    [6, 7.5, 1.5, 7.5, 1.5, 0],
    [6, 4.5, 4.5, 4.5, 4.5, 0],
  ],
};

export default function Figlet({ art, id }: { art: string; id: string }) {
  const rows = art.split("\n");
  const cols = Math.max(...rows.map((r) => [...r].length));
  const rects: ReactElement[] = [];
  let d = "";

  rows.forEach((row, y) => {
    const chars = [...row];
    let x = 0;
    while (x < chars.length) {
      const c = chars[x] ?? " ";
      if (c === "█") {
        let end = x;
        while (chars[end] === "█") end++;
        rects.push(<rect key={`${x}-${y}`} x={x * CW} y={y * CH} width={(end - x) * CW} height={CH} />);
        x = end;
        continue;
      }
      const lines = BOX[c];
      if (lines) {
        for (const line of lines) {
          for (let i = 0; i < line.length; i += 2) {
            d += `${i === 0 ? "M" : "L"}${x * CW + (line[i] ?? 0)} ${y * CH + (line[i + 1] ?? 0)}`;
          }
        }
      } else if (c !== " ") {
        throw new Error(`Figlet: unsupported glyph "${c}"`);
      }
      x++;
    }
  });

  const h = rows.length * CH;
  return (
    <svg
      className="figlet-svg"
      viewBox={`0 0 ${cols * CW} ${h}`}
      style={{ "--cols": cols } as CSSProperties}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2={h} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9af7e6" />
          <stop offset="0.5" stopColor="#46d9c0" />
          <stop offset="1" stopColor="#1f9e8c" />
        </linearGradient>
      </defs>
      <path className="figlet-shadow" d={d} fill="none" strokeWidth="0.8" strokeLinejoin="miter" />
      <g fill={`url(#${id})`} shapeRendering="crispEdges">
        {rects}
      </g>
    </svg>
  );
}
