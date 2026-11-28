'use strict';
/* =====================================================================
   Implantodontia — app de estudo
   Rotas (hash): #inicio · #tema-<n>-<resumo|lab|cards|questoes>
                 #todas · #erros · #simulado · #cards · #numeros · #pegadinhas · #cronograma
   ===================================================================== */
const KEY = 'implanto_ans_v1', KEY_CARDS = 'implanto_cards_v1', KEY_SIM = 'implanto_sim', KEY_HIST = 'implanto_sim_hist', KEY_THEME = 'implanto_theme';
const EXAME = new Date(2026, 11, 7); // 07/12/2026 — Estudo dirigido / Exame anual e 2º semestre
let answers = LS.get(KEY, {});
let known = LS.get(KEY_CARDS, {});
const MODS = AULAS.map((a, i) => Object.assign({}, a, { idx: i, qs: QUESTOES[a.id] || [] }));
const TOTAL = MODS.reduce((s, m) => s + m.qs.length, 0);
const ui = { filter: 'all', search: '' };

function stats(only) {
  let tot = 0, ans = 0, ok = 0;
  MODS.forEach((m, i) => {
    if (only !== undefined && i !== only) return;
    m.qs.forEach((q, j) => { tot++; const a = answers[i + '-' + j]; if (a !== undefined) { ans++; if (a === q.c) ok++; } });
  });
  return { tot, ans, ok, bad: ans - ok };
}
const saveAnswers = () => LS.set(KEY, answers);
function diasAteExame() { const h = new Date(); h.setHours(0, 0, 0, 0); return Math.round((EXAME - h) / 864e5); }

/* =====================================================================
   FIGURAS DOS RESUMOS
   ===================================================================== */
