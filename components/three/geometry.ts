// Sample filaments on a rippled torus, preserving coherent strands between folds.
export function particles(galaxy = false) {
  let seed = 431;
  const rand = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296;
  const pos: number[] = [],
    color: number[] = [],
    size: number[] = [];
  const { sin, cos, PI } = Math;
  for (let i = 0; i < 285; i++) {
    const v = (2 * PI * i) / 285,
      stray = i > 243;
    for (let j = 0; j < 560; j++) {
      const u = (2 * PI * (j + rand() * 0.4)) / 560;
      if (galaxy) {
        // Five logarithmic spiral arms, a warm bulge and a diffuse stellar halo.
        const d = rand() ** 1.25;
        const spread = (rand() + rand() + rand() - 1.5) * (stray ? 2.4 : 0.26);
        const angle =
          ((i % 5) * 2 * PI) / 5 + 4.7 * Math.log(1 + 3 * d) + spread;
        const x = d * cos(angle),
          y = d * sin(angle);
        const z =
          (rand() + rand() - 1) *
          (0.048 + 0.14 * Math.exp(-d * 7) + (stray ? 0.18 : 0));
        const tilt = 0.61 * y - 0.79 * z;
        pos.push(
          x * 0.92 - tilt * 0.39,
          x * 0.39 + tilt * 0.92,
          y * 0.79 + z * 0.61,
        );
        const b =
          (0.18 + 0.82 * rand()) * (stray ? 0.34 : 0.84) * (1 - 0.52 * d);
        const warm = Math.exp(-d * 7),
          blue = 0.5 + 0.5 * cos(7 * d + angle);
        color.push(
          b * (0.32 + 0.45 * blue + warm),
          b * (0.32 + 0.52 * (1 - blue) + warm * 0.35),
          b * (1.22 - 0.8 * warm),
        );
        size.push(rand() < 0.013 ? 2.5 + rand() * 2 : 0.54 + rand() * 0.88);
        continue;
      }
      const t = v + 0.88 * sin(3 * u + 0.4) + u * 2;
      const noise = (rand() - 0.5) * (stray ? 0.38 : 0.007);
      const radius =
        0.292 + 0.07 * sin(3 * u + v * 2) + 0.026 * cos(6 * v + u * 3) + noise;
      const r = 0.61 + 0.105 * sin(3 * u + 0.3) + radius * cos(t);
      const x = r * cos(u),
        y = r * sin(u),
        z = 0.27 * cos(3 * u + 0.8) + radius * sin(t);
      const Y = y * 0.84 - z * 0.54,
        Z = y * 0.54 + z * 0.84;
      pos.push(x * 0.91 - Y * 0.414, x * 0.414 + Y * 0.91, Z);
      const h = 0.5 + 0.5 * sin(u + 0.4 + sin(v) * 0.63);
      const light =
        (stray ? 0.48 : 1) *
        (0.34 + 0.66 * rand()) *
        (0.75 + 0.48 * Z) *
        (0.76 + 0.24 * sin(9 * v + u * 2));
      color.push(
        (0.08 + 0.6 * h ** 3) * light,
        (0.17 + 0.75 * (1 - h) ** 2) * light,
        (1.05 - 0.12 * h) * light,
      );
      size.push(rand() < 0.006 ? 2.8 + rand() * 2 : rand() * 0.8 + 0.8);
    }
  }
  return {
    pos: new Float32Array(pos),
    color: new Float32Array(color),
    size: new Float32Array(size),
  };
}
