// Uso: node validar-glb.cjs <pasta com package.json> <modelo.glb> [--rig]
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');

async function main() {
  const [tools, asset, flag] = process.argv.slice(2);
  if (!tools || !asset || (flag && flag !== '--rig')) {
    throw new Error('Informe a pasta de ferramentas, o GLB e opcionalmente --rig.');
  }
  const local = createRequire(path.resolve(tools, 'package.json'));
  const validator = local('gltf-validator');
  const { NodeIO } = local('@gltf-transform/core');
  const bytes = fs.readFileSync(asset);
  if (bytes.length < 12 || bytes.toString('ascii', 0, 4) !== 'glTF') {
    throw new Error('O arquivo não é um GLB.');
  }
  const report = await validator.validateBytes(bytes, { uri: path.basename(asset), maxIssues: 100 });
  if (!report.issues) throw new Error('Validador não retornou o resultado.');
  if (report.issues.numErrors) {
    console.error(JSON.stringify(report.issues, null, 2));
    process.exitCode = 1;
    return;
  }
  const doc = await new NodeIO().readBinary(bytes);
  const root = doc.getRoot();
  const skins = root.listSkins();
  const result = {
    errors: report.issues.numErrors,
    warnings: report.issues.numWarnings,
    warningDetails: report.issues.messages.filter(issue => issue.severity === 1),
    meshes: root.listMeshes().length,
    skins: skins.length,
    joints: new Set(skins.flatMap(skin => skin.listJoints())).size,
    clips: root.listAnimations().filter(clip => clip.listChannels().length > 0).map(clip => clip.getName()),
  };
  console.log(JSON.stringify(result, null, 2));
  if (!result.meshes || (flag && !(result.skins && result.joints && result.clips.length))) process.exitCode = 1;
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