const FIGLIB = {
  conex: () => `<div class="grid3 fig3">${['HE', 'HI', 'CM'].map(k => `<div>${conexSVG(k)}</div>`).join('')}</div><p class="figcap">Esquema em corte (sem escala). No HE e no HI a junção pilar–implante (microgap) fica no nível da plataforma; no cone Morse o encaixe é cônico e praticamente sem fenda.</p>`,
  mucosa: () => `<svg class="chart fig-bio" viewBox="0 0 560 260" role="img" aria-label="Comparação entre dente e implante">
    <text x="140" y="16" class="ptl" text-anchor="middle">Dente</text><text x="420" y="16" class="ptl" text-anchor="middle">Implante</text>
    <rect x="0" y="150" width="560" height="110" class="bone"/>
    <path d="M110 30 Q140 22 170 30 L168 110 L160 240 Q140 254 120 240 L112 110 Z" class="toothf"/>
    <path d="M104 120 L104 240 M176 120 L176 240" class="pdl"/>
    ${[160, 180, 200, 220].map(y => `<line x1="104" y1="${y}" x2="114" y2="${y}" class="fib"/><line x1="166" y1="${y}" x2="176" y2="${y}" class="fib"/>`).join('')}
    ${[128, 138].map(y => `<line x1="80" y1="${y}" x2="112" y2="${y}" class="fib"/><line x1="168" y1="${y}" x2="200" y2="${y}" class="fib"/>`).join('')}
    <path d="M60 150 Q80 104 110 98 M220 150 Q200 104 170 98" class="muc"/>
    <rect x="398" y="80" width="44" height="40" rx="4" class="abut"/><path d="M394 120 L446 120 L446 240 Q420 256 394 240 Z" class="imp"/>
    ${[150, 172, 194, 216].map(y => `<path d="M394 ${y} l-8 5 l8 5 M446 ${y} l8 5 l-8 5" class="thr"/>`).join('')}
    ${[100, 110, 122, 134].map(y => `<line x1="360" y1="${y}" x2="396" y2="${y + 0}" class="fib par"/>`).join('')}
    <path d="M340 150 Q360 96 398 88 M500 150 Q480 96 442 88" class="muc"/>
    <text x="140" y="275" class="tick" text-anchor="middle"></text>
    <text x="20" y="132" class="tick">fibras ⊥</text><text x="300" y="112" class="tick">fibras ∥</text>
    <text x="196" y="200" class="tick">ligamento</text><text x="458" y="200" class="tick">osso direto</text>
    <text x="556" y="70" class="tick" text-anchor="end">~3–4 mm de mucosa</text></svg>
    <p class="figcap">No dente, fibras inseridas no cemento (perpendiculares) e ligamento periodontal. No implante, fibras paralelas sem inserção e osso em contato direto.</p>`,
  dist: () => `<svg class="chart" viewBox="0 0 560 170" role="img" aria-label="Distâncias de segurança">
    <rect x="20" y="40" width="70" height="100" rx="16" class="tooth"/><rect x="470" y="40" width="70" height="100" rx="16" class="tooth"/>
    <rect x="90" y="60" width="380" height="60" class="bone"/>
    <circle cx="${90 + 30 + 40}" cy="90" r="40" class="impc"/><circle cx="${90 + 30 + 80 + 60 + 40}" cy="90" r="40" class="impc"/>
    <line x1="90" y1="150" x2="120" y2="150" class="dim"/><text x="105" y="166" class="tick" text-anchor="middle">1,5 mm</text>
    <line x1="200" y1="150" x2="260" y2="150" class="dim"/><text x="230" y="166" class="tick" text-anchor="middle">3 mm</text>
    <line x1="340" y1="150" x2="470" y2="150" class="dim"/><text x="405" y="166" class="tick" text-anchor="middle">sobra / pôntico</text>
    <text x="160" y="94" class="ptl" text-anchor="middle">Ø</text><text x="300" y="94" class="ptl" text-anchor="middle">Ø</text>
    <text x="280" y="22" class="ptl" text-anchor="middle">Vista oclusal esquemática (escala ilustrativa)</text></svg>`,
  carga: () => `<svg class="chart" viewBox="0 0 560 110" role="img" aria-label="Linha do tempo dos protocolos de carga">
    <line x1="30" y1="60" x2="540" y2="60" class="ax"/>
    <rect x="30" y="44" width="60" height="32" rx="6" class="seg1"/><rect x="90" y="44" width="200" height="32" rx="0" class="seg2"/><rect x="290" y="44" width="250" height="32" rx="6" class="seg3"/>
    <text x="60" y="64" class="ptl" text-anchor="middle">imediata</text><text x="190" y="64" class="ptl" text-anchor="middle">precoce</text><text x="415" y="64" class="ptl" text-anchor="middle">convencional</text>
    <text x="30" y="96" class="tick" text-anchor="middle">dia 0</text><text x="90" y="96" class="tick" text-anchor="middle">1 sem</text><text x="290" y="96" class="tick" text-anchor="middle">2 meses</text>
    <text x="280" y="28" class="ptl" text-anchor="middle">Quando a prótese é instalada (ITI)</text></svg>`,
  moldeiras: () => `<div class="grid2"><div><svg class="chart" viewBox="0 0 260 170" role="img" aria-label="Moldeira fechada">
      <path d="M20 40 L240 40 L240 70 L20 70 Z" class="tray"/><rect x="20" y="70" width="220" height="40" class="imat"/>
      <path d="M118 112 L142 112 L136 74 L124 74 Z" class="abut"/><rect x="112" y="112" width="36" height="46" class="imp"/>
      <text x="130" y="14" class="ptl" text-anchor="middle">Fechada · transferente cônico</text><text x="130" y="168" class="tick" text-anchor="middle">fica na boca ao remover o molde</text></svg></div>
    <div><svg class="chart" viewBox="0 0 260 170" role="img" aria-label="Moldeira aberta">
      <path d="M20 40 L110 40 L110 70 L20 70 Z M150 40 L240 40 L240 70 L150 70 Z" class="tray"/><rect x="20" y="70" width="220" height="40" class="imat"/>
      <rect x="118" y="74" width="24" height="38" class="abut"/><rect x="126" y="22" width="8" height="54" class="scr"/><rect x="112" y="112" width="36" height="46" class="imp"/>
      <text x="130" y="14" class="ptl" text-anchor="middle">Aberta · transferente quadrado</text><text x="130" y="168" class="tick" text-anchor="middle">parafuso sai pela janela; sai preso no molde</text></svg></div></div>`,
  perimp: () => `<div class="grid3 fig3">${[['Saúde', 0, false], ['Mucosite', 0, true], ['Peri-implantite', 38, true]].map(([t, loss, inf]) => `<div><svg class="chart" viewBox="0 0 180 200" role="img" aria-label="${t}">
      <rect x="0" y="70" width="180" height="130" class="bone"/>${loss ? `<path d="M36 70 L68 ${70 + loss} L112 ${70 + loss} L144 70 Z" class="crat"/>` : ''}
      <path d="M20 70 Q40 40 66 34 M160 70 Q140 40 114 34" class="muc ${inf ? 'inf' : ''}"/>
      <rect x="70" y="20" width="40" height="30" rx="3" class="abut"/><path d="M70 50 L110 50 L110 180 Q90 194 70 180 Z" class="imp"/>
      <text x="90" y="14" class="ptl" text-anchor="middle">${t}</text></svg></div>`).join('')}</div><p class="figcap">Mucosite: inflamação só da mucosa (vermelho). Peri-implantite: inflamação + perda óssea em cratera.</p>`
};
function fillFigs(el) {
  $$('.figslot', el).forEach(s => {
    const f = FIGLIB[s.dataset.fig];
    if (f) { s.innerHTML = f(); return; }
    const ks = s.dataset.fig.split(/\s+/).filter(k => typeof REFIMG !== 'undefined' && REFIMG[k]);
    if (ks.length) s.innerHTML = ks.length > 1 ? `<div class="refgrid">${ks.map(refFig).join('')}</div>` : refFig(ks[0]);
  });
  if (typeof fillLivroPriv === 'function') fillLivroPriv(el);
}

/* =====================================================================
   QUESTÕES
   ===================================================================== */
