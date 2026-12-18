import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { changedSince, validateFeatures } from './validar.mjs';

const slug = 'exemplo';
const v1 = 'exemplo/v1.md';
const schema = 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json';
const catalog = (version = 'v1', repo = 'frontend') => [
  '| Feature | Slug | Versão atual | Repositórios | Status |',
  '|---|---|---|---|---|',
  '| Exemplo | [' + String.fromCharCode(96) + slug + String.fromCharCode(96) + '](exemplo/README.md) | [' +
    version + '](exemplo/' + version + '.md) | ' + repo + ' | ativa |',
].join('\n');
const collection = () => ({
  info: { name: 'Fixture', schema },
  auth: { type: 'bearer', bearer: [{ key: 'token', value: '{{token}}', type: 'string' }] },
  item: [{ name: 'Teste', request: { method: 'GET', url: { raw: '{{baseUrl}}/teste', host: ['{{baseUrl}}'] } } }],
});
const collectionPath = slug + '/collections/exemplo.postman_collection.json';

function fixture(t) {
  const work = mkdtempSync(join(tmpdir(), 'nord-features-'));
  const root = join(work, 'features');
  t.after(() => rmSync(work, { recursive: true, force: true }));
  const write = (p, v) => {
    const file = join(root, p);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, typeof v === 'string' ? v : JSON.stringify(v), 'utf8');
  };
  write('README.md', catalog());
  write(slug + '/README.md', '# Exemplo');
  write(v1, '# Exemplo v1');
  return { work, root, write, check: opts => validateFeatures(root, opts) };
}

test('catálogo atual no repositório passa', () => {
  const result = validateFeatures(fileURLToPath(new URL('../../features', import.meta.url)));
  assert.deepEqual(result.errors, []);
  assert.ok(result.total > 0);
});

test('ficha legada não exige contexto quando só o README mudou', t => {
  const { check } = fixture(t);
  assert.deepEqual(check({ baseFeatures: new Set([slug]), baseFiles: new Set(['features/' + v1]), changed: ['features/exemplo/README.md'] }).errors, []);
});

test('sem vN e com versão inexistente falha', t => {
  const { root, check } = fixture(t);
  rmSync(join(root, v1));
  assert.match(check().errors.join('\n'), /nenhum arquivo vN/);
  assert.match(check().errors.join('\n'), /versão atual/);
});

test('catálogo exige pasta e README da ficha', t => {
  const { root, check } = fixture(t);
  rmSync(join(root, slug, 'README.md'));
  assert.match(check().errors.join('\n'), /README.md ausente/);
  rmSync(join(root, v1));
  rmSync(join(root, slug), { recursive: true });
  assert.match(check().errors.join('\n'), /pasta do catálogo não existe/);
});

test('ficha nova e nova versão exigem apenas o contexto dos repositórios listados', t => {
  const { check, write } = fixture(t);
  assert.match(check({ baseFeatures: new Set() }).errors.join('\n'), /contexto obrigatório.*frontend/);
  write('README.md', catalog('v2', 'sql, frontend'));
  write(slug + '/v2.md', '# V2');
  const opts = { baseFeatures: new Set([slug]), baseFiles: new Set(['features/' + v1]), changed: ['features/exemplo/v2.md'] };
  assert.equal(check(opts).errors.length, 2);
  write(slug + '/contexto/nord-tool-scripts-sql.md', '# SQL');
  write(slug + '/contexto/nord-tool-frontend.md', '# Frontend');
  assert.deepEqual(check(opts).errors, []);
});

test('JSON e itens Postman inválidos são rejeitados sem reproduzir entrada', t => {
  const { check, write } = fixture(t);
  write(collectionPath, '{ "sintetico" erro');
  assert.match(check().errors.join('\n'), /JSON inválido/);
  assert.doesNotMatch(check().errors.join('\n'), /sintetico/);
  const doc = collection();
  doc.item.push({ name: 'Inválido' });
  write(collectionPath, doc);
  assert.match(check().errors.join('\n'), /item Postman inválido/);
  doc.info.schema = 'https://example.com/teste';
  write(collectionPath, doc);
  assert.match(check().errors.join('\n'), /metadados Postman/);
});

