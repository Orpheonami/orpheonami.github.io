type Scale = { x: number; y: number; tone: number };

/**
 * Overlapping seigaiha scales. `crest` gives the surface height (0 to 1) across the width,
 * and later rows are painted over earlier ones.
 */
export function waveField(
  width: number,
  height: number,
  radius: number,
  crest: (position: number) => number,
): Scale[] {
  const scales: Scale[] = [];
  const rows = Math.ceil(height / (radius / 2)) + 2;
  for (let row = 0; row < rows; row += 1) {
    const y = radius + (row * radius) / 2;
    const shift = row % 2 === 0 ? 0 : radius;
    for (let x = -radius + shift; x <= width + radius; x += 2 * radius) {
      if (y - radius < crest(x / width) * height) continue;
      scales.push({ x, y, tone: (row * 5 + Math.round(x / radius) * 3) % 7 });
    }
  }
  return scales;
}
