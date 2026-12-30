const sharp = require("sharp");
// Rode dentro do nord-tool-frontend: node <caminho>/gerar.cjs <pasta desta marca>
const L = (process.argv[2] ?? ".") + "/", F = process.cwd() + "/";
const png = (svg, n, out, opts = {}) => sharp(L + svg, { density: 300 }).resize(n, n).png({ compressionLevel: 9, palette: opts.palette ?? false }).toFile(F + out);
(async () => {
  for (const n of [16, 32, 48, 192, 512]) await png(n <= 48 ? "favicon.svg" : "simbolo.svg", n, `public/icones/icone-${n}.png`);
  await png("simbolo-cheio.svg", 180, "public/icones/apple-touch-icon.png");
  await png("simbolo-maskable.svg", 512, "public/icones/icone-maskable-512.png");
  await png("selo.svg", 96, "public/icones/selo-96.png");
  const mip = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
  for (const [d, n] of Object.entries(mip)) await png("simbolo.svg", n, `android/app/src/main/res/mipmap-${d}/ic_launcher.png`);
  await sharp(L + "compartilhar-1200x630.svg").flatten({ background: "#0b1530" }).jpeg({ quality: 90, mozjpeg: true }).toFile(F + "public/compartilhar/nordtool-1200x630.jpg");
  console.log("ok");
})().catch(e => { console.error(e); process.exit(1); });
