/**
 * Splits the plans into rows of up to four, with the wider places first. The number of rows is odd,
 * because the tape enters from the right, turns at each row and has to leave on the left.
 */
export function tapeRows(count: number): number[] {
  let rows = 1;
  while (rows * 4 < count) rows += 2;
  const base = Math.min(2, Math.floor(count / rows));
  const sizes = Array.from({ length: rows }, () => base);
  let left = count - base * rows;
  for (let row = rows - 1; left > 0; row -= 1) {
    const extra = Math.min(4 - base, left);
    sizes[row] = base + extra;
    left -= extra;
  }
  return sizes;
}
