import sharp from "sharp";
import { particles } from "../components/three/geometry";
async function render(name: string) {
  const { pos, color, size } = particles(name === "galaxy"),
    width = 1300,
    raw = { width, height: width, channels: 3 as const },
    pixels = Buffer.alloc(width * width * 3);
  for (let i = 0; i < size.length; i++) {
    const x = (0.5 + pos[i * 3] / 2.35) * width,
      y = (0.5 - pos[i * 3 + 1] / 2.35) * width,
      r = size[i] * 1.6;
    for (let a = Math.floor(x - r); a < x + r; a++)
      for (let b = Math.floor(y - r); b < y + r; b++) {
        const f = Math.max(0, 1 - Math.hypot(a - x, b - y) / r);
        for (let k = 0; k < 3; k++) {
          const index = (b * width + a) * 3 + k;
          pixels[index] = Math.min(
            255,
            pixels[index] + color[i * 3 + k] * f * 220,
          );
        }
      }
  }
  const glow = await sharp(pixels, { raw })
    .blur(12)
    .linear(0.65)
    .png()
    .toBuffer();
  await sharp(pixels, { raw })
    .composite([{ input: glow, blend: "screen" }])
    .webp({ quality: 92 })
    .toFile("public/" + name + ".webp");
  await sharp("public/" + name + ".webp")
    .resize(780)
    .webp({ quality: 86 })
    .toFile("public/" + name + "-mobile.webp");
}
render("core").then(() => render("galaxy"));