test('collection válida usa baseUrl e token sem valores reais; noauth dispensa token', t => {
  const { check, write } = fixture(t);
  const doc = collection();
  write(collectionPath, doc);
  assert.deepEqual(check().errors, []);
  doc.auth = { type: 'noauth' };
  doc.item[0].request.body = { mode: 'raw', raw: JSON.stringify({ email: 'fixture@example.com', password: '{{senhaTeste}}' }) };
  write(collectionPath, doc);
  assert.deepEqual(check().errors, []);
});

test('coleção rejeita token, senha, host fixo e e-mail não fictício, sem eco', t => {
  const { check, write } = fixture(t);
  const doc = collection();
  const synthetic = 'valor-sintetico-proibido';
  doc.auth.bearer[0].value = synthetic;
  doc.item[0].request.url = 'https://local-fixture.example.com/teste';
  doc.item[0].request.body = { mode: 'raw', raw: JSON.stringify({ email: 'fixture@dominio-fixture.local', senha: synthetic }) };
  write(collectionPath, doc);
  const errors = check().errors.join('\n');
  assert.match(errors, /credencial/);
  assert.match(errors, /URL de requisição/);
  assert.match(errors, /e-mail/);
  assert.doesNotMatch(errors, /valor-sintetico-proibido|dominio-fixture/);
});

test('heurística aponta linhas novas sem reportar conteúdo ou travar o CI', t => {
  const { check, write } = fixture(t);
  write(v1, '# Regra\nSessão técnica: ttl=ABC-FIXTURE\n');
  const result = check({ changed: ['features/' + v1] });
  assert.deepEqual(result.errors, []);
  assert.match(result.warnings.join('\n'), /v1.md:2: revisar/);
  assert.doesNotMatch(result.warnings.join('\n'), /ABC-FIXTURE/);
});

test('comparação Git inclui versão em commit, alterações locais e arquivos novos', t => {
  const { work, write } = fixture(t);
  const git = (...args) => execFileSync('git', args, { cwd: work, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  git('init', '-q');
  git('add', '.');
  git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.com', 'commit', '-qm', 'base');
  const base = git('rev-parse', 'HEAD').trim();
  write(slug + '/v2.md', '# v2');
  git('add', '.');
  git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.com', 'commit', '-qm', 'versão');
  write(slug + '/README.md', '# mudança ainda não commitada');
  write(slug + '/contexto/nord-tool-frontend.md', '# novo');
  const state = changedSince(work, base);
  assert.ok(state.baseFeatures.has(slug));
  assert.ok(state.baseFiles.has('features/' + v1));
  assert.ok(!state.baseFiles.has('features/exemplo/v2.md'));
  assert.deepEqual(state.changed.sort(), [
    'features/exemplo/README.md', 'features/exemplo/contexto/nord-tool-frontend.md', 'features/exemplo/v2.md',
  ]);
});

test('corrigir v1 de feature legada não exige contexto', t => {
  const { check, write } = fixture(t);
  write(v1, '# Correção da descrição histórica');
  assert.deepEqual(check({
    baseFeatures: new Set([slug]), baseFiles: new Set(['features/' + v1]), changed: ['features/' + v1],
  }).errors, []);
});

test('script que lê o token dinamicamente passa; literal ou variável da collection com valor não passa', t => {
  const { check, write } = fixture(t);
  const doc = collection();
  const script = { type: 'text/javascript', exec: ['var token = nord.variavel(nome);'] };
  doc.event = [{ listen: 'prerequest', script }];
  write(collectionPath, doc);
  assert.deepEqual(check().errors, []);
  script.exec.push('var token = "fixture-proibida";');
  write(collectionPath, doc);
  assert.match(check().errors.join('\n'), /possível valor de credencial em texto/);
  script.exec.pop();
  doc.variable = [{ key: 'token', value: 'fixture.proibida' }];
  write(collectionPath, doc);
  assert.match(check().errors.join('\n'), /possível valor de credencial/);
});
