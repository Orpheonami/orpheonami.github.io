const CELLS = 4;
const SIZE = 200;

type Cell = { column: number; row: number };
type Cover = { d: string; empty: Cell[] };

/** Right, down, left, up. */
const steps = [
  { column: 1, row: 0 },
  { column: 0, row: 1 },
  { column: -1, row: 0 },
  { column: 0, row: -1 },
];

/** Small seeded generator (mulberry32), so that a post always gets the same cover. */
function random(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One walk across the grid that never crosses itself, or nothing if it gets stuck early. */
function walk(next: () => number): Cover | undefined {
  let cell: Cell = { column: 0, row: Math.floor(next() * CELLS) };
  let heading = 0;
  const seen = new Set<string>();
  let d = `M-60 ${cell.row * SIZE + SIZE / 2}H0`;

  for (;;) {
    seen.add(`${cell.column},${cell.row}`);
    const turns = [0, 1, 3].sort(() => next() - 0.5);
    const turn = turns.find((option) => {
      const step = steps[(heading + option) % 4]!;
      const column = cell.column + step.column;
      const row = cell.row + step.row;
      const inside = column >= 0 && column < CELLS && row >= 0 && row < CELLS;
      return inside ? !seen.has(`${column},${row}`) : seen.size >= 10;
    });
    if (turn === undefined) return undefined;

    const from = steps[heading]!;
    heading = (heading + turn) % 4;
    const to = steps[heading]!;
    const half = SIZE / 2;
    d +=
      turn === 0
        ? `l${from.column * SIZE} ${from.row * SIZE}`
        : `a${half} ${half} 0 0 ${turn === 1 ? 1 : 0} ${(from.column + to.column) * half} ${(from.row + to.row) * half}`;
    cell = { column: cell.column + to.column, row: cell.row + to.row };

    if (cell.column < 0 || cell.column >= CELLS || cell.row < 0 || cell.row >= CELLS) {
      const empty = Array.from({ length: CELLS * CELLS }, (_, index) => ({
        column: index % CELLS,
        row: Math.floor(index / CELLS),
      })).filter(({ column, row }) => !seen.has(`${column},${row}`));
      return { d: `${d}l${to.column * 60} ${to.row * 60}`, empty };
    }
  }
}

/** Draws the cover of a post from its name: a path for the strings and the free cells. */
export function drawCover(name: string): Cover {
  let seed = 2166136261;
  for (const letter of name) seed = Math.imul(seed ^ letter.charCodeAt(0), 16777619);
  const next = random(seed);
  for (;;) {
    const cover = walk(next);
    if (cover) return cover;
  }
}