function qCard(mi, qi, tag) {
  const m = MODS[mi], q = m.qs[qi], key = mi + '-' + qi, a = answers[key], done = a !== undefined;
  const opts = q.o.map((o, k) => { let c = ''; if (done) c = k === q.c ? 'right' : (k === a ? 'wrong' : 'dim'); return `<button class="opt ${c}" data-act="ans" data-m="${mi}" data-q="${qi}" data-o="${k}" ${done ? 'disabled' : ''}>${esc(o)}</button>`; }).join('');
  const ok = a === q.c;
  const st = done ? (ok ? '<span class="q-st ok">✓ acertou</span>' : '<span class="q-st no">✗ errou</span>') : '';
  return `<article class="q" id="q-${key}" style="--a:${m.cor}">
    <div class="q-h"><span class="q-tag">${tag}${q.p ? `<span class="q-src">${esc(q.p)}</span>` : ''}</span>${st}</div>
    <p class="q-txt">${esc(q.q)}</p><div class="opts">${opts}</div>
    ${done ? `<div class="fb ${ok ? 'ok' : 'no'}"><div class="fb-h"><span>${ok ? '✅ Correto!' : '❌ Incorreto — a certa é a ' + 'ABCDE'[q.c]}</span><button data-act="retry" data-m="${mi}" data-q="${qi}">Tentar de novo</button></div><p>${esc(q.e)}</p></div>` : ''}
  </article>`;
}
function passes(mi, qi) {
  const q = MODS[mi].qs[qi], a = answers[mi + '-' + qi];
  if (ui.filter === 'unanswered' && a !== undefined) return false;
  if (ui.filter === 'wrong' && (a === undefined || a === q.c)) return false;
  if (ui.filter === 'right' && a !== q.c) return false;
  if (ui.filter === 'caso' && !q.p) return false;
  const s = ui.search.trim().toLowerCase();
  if (s && !(q.q + ' ' + q.o.join(' ') + ' ' + q.e).toLowerCase().includes(s)) return false;
  return true;
}
function toolbar(showFilter = true) {
  const f = [['all', 'Todas'], ['unanswered', 'Não respondidas'], ['wrong', 'Erradas'], ['right', 'Acertadas'], ['caso', 'Casos e módulos']];
  return `<div class="toolbar">
    ${showFilter ? `<div class="seg" role="group" aria-label="Filtro">${f.map(([k, l]) => `<button data-act="filter" data-f="${k}" class="${ui.filter === k ? 'on' : ''}">${l}</button>`).join('')}</div>` : '<span></span>'}
    <input class="search" id="search" type="search" placeholder="Buscar palavra nas questões…" value="${esc(ui.search)}">
  </div>`;
}
function renderQuestionList(list, emptyMsg) {
  const cards = list.filter(([mi, qi]) => passes(mi, qi)).map(([mi, qi]) => qCard(mi, qi, `${MODS[mi].id} · Questão ${qi + 1}`));
  return cards.length ? cards.join('') : `<div class="empty">${emptyMsg || 'Nenhuma questão para este filtro.'}</div>`;
}
function onAnswer(mi, qi, o) {
  const key = mi + '-' + qi; if (answers[key] !== undefined) return;
  answers[key] = o; saveAnswers();
  const el = $('#q-' + key); if (el) el.outerHTML = qCard(mi, qi, el.querySelector('.q-tag').firstChild.textContent);
  renderSide();
}
function onRetry(mi, qi) {
  const key = mi + '-' + qi; delete answers[key]; saveAnswers();
  const el = $('#q-' + key); if (el) el.outerHTML = qCard(mi, qi, el.querySelector('.q-tag').firstChild.textContent);
  renderSide();
}
const allList = () => { const l = []; MODS.forEach((m, mi) => m.qs.forEach((_, qi) => l.push([mi, qi]))); return l; };

/* =====================================================================
   FLASHCARDS
   ===================================================================== */
const fc = { key: null, deck: [], i: 0, flip: false, only: false };
function buildDeck(mi) { const out = []; MODS.forEach((m, i) => { if (mi !== undefined && i !== mi) return; m.cards.forEach((c, j) => out.push({ mi: i, ci: j })); }); return out; }
function renderCards(el, mi) {
  const key = 'd' + (mi === undefined ? 'all' : mi);
  if (fc.key !== key) { fc.key = key; fc.deck = buildDeck(mi); fc.i = 0; fc.flip = false; }
  const list = fc.only ? fc.deck.filter(c => !known[c.mi + '-' + c.ci]) : fc.deck;
  const kn = fc.deck.filter(c => known[c.mi + '-' + c.ci]).length;
  if (fc.i >= list.length) fc.i = 0;
  const c = list[fc.i], m = c ? MODS[c.mi] : null, card = c ? m.cards[c.ci] : null;
  el.innerHTML = `<div class="fc-wrap">
    <div class="toolbar"><span class="note">${kn} de ${fc.deck.length} marcados como “sei” · <span class="kbd">espaço</span> vira · <span class="kbd">←</span><span class="kbd">→</span> navega</span>
      <div class="seg"><button data-act="fc-only" data-v="0" class="${!fc.only ? 'on' : ''}">Todos</button><button data-act="fc-only" data-v="1" class="${fc.only ? 'on' : ''}">Só os que não sei</button></div></div>
    <div class="pbar"><i style="width:${pct(kn, fc.deck.length)}%"></i></div>
    ${c ? `<div class="fc ${fc.flip ? 'flip' : ''}" data-act="fc-flip" style="--a:${m.cor}" role="button" tabindex="0" aria-label="Virar cartão">
      <div class="fc-in"><div class="fc-f"><small>${m.id} · ${fc.i + 1}/${list.length}</small>${esc(card[0])}<span class="hint">toque para ver a resposta</span></div>
      <div class="fc-b"><small>${m.id}</small>${esc(card[1])}</div></div></div>
    <div class="fc-ctl"><button class="btn" data-act="fc-prev">← Anterior</button>
      <div class="btns" style="margin:0"><button class="btn" data-act="fc-mark" data-v="0">🔁 Ainda não sei</button><button class="btn pri" data-act="fc-mark" data-v="1">✓ Já sei</button></div>
      <button class="btn" data-act="fc-next">Próximo →</button></div>
    <div class="btns" style="justify-content:center"><button class="btn sm" data-act="fc-shuffle">Embaralhar</button><button class="btn sm" data-act="fc-clear">Zerar marcações deste baralho</button></div>`
    : `<div class="empty">🎉 Você marcou todos os cartões como “sei”.<br><br><button class="btn" data-act="fc-only" data-v="0">Ver todos</button></div>`}
  </div>`;
}
function fcAct(act, v, el, mi) {
  const list = fc.only ? fc.deck.filter(c => !known[c.mi + '-' + c.ci]) : fc.deck;
  if (act === 'fc-flip') fc.flip = !fc.flip;
  if (act === 'fc-next') { fc.i = (fc.i + 1) % Math.max(1, list.length); fc.flip = false; }
  if (act === 'fc-prev') { fc.i = (fc.i - 1 + list.length) % Math.max(1, list.length); fc.flip = false; }
  if (act === 'fc-only') { fc.only = v === '1'; fc.i = 0; fc.flip = false; }
  if (act === 'fc-shuffle') { fc.deck = shuffle(fc.deck); fc.i = 0; fc.flip = false; }
  if (act === 'fc-clear') { fc.deck.forEach(c => delete known[c.mi + '-' + c.ci]); LS.set(KEY_CARDS, known); }
  if (act === 'fc-mark') {
    const c = list[fc.i]; if (!c) return;
    if (v === '1') known[c.mi + '-' + c.ci] = 1; else delete known[c.mi + '-' + c.ci];
    LS.set(KEY_CARDS, known); fc.flip = false;
    if (!(fc.only && v === '1')) fc.i = (fc.i + 1) % Math.max(1, list.length);
  }
  renderCards(el, mi);
}

