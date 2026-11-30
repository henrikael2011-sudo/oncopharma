// M26 — "Entenda seu câncer": cards educativos por tipo (rascunho, aguardando revisão do farmacêutico).
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url); const ts = require('typescript');
const r = (p) => fs.readFileSync(p, 'utf8');
const load = (p) => { const mod = { exports: {} }; new Function('module', 'exports', ts.transpileModule(r(p), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText)(mod, mod.exports); return mod.exports; };
const E = load('apps/care-web/lib/care-education.ts'); const G = load('apps/care-web/lib/care-guidance.ts');
const comp = r('apps/care-web/components/care/Education.tsx');
const IDS = ['mama', 'prostata', 'colorretal', 'pulmao', 'colo-do-utero', 'linfomas'];
const OFFICIAL = [/^https:\/\/www\.gov\.br\/inca\/pt-br\/assuntos\/cancer\/tipos\/[a-z-]+$/, /^https:\/\/femama\.org\.br\//, /^https:\/\/www\.oncoguia\.org\.br\//];

test('primeiro lote: 6 cards (mama, próstata, colorretal, pulmão, colo do útero, linfomas), ids únicos', () => {
  assert.deepEqual(E.EDU_CARDS.map((c) => c.id), IDS);
  for (const id of IDS) assert.equal(E.eduCard(id).id, id); assert.equal(E.eduCard('inexistente'), undefined);
});
test('cada card: o que é (1–2 frases), sinais de alerta, observação e ao menos uma fonte oficial https', () => {
  for (const c of E.EDU_CARDS) {
    assert.ok(c.title.length > 3 && c.short.length > 3, c.id);
    const frases = c.what.split(/(?<=[.!?])\s+/).filter(Boolean); assert.ok(frases.length >= 1 && frases.length <= 2, `${c.id}: ${frases.length} frases`);
    assert.ok(c.signs.length >= 3, `${c.id}: sinais`); assert.ok(c.note.length > 20, `${c.id}: nota`);
    assert.ok(c.sources.length >= 1, `${c.id}: fonte`);
    for (const s of c.sources) { assert.ok(OFFICIAL.some((re) => re.test(s.url)), `${c.id}: fonte não oficial ${s.url}`); assert.ok(s.name.length > 3); }
  }
  assert.ok(E.eduCard('mama').sources.some((s) => s.url === 'https://femama.org.br/beabadocancerdemama/sinais-e-sintomas/'));
});
test('sem dose, sem limiar inventado, sem diagnóstico pelo app; febre só 37,8 °C das regras aprovadas', () => {
  const all = JSON.stringify(E.EDU_CARDS) + comp;
  assert.doesNotMatch(all, /\bmg\b|\bml\b|\bdose|comprimido|posologia/i);
  assert.doesNotMatch(all, /38[,.]0\b|38 °C/); for (const m of all.matchAll(/\d+(?:,\d)? ?°C/g)) assert.equal(m[0], '37,8 °C');
  assert.doesNotMatch(all, /você tem câncer|o app (diagnostica|avalia)|equipe foi avisada/i);
  assert.match(comp, /WARNING_SIGNS\.map/); assert.match(comp, /\{EMERGENCY_TEXT\}/); assert.match(comp, /\{WARNING_TITLE\}/);
  assert.ok(G.WARNING_SIGNS.includes('Febre (37,8 °C ou mais)')); // a urgência do card é a mesma lista aprovada
  assert.match(comp, /href="\/care\/sintoma"/); assert.match(comp, /className="btn-danger" href="tel:192"/);
  for (const m of comp.matchAll(/btn-danger[^>]*href="([^"]+)"/g)) assert.equal(m[1], 'tel:192');
});
test('rótulos obrigatórios: aguardando revisão do farmacêutico e não substitui a equipe, em toda tela', () => {
  assert.equal(E.EDU_STATUS, 'Conteúdo educativo · aguardando revisão do farmacêutico');
  assert.match(E.EDU_DISCLAIMER, /Não substitui a orientação da sua equipe/);
  assert.equal((comp.match(/<EduLabels \/>/g) || []).length, 2); // lista e card
  assert.match(comp, /target="_blank" rel="noopener noreferrer">Saiba mais: \{s\.name\}/);
});
test('rotas, menu e acesso pelo Início; um passo por tela e alvos grandes', () => {
  assert.ok(fs.existsSync('apps/care-web/app/care/entenda/page.tsx')); assert.ok(fs.existsSync('apps/care-web/app/care/entenda/[tipo]/page.tsx'));
  const sh = r('apps/care-web/components/care/CareShell.tsx'); assert.ok(sh.includes("['/care/entenda', 'Entenda seu câncer', () => true]")); assert.ok(sh.includes("'/care/entenda': 'notebook'")); assert.ok(sh.includes("'/care/entenda': 'Entenda seu câncer'"));
  assert.match(r('apps/care-web/components/care/CareHome.tsx'), /<Link href="\/care\/entenda">/);
  assert.doesNotMatch(comp.split('export function EducationCard')[0], /cm-edu-signs/); // a lista não mostra o conteúdo, só os botões
  const css = r('apps/care-web/app/care/care-mobile.css');
  assert.match(css, /\.cm-edu-btn\{[^}]*min-height:72px[^}]*font-size:20px/); assert.match(css, /\.cm-edu-text\{font-size:19px/); assert.match(css, /\.care-page \.cm-edu-src\{min-height:64px/);
  // o selo de dados fictícios e a faixa de teste continuam no shell
  assert.match(sh, /\{testEnv && <TestEnvBanner \/>\}/); assert.match(sh, /\{testEnv && <span className="cm-demo">\{DEMO_TAG\}<\/span>\}/);
});
