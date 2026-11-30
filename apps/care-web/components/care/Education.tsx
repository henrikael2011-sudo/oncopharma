'use client';
// M26 — "Entenda seu câncer": um card curto por tipo (rascunho educativo, aguardando revisão do farmacêutico).
// Um passo por tela: a lista só tem botões grandes; cada card abre em tela própria. Textos em lib/care-education.ts
// (fontes oficiais citadas). Urgência: só os textos aprovados de care-guidance.ts (febre 37,8 °C, 192).
import Link from 'next/link';
import { EDU_CARDS, EDU_DISCLAIMER, EDU_LEAD, EDU_REVIEWED_AT, EDU_STATUS, EDU_TEAM_TEXT, EDU_TITLE, eduCard } from '../../lib/care-education';
import { EMERGENCY_TEXT, WARNING_SIGNS, WARNING_TITLE } from '../../lib/care-guidance';
import { Tile } from './Icons';

function EduLabels() {
  return <div className="cm-edu-labels" role="note" data-testid="edu-status"><span className="cm-edu-status">{EDU_STATUS}</span><p className="cm-edu-disc">{EDU_DISCLAIMER}</p></div>;
}
export function EducationList() {
  return <section aria-labelledby="edu-title"><h1 id="edu-title">{EDU_TITLE}</h1><EduLabels />
    <p className="care-lead cm-edu-lead">{EDU_LEAD}</p>
    <nav aria-label="Tipos de câncer"><ul className="cm-edu-list">{EDU_CARDS.map((c) => <li key={c.id}><Link href={`/care/entenda/${c.id}`} className="cm-edu-btn"><Tile name="notebook" />{c.short}<span aria-hidden="true" className="cm-edu-go">›</span></Link></li>)}</ul></nav>
  </section>;
}
export function EducationCard({ id }: { id: string }) {
  const c = eduCard(id);
  if (!c) return <section className="care-panel" role="alert"><h1>Conteúdo não encontrado</h1><Link className="btn-secondary" href="/care/entenda">Voltar para a lista</Link></section>;
  return <article aria-labelledby="edu-card-title" className="cm-edu-card" data-edu-card={c.id}>
    <Link href="/care/entenda" className="cm-edu-back">‹ Voltar para a lista</Link>
    <h1 id="edu-card-title">{c.title}</h1><EduLabels />
    <section className="care-card" aria-labelledby="edu-what"><h2 id="edu-what">O que é</h2><p className="cm-edu-text">{c.what}</p></section>
    <section className="care-card" aria-labelledby="edu-signs"><h2 id="edu-signs">Sinais de alerta</h2><ul className="cm-edu-signs">{c.signs.map((s) => <li key={s}>{s}</li>)}</ul><p className="cm-edu-text"><strong>{c.note}</strong></p></section>
    <section className="care-card" aria-labelledby="edu-team"><h2 id="edu-team">Quando procurar a equipe</h2><p className="cm-edu-text">{EDU_TEAM_TEXT}</p><Link className="btn-secondary" href="/care/equipe">Falar com a equipe</Link></section>
    <section className="care-panel care-urgent" aria-labelledby="edu-urg" data-edu-urgent><h2 id="edu-urg">Em tratamento? {WARNING_TITLE}</h2>
      <ul className="cm-edu-signs">{WARNING_SIGNS.map((w) => <li key={w}>{w}</li>)}</ul>
      <p className="cm-edu-text"><strong>Não espere resposta pelo app. {EMERGENCY_TEXT}</strong></p>
      <Link className="btn-primary" href="/care/sintoma">Registrar sintoma</Link><a className="btn-danger" href="tel:192">Ligar 192</a></section>
    <section className="care-card" aria-labelledby="edu-more"><h2 id="edu-more">Saiba mais</h2><p className="cm-sub">Fontes oficiais (abrem fora do app). Consultadas em {EDU_REVIEWED_AT}.</p>
      {c.sources.map((s) => <a key={s.url} className="btn-secondary cm-edu-src" href={s.url} target="_blank" rel="noopener noreferrer">Saiba mais: {s.name}</a>)}</section>
  </article>;
}