/* =====================================================================
   SIMULADO
   ===================================================================== */
let sim = LS.get(KEY_SIM, null);
const simCfg = { mods: MODS.map((_, i) => i), n: 20, timer: true };
let simTick = null, simConfirm = false;
const saveSim = () => LS.set(KEY_SIM, sim);
function startSim(pool) {
  let qs = pool;
  if (!qs) { const all = []; simCfg.mods.forEach(mi => MODS[mi].qs.forEach((_, qi) => all.push([mi, qi]))); qs = shuffle(all).slice(0, simCfg.n === 'all' ? all.length : simCfg.n); }
  if (!qs.length) return;
  sim = { qs, ans: {}, cur: 0, t0: Date.now(), done: false, timer: simCfg.timer };
  simConfirm = false; saveSim(); render();
}
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
function renderSim(el) {
  clearInterval(simTick);
  if (!sim) {
    const hist = LS.get(KEY_HIST, []);
    el.innerHTML = `<div class="lab"><h3>📝 Monte seu simulado</h3><p class="muted">Questões sorteadas, sem gabarito durante a prova. No fim: nota, desempenho por tema e correção comentada. Não altera o progresso das listas.</p>
      <h4 class="h2" style="margin-top:8px">Temas</h4>
      <div class="chips">${MODS.map((m, i) => `<button class="chip ${simCfg.mods.includes(i) ? 'on' : ''}" style="--a:${m.cor}" data-act="sim-mod" data-v="${i}">${m.id} · ${m.titulo}</button>`).join('')}<button class="chip" data-act="sim-all">Todos</button></div>
      <h4 class="h2">Quantidade</h4>
      <div class="seg">${[10, 20, 40, 'all'].map(n => `<button data-act="sim-n" data-v="${n}" class="${simCfg.n == n ? 'on' : ''}">${n === 'all' ? 'Todas' : n}</button>`).join('')}</div>
      <h4 class="h2">Cronômetro</h4>
      <div class="seg"><button data-act="sim-timer" data-v="1" class="${simCfg.timer ? 'on' : ''}">Ligado</button><button data-act="sim-timer" data-v="0" class="${!simCfg.timer ? 'on' : ''}">Desligado</button></div>
      <div class="btns" style="margin-top:18px"><button class="btn pri" data-act="sim-start" ${simCfg.mods.length ? '' : 'disabled'}>Começar simulado →</button></div>
      <p class="note">Atalhos no computador: <span class="kbd">A</span>–<span class="kbd">E</span> responde · <span class="kbd">←</span><span class="kbd">→</span> navega.</p></div>
    ${hist.length ? `<div class="lab"><h3>Histórico</h3><table class="t sm"><thead><tr><th>Data</th><th>Nota</th><th>Acertos</th><th>Tempo</th></tr></thead><tbody>${hist.slice(-8).reverse().map(h => `<tr><td>${new Date(h.d).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</td><td><b>${pct(h.ok, h.n)}%</b></td><td>${h.ok}/${h.n}</td><td>${mmss(h.s)}</td></tr>`).join('')}</tbody></table></div>` : ''}`;
    return;
  }
  if (sim.done) return renderSimResult(el);
  const n = sim.qs.length, [mi, qi] = sim.qs[sim.cur], m = MODS[mi], q = m.qs[qi], sel = sim.ans[sim.cur];
  const answered = Object.keys(sim.ans).length;
  el.innerHTML = `<div class="simbar"><b>Questão ${sim.cur + 1} de ${n}</b><span class="note">${answered} respondidas</span>${sim.timer ? `<b id="simClock">⏱ ${mmss((Date.now() - sim.t0) / 1000)}</b>` : ''}
      <span><button class="btn sm" data-act="sim-quit">Abandonar</button> <button class="btn sm pri" data-act="sim-finish">${simConfirm ? `Confirmar (faltam ${n - answered})` : 'Finalizar'}</button></span></div>
    <div class="palette">${sim.qs.map((_, k) => `<button data-act="sim-go" data-v="${k}" class="${sim.ans[k] !== undefined ? 'ans' : ''} ${k === sim.cur ? 'cur' : ''}">${k + 1}</button>`).join('')}</div>
    <article class="q" style="--a:${m.cor}"><div class="q-h"><span class="q-tag">${m.id} · ${esc(m.titulo)}${q.p ? `<span class="q-src">${esc(q.p)}</span>` : ''}</span></div>
      <p class="q-txt">${esc(q.q.replace(/^\d+\.\s*/, ''))}</p>
      <div class="opts">${q.o.map((o, k) => `<button class="opt ${sel === k ? 'sel' : ''}" data-act="sim-ans" data-v="${k}">${esc(o)}</button>`).join('')}</div></article>
    <div class="pager"><button class="btn" data-act="sim-go" data-v="${sim.cur - 1}" ${sim.cur === 0 ? 'disabled' : ''}>← Anterior</button><button class="btn" data-act="sim-go" data-v="${sim.cur + 1}" ${sim.cur === n - 1 ? 'disabled' : ''}>Próxima →</button></div>`;
  if (sim.timer) simTick = setInterval(() => { const c = $('#simClock'); if (c) c.textContent = '⏱ ' + mmss((Date.now() - sim.t0) / 1000); else clearInterval(simTick); }, 1000);
}
function finishSim() {
  sim.done = true; sim.t1 = Date.now();
  const ok = sim.qs.filter(([mi, qi], k) => sim.ans[k] === MODS[mi].qs[qi].c).length;
  const hist = LS.get(KEY_HIST, []); hist.push({ d: Date.now(), ok, n: sim.qs.length, s: Math.round((sim.t1 - sim.t0) / 1000) }); LS.set(KEY_HIST, hist.slice(-30));
  saveSim(); render();
}
function renderSimResult(el) {
  const n = sim.qs.length, res = sim.qs.map(([mi, qi], k) => ({ mi, qi, k, a: sim.ans[k], ok: sim.ans[k] === MODS[mi].qs[qi].c }));
  const ok = res.filter(r => r.ok).length, sec = Math.round(((sim.t1 || Date.now()) - sim.t0) / 1000);
  const by = {}; res.forEach(r => { by[r.mi] = by[r.mi] || { n: 0, ok: 0 }; by[r.mi].n++; if (r.ok) by[r.mi].ok++; });
  const wrong = res.filter(r => !r.ok);
  el.innerHTML = `<div class="lab"><div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap">
      <div><div class="big-score" style="color:${pct(ok, n) >= 70 ? 'var(--ok)' : pct(ok, n) >= 50 ? 'var(--warn)' : 'var(--no)'}">${pct(ok, n)}%</div><div class="note">${ok} de ${n} certas · ${mmss(sec)} (${mmss(sec / n)} por questão)</div></div>
      <div style="flex:1;min-width:240px" class="hbars">${Object.entries(by).map(([mi, v]) => `<div class="hbar" style="--a:${MODS[mi].cor}"><span>${MODS[mi].id} · ${MODS[mi].titulo}</span><span class="tr"><i style="width:${pct(v.ok, v.n)}%;background:var(--a)"></i></span><span class="v">${v.ok}/${v.n}</span></div>`).join('')}</div></div>
    <div class="btns" style="margin-top:14px"><button class="btn pri" data-act="sim-new">Novo simulado</button>${wrong.length ? `<button class="btn" data-act="sim-redo">Refazer só as ${wrong.length} erradas</button>` : ''}</div></div>
    <h4 class="h2">Correção</h4>
    ${res.map(r => { const m = MODS[r.mi], q = m.qs[r.qi], txt = q.q.replace(/^\d+\.\s*/, ''), long = txt.length > 90; return `<details class="rev" ${r.ok ? '' : 'open'} style="--a:${m.cor}"><summary>${r.ok ? '✅' : r.a === undefined ? '⬜' : '❌'} ${r.k + 1}. <span class="q-tag">${m.id}</span> ${long ? esc(txt.slice(0, 90)) + '…' : esc(txt)}</summary>
      ${long ? `<p>${esc(txt)}</p>` : ''}<p>Sua resposta: <b class="${r.ok ? 'ok' : 'no'}">${r.a === undefined ? 'em branco' : esc(q.o[r.a])}</b></p>${r.ok ? '' : `<p>Correta: <b class="ok">${esc(q.o[q.c])}</b></p>`}<p class="muted">${esc(q.e)}</p></details>`; }).join('')}`;
}
function simAct(act, v) {
  if (act === 'sim-mod') { const i = +v; simCfg.mods = simCfg.mods.includes(i) ? simCfg.mods.filter(x => x !== i) : simCfg.mods.concat(i).sort((a, b) => a - b); }
  if (act === 'sim-all') simCfg.mods = simCfg.mods.length === MODS.length ? [] : MODS.map((_, i) => i);
  if (act === 'sim-n') simCfg.n = v === 'all' ? 'all' : +v;
  if (act === 'sim-timer') simCfg.timer = v === '1';
  if (act === 'sim-start') return startSim();
  if (act === 'sim-ans') { sim.ans[sim.cur] = +v; simConfirm = false; saveSim(); }
  if (act === 'sim-go') { const k = +v; if (k >= 0 && k < sim.qs.length) sim.cur = k; saveSim(); }
  if (act === 'sim-finish') { const left = sim.qs.length - Object.keys(sim.ans).length; if (left && !simConfirm) simConfirm = true; else return finishSim(); }
  if (act === 'sim-quit' || act === 'sim-new') { sim = null; saveSim(); }
  if (act === 'sim-redo') { const pool = sim.qs.filter(([mi, qi], k) => sim.ans[k] !== MODS[mi].qs[qi].c); return startSim(shuffle(pool)); }
  render();
}

