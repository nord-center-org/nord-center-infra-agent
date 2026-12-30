// Gera os ícones, o favicon e a imagem de compartilhamento do NordTool (app-android v19) a partir dos SVG desta pasta.
// Rode de dentro do nord-tool-frontend, com as dependências instaladas (npm ci), passando esta pasta:
//   node <caminho da infra>/features/app-android/marca/gerar.cjs <caminho da infra>/features/app-android/marca
// O sharp vem do node_modules do frontend (a pasta de onde o comando roda), não da infra.
const { createRequire } = require("node:module");
const { writeFileSync } = require("node:fs");
const path = require("node:path");

const F = process.cwd() + "/";
const L = path.resolve(process.argv[2] ?? __dirname) + "/";
let sharp;
try { sharp = createRequire(F + "package.json")("sharp"); }
catch { console.error("Não achei o sharp em " + F + "node_modules. Rode de dentro do nord-tool-frontend, depois do npm ci."); process.exit(1); }

const png = (svg, n, out) => sharp(L + svg, { density: 300 }).resize(n, n).png({ compressionLevel: 9 }).toFile(F + out);

/** ICO com as imagens PNG dentro (formato aceito pelos navegadores desde o Windows Vista). */
function ico(imagens) {
  const cabecalho = Buffer.alloc(6 + 16 * imagens.length);
  cabecalho.writeUInt16LE(0, 0); cabecalho.writeUInt16LE(1, 2); cabecalho.writeUInt16LE(imagens.length, 4);
  let deslocamento = cabecalho.length;
  imagens.forEach(({ lado, dados }, i) => {
    const p = 6 + 16 * i;
    cabecalho.writeUInt8(lado >= 256 ? 0 : lado, p); cabecalho.writeUInt8(lado >= 256 ? 0 : lado, p + 1);
    cabecalho.writeUInt16LE(1, p + 4); cabecalho.writeUInt16LE(32, p + 6);
    cabecalho.writeUInt32LE(dados.length, p + 8); cabecalho.writeUInt32LE(deslocamento, p + 12);
    deslocamento += dados.length;
  });
  return Buffer.concat([cabecalho, ...imagens.map(i => i.dados)]);
}

(async () => {
  for (const n of [16, 32, 48, 192, 512]) await png(n <= 48 ? "favicon.svg" : "simbolo.svg", n, `public/icones/icone-${n}.png`);
  const pequenas = [];
  for (const lado of [16, 32, 48]) pequenas.push({ lado, dados: await sharp(L + "favicon.svg", { density: 300 }).resize(lado, lado).png().toBuffer() });
  writeFileSync(F + "public/favicon.ico", ico(pequenas));
  await png("simbolo-cheio.svg", 180, "public/icones/apple-touch-icon.png");
  await png("simbolo-maskable.svg", 512, "public/icones/icone-maskable-512.png");
  await png("selo.svg", 96, "public/icones/selo-96.png");
  // Ícones do app Android: só entram no frontend junto com um APK novo assinado (policies/app-android.md).
  const mip = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
  for (const [d, n] of Object.entries(mip)) await png("simbolo.svg", n, `android/app/src/main/res/mipmap-${d}/ic_launcher.png`);
  await sharp(L + "compartilhar-1200x630.svg").flatten({ background: "#0b1530" }).jpeg({ quality: 90, mozjpeg: true }).toFile(F + "public/compartilhar/nordtool-1200x630.jpg");
  console.log("Ícones, favicon.ico e imagem de compartilhamento gerados em " + F);
})().catch(e => { console.error(e); process.exit(1); });
