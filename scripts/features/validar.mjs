import { execFileSync } from 'node:child_process';
import { lstatSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const versionRe = /^v[1-9]\d*\.md$/;
const schemaRe = /^https:\/\/schema\.getpostman\.com\/json\/collection\/v2\.1\.0\/collection\.json$/;
const repoNames = new Map([
  ['sql', 'nord-tool-scripts-sql'], ['scripts-sql', 'nord-tool-scripts-sql'],
  ['backend', 'nord-tool-backend'], ['frontend', 'nord-tool-frontend'],
  ['infra', 'nord-center-infra-agent'],
]);
for (const repo of [...repoNames.values()]) repoNames.set(repo, repo);

const placeholder = v => /^(?:\{\{[\w.-]+\}\}|<[\w.-]+>|\*+|\[redacted\])$/i.test(v.trim());
const isExampleEmail = v => /@(?:(?:[a-z0-9-]+\.)*(?:example\.(?:com|net|org)|invalid|test))$/i.test(v);
const sensitiveKey = /^(?:authorization|pass(?:word|wd)|senha|(?:access|refresh|api|auth)?token|(?:api|private)key|clientsecret|secret)$/;
const normalized = v => String(v).toLowerCase().replace(/[^a-z0-9]/g, '');

function literalCredential(value) {
  const s = String(value).trim().replace(/^Bearer\s+/i, '');
  return s !== '' && !placeholder(s);
}

function secretInText(value) {
  if (/\beyJ[\w-]+\.[\w-]+\.[\w-]+\b/.test(value) ||
      /-----BEGIN (?:[\w ]+ )?PRIVATE KEY-----/.test(value)) return true;
  if ([...value.matchAll(/\bBearer\s+(\{\{[\w.-]+\}\}|[A-Za-z0-9_.+\/=-]{8,})/gi)]
    .some(m => literalCredential(m[1]))) return true;
  return [...value.matchAll(/[\w.+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+/gi)]
    .some(m => !isExampleEmail(m[0]));
}

function collectionChecks(doc) {
  const errors = new Set();
  const object = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  const hasOwn = (v, key) => Object.hasOwn(v, key);
  let count = 0;
  let tokenRequired = false;
  let tokenUsed = false;

  function inspect(v, inScript = false) {
    if (typeof v === 'string') {
      if (secretInText(v)) errors.add('possível credencial ou e-mail não fictício');
      if (v.includes('{{token}}')) tokenUsed = true;
      if (/^\s*[\[{]/.test(v)) {
        let parsed;
        try { parsed = JSON.parse(v); } catch { /* texto livre, verificação abaixo */ }
        if (parsed !== undefined) inspect(parsed);
      }
      for (const m of v.matchAll(/["']?(password|passwd|senha|token|access[_-]?token|refresh[_-]?token|api[_-]?key|client[_-]?secret)["']?\s*[:=]\s*(?:"([^"]*)"|'([^']*)'|(\{\{[\w.-]+\}\}|[^\s,;}\]]+))/gi)) {
        // JavaScript é só inspecionado, nunca executado. O RHS de uma
        // leitura dinâmica não é um literal armazenado na collection.
        if (inScript && m[2] === undefined && m[3] === undefined && m[4] &&
            /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*(?:\(|\.[A-Za-z_$][\w$]*$)/.test(m[4])) continue;
        if (literalCredential(m[2] ?? m[3] ?? m[4])) errors.add('possível valor de credencial em texto');
      }
    } else if (Array.isArray(v)) {
      v.forEach(value => inspect(value, inScript));
    } else if (object(v)) {
      const key = normalized(v.key);
      if (key === 'authorization' && v.disabled !== true) tokenRequired = true;
      if (key === 'baseurl' && typeof v.value === 'string' &&
          !/^(?:|\{\{[\w.-]+\}\}|https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(?:\/[^\s]*)?)$/i.test(v.value)) {
        errors.add('baseUrl não pode apontar para um ambiente externo');
      }
      if (sensitiveKey.test(key) && ['string', 'number'].includes(typeof v.value) && literalCredential(v.value)) {
        errors.add('possível valor de credencial');
      }
      if (v.type === 'bearer') {
        tokenRequired = true;
        if (!Array.isArray(v.bearer) || !v.bearer.some(x => object(x) && x.key === 'token' && x.value === '{{token}}')) {
          errors.add('autenticação Bearer deve referenciar {{token}}');
        }
      }
      for (const [k, value] of Object.entries(v)) {
        if (sensitiveKey.test(normalized(k)) && ['string', 'number'].includes(typeof value) && literalCredential(value)) {
          errors.add('possível valor de credencial');
        }
        inspect(value, v.type === 'text/javascript' && k === 'exec');
      }
    }
  }

  function checkItems(items) {
    if (!Array.isArray(items)) { errors.add('lista de itens inválida'); return; }
    for (const item of items) {
      if (!object(item) || typeof item.name !== 'string' || !item.name.trim() ||
          hasOwn(item, 'item') === hasOwn(item, 'request')) {
        errors.add('item Postman inválido');
      } else if (hasOwn(item, 'item')) {
        checkItems(item.item);
      } else {
        count++;
        const req = item.request;
        const url = typeof req === 'string' ? req : req?.url;
        const raw = typeof url === 'string' ? url : url?.raw;
        const host = Array.isArray(url?.host) ? url.host.join('.') : url?.host;
        if (typeof req !== 'string' && (!object(req) || !/^[A-Z]+$/.test(req.method ?? ''))) {
          errors.add('método de requisição ausente ou inválido');
        }
        if (!(typeof raw === 'string' ? /^\{\{baseUrl\}\}(?:[/?#]|$)/.test(raw) : host === '{{baseUrl}}')) {
          errors.add('URL de requisição deve começar com {{baseUrl}}');
        }
        if (host !== undefined && host !== '{{baseUrl}}') errors.add('host de requisição fixo');
        if (req?.auth?.type === 'noauth') continue;
        const auth = req?.auth ?? doc.auth;
        if (auth?.type === 'bearer') tokenRequired = true;
      }
    }
  }

  if (!object(doc) || !object(doc.info) || !schemaRe.test(doc.info.schema ?? '') ||
      typeof doc.info.name !== 'string' || !doc.info.name.trim()) return ['metadados Postman v2.1 inválidos'];
  checkItems(doc.item);
  if (!count) errors.add('collection sem requisições');
  inspect(doc);
  if (tokenRequired && !tokenUsed) errors.add('autenticação sem {{token}}');
  return [...errors];
}

function catalogRows(source, error) {
  const out = new Map();
  const lines = source.split(/\r?\n/);
  const start = lines.findIndex(line => /^\|\s*Feature\s*\|\s*Slug\s*\|/.test(line));
  if (start < 0) { error('README.md', 'tabela do catálogo ausente'); return out; }
  for (let i = start + 2; i < lines.length && /^\|/.test(lines[i]); i++) {
    const row = lines[i].trim().split('|').slice(1, -1).map(x => x.trim());
    const slug = row[1]?.match(/^\[\x60([a-z0-9-]+)\x60\]\(([a-z0-9-]+)\/README\.md\)$/);
    const ver = row[2]?.match(/^\[(v[1-9]\d*)\]\(([a-z0-9-]+)\/(v[1-9]\d*)\.md\)$/);
    if (!slug || !ver || !slugRe.test(slug[1]) || slug[1] !== slug[2] ||
        ver[2] !== slug[1] || ver[1] !== ver[3] || out.has(slug[1])) {
      error('README.md', 'linha inválida ou duplicada no catálogo', i + 1);
      continue;
    }
    const repos = (row[3] ?? '').split(',').map(x => repoNames.get(x.trim()));
    if (repos.includes(undefined)) error('README.md', 'repositório não reconhecido', i + 1);
    out.set(slug[1], { version: ver[1] + '.md', repos: repos.filter(Boolean) });
  }
  if (!out.size) error('README.md', 'catálogo sem funcionalidades');
  return out;
}

export function validateFeatures(root, { changed = [], baseFeatures = null, baseFiles = new Set() } = {}) {
  const errors = [], warnings = [];
  const label = path => 'features/' + path.replace(/[^a-z0-9_.\/-]/gi, '?');
  const error = (path, reason, line) => errors.push(label(path) + (line ? ':' + line : '') + ': ' + reason);
  const pathType = (path, type) => {
    try {
      const stat = lstatSync(join(root, path));
      return type === 'file' ? stat.isFile() : stat.isDirectory();
    } catch (e) {
      if (e.code === 'ENOENT' || e.code === 'ENOTDIR') return false;
      throw e;
    }
  };
  const readdir = path => readdirSync(join(root, path), { withFileTypes: true });
  const read = path => readFileSync(join(root, path), 'utf8');
  if (!pathType('', 'dir') || !pathType('README.md', 'file')) return {
    errors: ['features/README.md: catálogo ausente ou não é arquivo regular'], warnings, total: 0,
  };
  const catalog = catalogRows(read('README.md'), error);
  const files = new Set(changed);
  function walk(slug, path) {
    for (const entry of readdir(path)) {
      const child = path + '/' + entry.name;
      if (entry.isSymbolicLink()) { error(path, 'link simbólico não permitido'); continue; }
      if (entry.isDirectory()) { walk(slug, child); continue; }
      if (!entry.isFile()) { error(path, 'entrada não regular'); continue; }
      const isCollection = child.startsWith(slug + '/collections/');
      if (isCollection && !child.endsWith('.json')) { error(child, 'esperado JSON Postman'); continue; }
      if (isCollection) {
        let doc;
        try { doc = JSON.parse(read(child)); }
        catch (e) {
          if (!(e instanceof SyntaxError)) throw e;
          error(child, 'JSON inválido'); continue;
        }
        collectionChecks(doc).forEach(reason => error(child, reason));
      }
      if ((isCollection || child.endsWith('.md')) && files.has('features/' + child)) {
        const sensitive = /(?:autentica[cç][aã]o|sess[aã]o|2fa|permiss[aã]o interna|waf|rate limit|rota[cç][aã]o de chave)/i;
        const internals = /(?:\b(?:limit|ttl|max|secret|policy|role|bypass|retry)[_\w]*\s*[:=]|\b\d+\s*(?:ms|segundos?|minutos?|tentativas?))/i;
        const lines = read(child).split(/\r?\n/);
        const i = lines.findIndex((line, index) =>
          sensitive.test(line) && internals.test(lines.slice(Math.max(0, index - 1), index + 2).join(' ')));
        if (i >= 0) warnings.push(label(child) + ':' + (i + 1) + ': revisar possível detalhe restrito');
      }
    }
  }

  let total = 0;
  const dirs = new Set();
  for (const entry of readdir('')) {
    if (entry.isSymbolicLink()) { error('', 'link simbólico não permitido'); continue; }
    if (!entry.isDirectory()) continue;
    const slug = entry.name;
    if (!slugRe.test(slug)) { error('', 'slug de pasta inválido'); continue; }
    dirs.add(slug);
    total++;
    if (!pathType(slug + '/README.md', 'file')) error(slug, 'README.md ausente');
    const versions = readdir(slug).filter(e => e.isFile() && versionRe.test(e.name));
    if (!versions.length) error(slug, 'nenhum arquivo vN.md');
    const row = catalog.get(slug);
    if (!row) error(slug, 'pasta fora do catálogo');
    else {
      if (!versions.some(x => x.name === row.version)) error(slug, 'versão atual indicada no catálogo não existe');
      const requireContext = baseFeatures !== null && (
        !baseFeatures.has(slug) || versions.some(x => !baseFiles.has('features/' + slug + '/' + x.name))
      );
      if (requireContext) {
        for (const repo of row.repos) {
          if (!pathType(slug + '/contexto', 'dir') || !pathType(slug + '/contexto/' + repo + '.md', 'file')) {
            error(slug, 'contexto obrigatório ausente: ' + repo);
          }
        }
      }
    }
    walk(slug, slug);
  }
  for (const slug of catalog.keys()) if (!dirs.has(slug)) error(slug, 'pasta do catálogo não existe');
  return { errors, warnings, total };
}

export function changedSince(repo, base) {
  const git = (...args) => execFileSync('git', args, { cwd: repo, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const root = git('rev-parse', '--show-toplevel').trim();
  const ancestor = git('merge-base', '--', base, 'HEAD').trim();
  const paths = git('ls-tree', '-z', '--name-only', ancestor + ':features').split('\0').filter(Boolean);
  const changed = new Set(git('diff', '--name-only', '-z', '--no-renames', ancestor, '--', 'features/').split('\0'));
  for (const p of git('ls-files', '--others', '--exclude-standard', '-z', '--', 'features/').split('\0')) changed.add(p);
  const baseFiles = new Set(git('ls-tree', '-r', '-z', '--name-only', ancestor, '--', 'features/')
    .split('\0').filter(Boolean));
  return { root, baseFeatures: new Set(paths), baseFiles, changed: [...changed].filter(Boolean) };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const args = process.argv.slice(2);
    if (args.length !== 0 && !(args.length === 2 && args[0] === '--base')) {
      throw new Error('argumentos inválidos');
    }
    const diff = args.length ? changedSince(process.cwd(), args[1]) : { root: process.cwd() };
    const { errors, warnings, total } = validateFeatures(join(diff.root, 'features'), diff);
    for (const warning of warnings) console.warn('AVISO: ' + warning);
    for (const message of errors) console.error('ERRO: ' + message);
    if (errors.length) process.exitCode = 1;
    else console.log('Registro de features válido: ' + total + ' funcionalidades.');
  } catch {
    console.error('Não foi possível validar as features. Execute na raiz e confira o ref passado em --base.');
    process.exitCode = 1;
  }
}
