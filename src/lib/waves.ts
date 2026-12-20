/**
 * Deterministic waveform generator, shared by project covers, the OG image
 * and the favicon so the visual language stays consistent.
 */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type WaveSet = { paths: string[]; signalIndex: number };

export function makeWaves({
  seed,
  width,
  height,
  lines,
  amplitude = 0.07,
  steps = 96,
}: {
  seed: number;
  width: number;
  height: number;
  lines: number;
  amplitude?: number;
  steps?: number;
}): WaveSet {
  const rand = mulberry32(seed);
  const f1 = 2 + rand() * 4;
  const f2 = 6 + rand() * 10;
  const center = 0.35 + rand() * 0.4;
  const spread = 1.6 + rand() * 1.6;
  const paths: string[] = [];
  const gap = height / (lines + 1);

  for (let i = 0; i < lines; i++) {
    const ph1 = rand() * Math.PI * 2;
    const ph2 = rand() * Math.PI * 2;
    const amp = (0.4 + rand() * 0.6) * amplitude * height;
    const y0 = gap * (i + 1);
    let d = "";
    for (let s = 0; s <= steps; s++) {
      const u = s / steps;
      const env = Math.exp(-Math.pow((u - center) * spread * 2, 2));
      const w = Math.sin(u * Math.PI * f1 + ph1) * 0.7 + Math.sin(u * Math.PI * f2 + ph2) * 0.3;
      const x = (u * width).toFixed(1);
      const y = (y0 + w * amp * env).toFixed(1);
      d += `${s === 0 ? "M" : "L"}${x} ${y}`;
    }
    paths.push(d);
  }
  return { paths, signalIndex: Math.floor(lines / 2) };
}