/* =====================================================================
   VIEWS
   ===================================================================== */
function viewHome(el) {
  const s = stats(), d = diasAteExame();
  const weak = MODS.map((m, i) => ({ m, i, st: stats(i) })).filter(x => x.st.ans >= 5).sort((a, b) => a.st.ok / a.st.ans - b.st.ok / b.st.ans)[0];
  const next = MODS.map((m, i) => ({ m, i, st: stats(i) })).find(x => x.st.ans < x.st.tot);
  const nCards = MODS.reduce((a, m) => a + m.cards.length, 0);
  el.innerHTML = `<div class="hero"><div class="hero-top"><div><h2>Implantodontia — Exame anual e 2º semestre</h2><p>Todo o conteúdo teórico do cronograma 2026 (5º Integral/Vespertino), em ${MODS.length} temas: resumos didáticos, laboratórios interativos, flashcards e ${TOTAL} questões comentadas.</p></div>
      ${d >= 0 ? `<div class="count"><b>${d}</b><span>${d === 1 ? 'dia' : 'dias'} até 07/12</span></div>` : ''}</div>
    <div class="stats"><div class="stat"><small>Respondidas</small><b>${s.ans}/${s.tot}</b></div><div class="stat"><small>Acerto</small><b>${pct(s.ok, s.ans)}%</b></div><div class="stat"><small>Erros para revisar</small><b>${s.bad}</b></div><div class="stat"><small>Flashcards “sei”</small><b>${Object.keys(known).length}/${nCards}</b></div></div>
    <div class="btns" style="margin-top:16px">${next ? `<a class="btn pri" href="#tema-${next.i}-${next.st.ans ? 'questoes' : 'resumo'}">${next.st.ans ? 'Continuar' : 'Começar'}: ${next.m.id} →</a>` : '<a class="btn pri" href="#simulado">Fazer um simulado →</a>'}<a class="btn" href="#numeros">🔢 Números que caem</a>${s.bad ? `<a class="btn" href="#erros">Revisar ${s.bad} erro(s)</a>` : ''}${weak ? `<a class="btn" href="#tema-${weak.i}-resumo">Ponto fraco: ${weak.m.id} (${pct(weak.st.ok, weak.st.ans)}%)</a>` : ''}</div></div>
  <div class="trap"><b>Prioridades para o exame:</b><ol class="prio">
    <li><b>Osseointegração</b>, critérios de sucesso e dente × implante</li>
    <li><b>Conexões</b> e nomenclatura dos componentes</li>
    <li><b>Distâncias e planejamento</b> (1,5 / 3 / 2 mm, densidade óssea)</li>
    <li><b>Moldagem aberta × fechada</b> e modelo de trabalho</li>
    <li><b>Cirurgia</b> (47 °C, sequência de brocas, protocolos de carga)</li>
    <li><b>Prótese</b> cimentada × parafusada e provisórios</li>
    <li><b>Mucosite × peri-implantite</b></li></ol></div>
  <h3 class="h2">Roteiro sugerido para cada tema</h3>
  <ol class="how"><li><b>Resumo</b>: leia a ideia central e as pegadinhas.</li><li><b>Laboratório</b>: use os simuladores e os jogos de ordenar etapas.</li><li><b>Flashcards</b>: números e definições na ponta da língua.</li><li><b>Questões</b>: resolva e leia o comentário de cada erro.</li><li><b>Simulado</b>: misture temas, com cronômetro.</li></ol>
  <h3 class="h2">Temas</h3>
  <div class="acards">${MODS.map((m, i) => { const st = stats(i); return `<div class="acard" style="--a:${m.cor}"><b class="id">${m.id} · ${m.cap}</b><h4>${m.titulo}</h4><p>${m.tema}</p>
    <div class="pbar"><i style="width:${pct(st.ok, st.tot)}%"></i><i class="bad" style="width:${pct(st.bad, st.tot)}%"></i></div><span class="note">${st.ok} certas · ${st.bad} erradas · ${st.tot - st.ans} por fazer</span>
    <div class="links"><a class="btn sm" href="#tema-${i}-resumo">📖 Resumo</a><a class="btn sm" href="#tema-${i}-lab">🧪 Lab</a><a class="btn sm" href="#tema-${i}-questoes">🎯 ${st.tot}</a></div></div>`; }).join('')}</div>
  <p class="note" style="margin-top:20px">Material montado a partir de fontes abertas (literatura clássica e consensos — Brånemark, Albrektsson, ITI, Misch, Lekholm & Zarb, Workshop 2017 — e materiais didáticos de universidades públicas), organizado pelo cronograma da disciplina. Não substitui os slides e as orientações dos professores; quando a disciplina usar outro valor ou protocolo, vale o da disciplina.</p>`;
}
function viewNumeros(el) {
  el.innerHTML = `<p class="muted">Os números e valores de referência que mais aparecem em prova. Toque no tema para abrir o resumo.</p><div class="fgrid">${NUMEROS.map(([a, n, f, nt]) => { const m = MODS.find(x => x.id === a); return `<div class="fitem" style="--a:${m.cor}"><small><a href="#tema-${m.idx}-resumo" style="color:inherit">${a} · ${m.titulo}</a></small><b>${esc(n)}</b><span class="f">${esc(f)}</span>${nt ? `<span>${esc(nt)}</span>` : ''}</div>`; }).join('')}</div>`;
}
function viewTraps(el) {
  el.innerHTML = MODS.map(m => `<section class="sec" style="--a:${m.cor}"><h3><span class="n">${m.id.replace('Tema ', '')}</span> ${m.titulo}</h3><ul class="traps">${m.pegadinhas.map(p => `<li>${esc(p)}</li>`).join('')}</ul></section>`).join('');
}
function viewCrono(el) {
  const d = diasAteExame();
  el.innerHTML = `<div class="tldr">${d >= 0 ? `Faltam <b>${d} dias</b> para o <b>estudo dirigido do Exame anual e do 2º semestre (07/12)</b>. ` : ''}Cada aula teórica do cronograma está ligada ao tema da plataforma que a cobre.</div>
    <div class="crono">${CRONO.map(([dt, t, ts]) => `<div class="cr-row ${ts.length ? '' : 'ev'}"><div class="cr-d">${dt}</div><div class="cr-t"><p>${esc(t)}</p>${ts.length ? `<div class="cr-l">${ts.map(i => `<a class="chip on" style="--a:${MODS[i].cor}" href="#tema-${i}-resumo">${MODS[i].id} · ${esc(MODS[i].titulo)}</a>`).join('')}</div>` : ''}</div></div>`).join('')}</div>`;
}
function viewAula(el, mi, tab) {
  const m = MODS[mi];
  if (tab === 'resumo') {
    el.innerHTML = m.resumo + `<section class="sec"><h3>⚠️ Pegadinhas deste tema</h3><ul class="traps">${m.pegadinhas.map(p => `<li>${esc(p)}</li>`).join('')}</ul></section>
      <div class="pager"><a class="btn" href="#tema-${mi}-lab">🧪 Ir para o laboratório</a><a class="btn pri" href="#tema-${mi}-questoes">🎯 Resolver as ${m.qs.length} questões →</a></div>`;
    fillFigs(el);
  } else if (tab === 'lab') {
    el.innerHTML = '<div id="labRoot"></div>' + `<div class="pager"><a class="btn" href="#tema-${mi}-resumo">← Resumo</a><a class="btn pri" href="#tema-${mi}-questoes">🎯 Questões →</a></div>`;
    LAB[m.lab]($('#labRoot', el));
  } else if (tab === 'cards') {
    renderCards(el, mi);
  } else {
    const list = m.qs.map((_, qi) => [mi, qi]), nxt = MODS[mi + 1];
    el.innerHTML = toolbar() + `<div id="qlist">${renderQuestionList(list)}</div>
      <div class="pager"><a class="btn" href="#tema-${mi}-resumo">← Resumo</a>${nxt ? `<a class="btn pri" href="#tema-${mi + 1}-resumo">Próximo: ${nxt.id} →</a>` : '<a class="btn pri" href="#simulado">Fazer um simulado →</a>'}</div>`;
  }
}

