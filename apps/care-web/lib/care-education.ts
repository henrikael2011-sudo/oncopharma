// M26 — "Entenda seu câncer": cards educativos por tipo de câncer (RASCUNHO, aguardando revisão do farmacêutico).
// Texto escrito SOMENTE a partir das páginas oficiais listadas em `sources` (lidas em 30/11/2026). Nenhum limiar,
// dose ou conduta nova: a parte "quando procurar a equipe" reaproveita os textos aprovados de care-guidance.ts
// (WARNING_SIGNS, febre 37,8 °C, 192). O app não diagnostica; quem avalia e decide é a equipe.
export const EDU_STATUS = 'Conteúdo educativo · aguardando revisão do farmacêutico';
export const EDU_DISCLAIMER = 'Não substitui a orientação da sua equipe de saúde.';
export const EDU_TITLE = 'Entenda seu câncer';
export const EDU_LEAD = 'Escolha um tipo de câncer para ler, em poucas palavras, o que é e quais sinais merecem atenção.';
export const EDU_REVIEWED_AT = '30/11/2026';
export const EDU_TEAM_TEXT = 'Notou um sinal novo, ou que não passa? Conte para a sua equipe. Ela avalia e orienta você.';
export type EduSource = { name: string; url: string };
export type EduCard = { id: string; title: string; short: string; what: string; signs: string[]; note: string; sources: EduSource[] };

const INCA = (t: string) => `https://www.gov.br/inca/pt-br/assuntos/cancer/tipos/${t}`;
export const EDU_CARDS: EduCard[] = [
  { id: 'mama', title: 'Câncer de mama', short: 'Mama',
    what: 'É uma doença causada pela multiplicação desordenada de células anormais da mama, que forma um tumor. Também pode acontecer em homens, mas é raro.',
    signs: ['Nódulo (caroço) na mama ou na axila, geralmente endurecido, sem dor e que vai crescendo', 'Inchaço ou aumento do tamanho da mama', 'Pele da mama parecida com casca de laranja, ou repuxada', 'Saída de líquido pelo mamilo sem apertar, ou com sangue, fora da amamentação', 'Mamilo que mudou de formato ou de posição, ou ficou voltado para dentro', 'Feridas ou coceira que não saram, principalmente no mamilo', 'Dor na mama ou na axila que não passa', 'Pequenos caroços no pescoço ou embaixo dos braços'],
    note: 'Nem todo caroço é câncer. Mas toda mudança deve ser avaliada por um médico.',
    sources: [{ name: 'FEMAMA — Sinais e sintomas', url: 'https://femama.org.br/beabadocancerdemama/sinais-e-sintomas/' }, { name: 'INCA — Câncer de mama', url: INCA('mama') }] },
  { id: 'prostata', title: 'Câncer de próstata', short: 'Próstata',
    what: 'A próstata é uma glândula que só o homem possui e fica logo abaixo da bexiga. No início, o câncer de próstata costuma crescer em silêncio, sem sintomas.',
    signs: ['Dificuldade para urinar', 'Jato de urina mais fraco', 'Vontade de urinar mais vezes, de dia ou à noite', 'Sangue na urina', 'Na fase avançada: dor nos ossos'],
    note: 'Na maior parte das vezes, esses sintomas não são causados por câncer, mas é importante que sejam investigados.',
    sources: [{ name: 'INCA — Câncer de próstata', url: INCA('prostata') }] },
  { id: 'colorretal', title: 'Câncer colorretal (intestino)', short: 'Intestino (colorretal)',
    what: 'Também chamado de câncer de intestino ou de cólon e reto. Ele se desenvolve no intestino grosso (cólon) ou no reto, a parte final do intestino, e muitas vezes começa a partir de pólipos.',
    signs: ['Sangue nas fezes', 'Mudança no funcionamento do intestino (prisão de ventre ou diarreia)', 'Dor, cólica ou desconforto na barriga', 'Fraqueza e anemia', 'Perda de peso sem causa aparente', 'Fezes muito finas e compridas', 'Sensação de não ter esvaziado o intestino', 'Caroço (massa) na barriga'],
    note: 'Na maioria das vezes, esses sintomas não são causados por câncer, mas precisam ser investigados, principalmente se não melhorarem em alguns dias.',
    sources: [{ name: 'INCA — Câncer de intestino', url: INCA('intestino') }] },
  { id: 'pulmao', title: 'Câncer de pulmão', short: 'Pulmão',
    what: 'O câncer de pulmão se desenvolve a partir do crescimento desordenado das células. O cigarro e a fumaça do cigarro de outras pessoas são os principais fatores de risco, mas ele também pode acontecer em quem nunca fumou.',
    signs: ['Tosse que não passa', 'Catarro com sangue', 'Dor no peito', 'Rouquidão', 'Falta de ar que vai piorando', 'Perda de peso e de apetite', 'Pneumonia ou bronquite que voltam várias vezes', 'Cansaço ou fraqueza', 'Em quem fuma: a tosse muda e aparecem crises em horários diferentes do normal'],
    note: 'Os sintomas costumam aparecer quando a doença já está avançada. Se tiver algum deles, procure atendimento médico.',
    sources: [{ name: 'INCA — Câncer de pulmão', url: INCA('pulmao') }, { name: 'Oncoguia — Câncer de pulmão', url: 'https://www.oncoguia.org.br/cancer/cancer-de-pulmao/' }] },
  { id: 'colo-do-utero', title: 'Câncer do colo do útero', short: 'Colo do útero',
    what: 'Ele se desenvolve pelo crescimento anormal de células no colo do útero, a parte do útero que o liga à vagina. Está fortemente ligado à infecção persistente pelo vírus HPV.',
    signs: ['Sangramento durante ou depois da relação sexual', 'Sangramento entre as menstruações', 'Sangramento depois da menopausa', 'Dor durante a relação sexual', 'Corrimento com sangue ou com mau cheiro', 'Em casos mais avançados: dor na pelve ou na parte baixa das costas, cansaço intenso, inchaço e dor nas pernas'],
    note: 'No início, pode não dar sintomas. Esses sinais devem ser investigados por um profissional de saúde.',
    sources: [{ name: 'INCA — Câncer do colo do útero', url: INCA('colo-do-utero') }] },
  { id: 'linfomas', title: 'Linfomas', short: 'Linfomas',
    what: 'Linfomas são cânceres que começam no sistema linfático, parte do sistema de defesa do corpo (gânglios, também chamados de linfonodos). Os dois grandes grupos são o linfoma de Hodgkin e o linfoma não Hodgkin.',
    signs: ['Ínguas (gânglios inchados), muitas vezes sem dor, no pescoço, nas axilas ou na virilha', 'Febre', 'Suor excessivo à noite', 'Perda de peso sem motivo aparente', 'Coceira no corpo', 'Cansaço', 'Quando está no peito: tosse, falta de ar e dor no peito', 'Quando está na barriga: desconforto e barriga inchada'],
    note: 'Os sintomas dependem do lugar do corpo onde o linfoma está. Se notar algum deles, procure um profissional de saúde.',
    sources: [{ name: 'INCA — Linfoma de Hodgkin', url: INCA('linfoma-de-hodgkin') }, { name: 'INCA — Linfoma não Hodgkin', url: INCA('linfoma-nao-hodgkin') }] },
];
export function eduCard(id: string): EduCard | undefined { return EDU_CARDS.find((c) => c.id === id); }
