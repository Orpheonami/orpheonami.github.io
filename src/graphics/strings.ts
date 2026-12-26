/** Bowl radius and half the width of the five-string stroke, in lettering units. */
const R = 100;
const H = 35;
const GAP = 16;

type Glyph = { d: string; width: number };
type Point = { x: number; y: number };

const arch = (x: number, y: number, r: number) =>
  `M${x} ${y - R + r}a${r} ${r} 0 0 1 ${2 * r} 0V${y + R + H}`;
const bowl = (x: number, y: number) =>
  `M${x} ${y}a${R} ${R} 0 1 1 ${2 * R} 0a${R} ${R} 0 1 1 ${-2 * R} 0Z`;
const stem = (x: number, top: number, bottom: number) => `M${x} ${top}V${bottom}`;

type Reach = { h: number; p: number; i: number; iTop: number };

function glyph(letter: string, left: number, y: number, reach: Reach): Glyph {
  const x = left + H;
  const top = y - R - H;
  const bottom = y + R + H;
  const round = 2 * (R + H);

  switch (letter) {
    case 'o':
      return { d: bowl(x, y), width: round };
    case 'r':
      return { d: stem(x, top, bottom) + `M${x} ${y}a${R} ${R} 0 0 1 ${R} ${-R}h12`, width: 147 };
    case 'p':
      return { d: stem(x, top, y + reach.p) + bowl(x, y), width: round };
    case 'h':
      return { d: stem(x, y - reach.h, bottom) + arch(x, y, R), width: round };
    case 'e':
      return { d: `M${x} ${y}h${2 * R}A${R} ${R} 0 1 0 ${x + R + 70.7} ${y + 70.7}`, width: round };
    case 'n':
      return { d: stem(x, top, bottom) + arch(x, y, R), width: round };
    case 'a':
      return { d: bowl(x, y) + stem(x + 2 * R, top, bottom), width: round };
    case 'm':
      return {
        d: stem(x, top, bottom) + arch(x, y, 75) + arch(x + 150, y, 75),
        width: 300 + 2 * H,
      };
    case 'i':
      return { d: stem(x, y + reach.iTop, y + reach.i), width: 2 * H };
    default:
      throw new Error(`No string glyph for "${letter}"`);
  }
}

type Line = { text: string; left: number };

/** Draws lines of text as one path, so the strings of a stem and its bowl merge. */
export function setLettering(lines: Line[], pitch: number, reach: Reach) {
  let d = '';
  const centers: Record<string, Point> = {};

  lines.forEach((line, row) => {
    const y = R + H + row * pitch;
    let left = line.left;
    for (const letter of line.text) {
      const { d: path, width } = glyph(letter, left, y, reach);
      d += path;
      centers[`${letter}${row}`] = { x: left + (letter === 'i' ? H : H + R), y };
      left += width + GAP;
    }
  });

  return { d, centers };
}