/* ---------- barra lateral ---------- */
function parse() {
  const h = (location.hash || '').replace(/^#\/?/, '') || 'inicio', p = h.split('-');
  if (p[0] === 'tema') { const m = clamp(parseInt(p[1], 10) || 0, 0, MODS.length - 1); const tab = ['resumo', 'lab', 'cards', 'questoes'].includes(p[2]) ? p[2] : 'resumo'; return { v: 'aula', m, tab }; }
  return { v: ['inicio', 'todas', 'erros', 'simulado', 'cards', 'numeros', 'pegadinhas', 'cronograma'].includes(h) ? h : 'inicio' };
}
function renderSide() {
  const s = stats();
  $('#score').innerHTML = `<div class="row"><span>Acertos</span><b>${s.ok} / ${s.tot}</b></div>
    <div class="pbar"><i style="width:${pct(s.ok, s.tot)}%"></i><i class="bad" style="width:${pct(s.bad, s.tot)}%"></i></div>
    <div class="row"><span>${s.ans} respondidas · ${pct(s.ok, s.ans)}% de acerto</span></div>`;
  const r = parse(), on = c => c ? 'on' : '';
  $('#nav').innerHTML = `<a href="#inicio" class="${on(r.v === 'inicio')}"><span class="ic">🏠</span><span class="lbl"><span>Início</span></span></a>
    <a href="#cronograma" class="${on(r.v === 'cronograma')}"><span class="ic">📅</span><span class="lbl"><span>Cronograma → temas</span></span></a>
    <h6>Temas</h6>
    ${MODS.map((m, i) => { const st = stats(i); return `<a href="#tema-${i}-${r.v === 'aula' ? r.tab : 'resumo'}" class="${on(r.v === 'aula' && r.m === i)}" style="--a:${m.cor}"><span class="dot"></span><span class="lbl"><b>${m.id}</b><span>${m.titulo}</span></span><span class="cnt ${st.ans === st.tot ? 'full' : ''}">${st.ok}/${st.tot}</span></a>`; }).join('')}
    <h6>Praticar</h6>
    <a href="#simulado" class="${on(r.v === 'simulado')}"><span class="ic">📝</span><span class="lbl"><span>Simulado</span></span>${sim && !sim.done ? '<span class="cnt">em andamento</span>' : ''}</a>
    <a href="#todas" class="${on(r.v === 'todas')}"><span class="ic">🔥</span><span class="lbl"><span>Todas as ${TOTAL} questões</span></span></a>
    <a href="#erros" class="${on(r.v === 'erros')}"><span class="ic">🔁</span><span class="lbl"><span>Revisar erros</span></span>${s.bad ? `<span class="badge">${s.bad}</span>` : ''}</a>
    <a href="#cards" class="${on(r.v === 'cards')}"><span class="ic">🃏</span><span class="lbl"><span>Flashcards (todos)</span></span></a>
    <h6>Consulta</h6>
    <a href="#numeros" class="${on(r.v === 'numeros')}"><span class="ic">🔢</span><span class="lbl"><span>Números que caem</span></span></a>
    <a href="#pegadinhas" class="${on(r.v === 'pegadinhas')}"><span class="ic">⚠️</span><span class="lbl"><span>Pegadinhas</span></span></a>
    <h6>Progresso</h6>
    <a href="#inicio" data-act="reset-all"><span class="ic">♻️</span><span class="lbl"><span id="resetLbl">Zerar respostas das questões</span></span></a>`;
}

let lastHash = null, resetArmed = false;
function render() {
  const r = parse(), oldView = $('#view'), tabs = $('#tabs');
  const view = oldView.cloneNode(false); oldView.replaceWith(view);
  closeMenu();
  if (location.hash !== lastHash) { ui.filter = r.v === 'erros' ? 'wrong' : 'all'; ui.search = ''; }
  renderSide();
  const set = (t, s) => { $('#title').textContent = t; $('#subtitle').innerHTML = s || ''; document.title = t + ' · Implantodontia'; };
  document.documentElement.style.setProperty('--a', r.v === 'aula' ? MODS[r.m].cor : '#2dd4bf');
  tabs.hidden = r.v !== 'aula';
  if (r.v === 'aula') {
    const m = MODS[r.m];
    set(`${m.id}: ${m.titulo}`, `${m.cap} · ${m.tema}`);
    tabs.innerHTML = [['resumo', '📖 Resumo'], ['lab', '🧪 Laboratório'], ['cards', '🃏 Flashcards'], ['questoes', `🎯 Questões (${m.qs.length})`]]
      .map(([k, l]) => `<a href="#tema-${r.m}-${k}" class="${r.tab === k ? 'on' : ''}">${l}</a>`).join('');
    viewAula(view, r.m, r.tab);
  } else if (r.v === 'todas' || r.v === 'erros') {
    set(r.v === 'erros' ? '🔁 Revisar erros' : `🔥 Todas as ${TOTAL} questões`, r.v === 'erros' ? 'Refaça as questões que você errou. Ao acertar, ela sai desta lista na próxima visita.' : 'Todas as questões de todos os temas');
    view.innerHTML = toolbar(r.v !== 'erros') + `<div id="qlist">${renderQuestionList(allList(), r.v === 'erros' ? '🎉 Nenhum erro para revisar.' : undefined)}</div>`;
  } else if (r.v === 'simulado') { set('📝 Simulado', 'Questões sorteadas, correção no final'); renderSim(view); }
  else if (r.v === 'cards') { set('🃏 Flashcards', 'Todos os cartões de todos os temas'); renderCards(view); }
  else if (r.v === 'numeros') { set('🔢 Números que caem', 'Distâncias, tempos, doses e classificações num lugar só'); viewNumeros(view); }
  else if (r.v === 'pegadinhas') { set('⚠️ Pegadinhas', 'Os erros mais comuns, tema por tema'); viewTraps(view); }
  else if (r.v === 'cronograma') { set('📅 Cronograma', 'Cada aula do semestre e onde estudar'); viewCrono(view); }
  else { set('Início', 'Implantodontia · 5º ano · 2026'); viewHome(view); }
  if (location.hash !== lastHash) { window.scrollTo(0, 0); lastHash = location.hash; }
}

/* ---------- eventos globais ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const a = t.dataset.act, r = parse();
  if (a === 'ans') return onAnswer(+t.dataset.m, +t.dataset.q, +t.dataset.o);
  if (a === 'retry') return onRetry(+t.dataset.m, +t.dataset.q);
  if (a === 'filter') { ui.filter = t.dataset.f; return render(); }
  if (a.startsWith('fc-')) return fcAct(a, t.dataset.v, $('#view'), r.v === 'aula' ? r.m : undefined);
  if (a.startsWith('sim-')) return simAct(a, t.dataset.v);
  if (a === 'reset-all') {
    e.preventDefault();
    if (!resetArmed) { resetArmed = true; $('#resetLbl').textContent = 'Toque de novo para confirmar'; setTimeout(() => { resetArmed = false; const l = $('#resetLbl'); if (l) l.textContent = 'Zerar respostas das questões'; }, 3500); return; }
    resetArmed = false; answers = {}; saveAnswers(); render();
  }
});
document.addEventListener('input', e => {
  if (e.target.id === 'search') {
    ui.search = e.target.value;
    const r = parse(), list = r.v === 'aula' ? MODS[r.m].qs.map((_, qi) => [r.m, qi]) : allList();
    $('#qlist').innerHTML = renderQuestionList(list);
  }
});
document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea, select')) return;
  const r = parse(), inCards = r.v === 'cards' || (r.v === 'aula' && r.tab === 'cards');
  if (inCards && $('.fc')) {
    const mi = r.v === 'aula' ? r.m : undefined;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); fcAct('fc-flip', null, $('#view'), mi); }
    if (e.key === 'ArrowRight') fcAct('fc-next', null, $('#view'), mi);
    if (e.key === 'ArrowLeft') fcAct('fc-prev', null, $('#view'), mi);
  }
  if (r.v === 'simulado' && sim && !sim.done) {
    const k = 'abcde'.indexOf(e.key.toLowerCase());
    if (k >= 0 && k < MODS[sim.qs[sim.cur][0]].qs[sim.qs[sim.cur][1]].o.length) simAct('sim-ans', k);
    if (e.key === 'ArrowRight') simAct('sim-go', sim.cur + 1);
    if (e.key === 'ArrowLeft') simAct('sim-go', sim.cur - 1);
  }
  if (e.key === 'Escape') closeMenu();
});
function closeMenu() { $('#side').classList.remove('open'); $('#scrim').classList.remove('open'); }
$('#menuBtn').addEventListener('click', () => { $('#side').classList.add('open'); $('#scrim').classList.add('open'); });
$('#scrim').addEventListener('click', closeMenu);
$('#themeBtn').addEventListener('click', () => {
  const t = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', t); LS.set(KEY_THEME, t);
});
window.addEventListener('hashchange', render);
render();
