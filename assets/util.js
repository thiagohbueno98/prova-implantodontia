'use strict';
/* =====================================================================
   Implantodontia — utilidades e widgets reaproveitáveis
   ===================================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = (n, d = 1) => Number(n).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtA = (n, d = 2) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: d });
const pct = (a, b) => (b ? Math.round(100 * a / b) : 0);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* armazenamento indisponível */ } }
};
function parseNum(s, d = 0) { const v = parseFloat(String(s).trim().replace(',', '.')); return isFinite(v) ? v : d; }

/* ---------- gráfico de linhas simples (SVG) ---------- */
// series: [{f: x=>y, cls:'c1', lab:'...'}]; marks: [{x, lab}]
function lineChart({ xr, yr, xl, yl, series, marks = [], w = 520, h = 280, xticks = [], yticks = [], areas = [] }) {
  const m = { l: 44, r: 16, t: 14, b: 38 }, W = w - m.l - m.r, H = h - m.t - m.b;
  const X = x => m.l + (x - xr[0]) / (xr[1] - xr[0]) * W, Y = y => m.t + H - (y - yr[0]) / (yr[1] - yr[0]) * H;
  const path = f => { let d = ''; for (let i = 0; i <= 120; i++) { const x = xr[0] + (xr[1] - xr[0]) * i / 120; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); } return d; };
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img">
    ${areas.map(a => `<rect x="${X(a.x0)}" y="${m.t}" width="${X(a.x1) - X(a.x0)}" height="${H}" class="band-${a.cls}"/><text x="${(X(a.x0) + X(a.x1)) / 2}" y="${m.t + 12}" class="tick" text-anchor="middle">${a.lab}</text>`).join('')}
    <line class="ax" x1="${m.l}" y1="${m.t + H}" x2="${m.l + W}" y2="${m.t + H}"/><line class="ax" x1="${m.l}" y1="${m.t}" x2="${m.l}" y2="${m.t + H}"/>
    ${xticks.map(t => `<text class="tick" x="${X(t)}" y="${m.t + H + 15}" text-anchor="middle">${t}</text>`).join('')}
    ${yticks.map(t => `<text class="tick" x="${m.l - 6}" y="${Y(t) + 4}" text-anchor="end">${t}</text>`).join('')}
    <text class="axl" x="${m.l + W / 2}" y="${h - 4}" text-anchor="middle">${xl}</text>
    <text class="axl" x="12" y="${m.t + H / 2}" text-anchor="middle" transform="rotate(-90 12 ${m.t + H / 2})">${yl}</text>
    ${marks.map(k => `<line class="gd" x1="${X(k.x)}" y1="${m.t}" x2="${X(k.x)}" y2="${m.t + H}"/>${k.lab ? `<text class="ptl" x="${X(k.x) + 4}" y="${m.t + 26}">${k.lab}</text>` : ''}`).join('')}
    ${series.map(s => `<path class="cv ${s.cls}" d="${path(s.f)}"/>`).join('')}
    ${series.map(s => s.lab ? `<text class="cvl ${s.cls}" x="${X(s.lx)}" y="${Y(s.f(s.lx)) + (s.dy || -8)}">${s.lab}</text>` : '').join('')}
    ${marks.filter(k => k.pts).map(k => k.pts.map(p => `<circle class="pt" cx="${X(k.x)}" cy="${Y(p)}" r="4.5"/>`).join('')).join('')}
  </svg>`;
}

/* ---------- jogo: ordenar etapas ---------- */
// steps: textos na ordem correta. Toque nas etapas na ordem certa.
function orderGame(el, steps, { title = 'Coloque na ordem', note = '' } = {}) {
  let pool = shuffle(steps.map((s, i) => ({ s, i }))), done = [], errs = 0, flash = null;
  const draw = () => {
    el.innerHTML = `<div class="ord"><div class="ord-h"><b>${title}</b><span class="note">${done.length}/${steps.length} · erros: ${errs}</span></div>
      ${note ? `<p class="note">${note}</p>` : ''}
      <ol class="ord-done">${done.map(d => `<li>${esc(d.s)}</li>`).join('')}</ol>
      ${pool.length ? `<p class="note">Toque na <b>próxima</b> etapa:</p><div class="ord-pool">${pool.map(p => `<button class="ord-b ${flash === p.i ? 'bad' : ''}" data-oi="${p.i}">${esc(p.s)}</button>`).join('')}</div>`
        : `<div class="fb ${errs ? 'no' : 'ok'}"><div class="fb-h"><span>${errs ? `Concluído com ${errs} erro(s). Refaça até zerar!` : '✅ Sequência perfeita!'}</span></div></div>`}
      <div class="btns"><button class="btn sm" data-ord="reset">Embaralhar e recomeçar</button></div></div>`;
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-oi]');
    if (b) {
      const i = +b.dataset.oi;
      if (i === done.length) { done.push(pool.find(p => p.i === i)); pool = pool.filter(p => p.i !== i); flash = null; }
      else { errs++; flash = i; }
      return draw();
    }
    if (e.target.closest('[data-ord="reset"]')) { pool = shuffle(steps.map((s, i) => ({ s, i }))); done = []; errs = 0; flash = null; draw(); }
  });
  draw();
}

/* ---------- jogo: escolha por item (classificar / identificar) ---------- */
// items: [{t: texto, c: índice certo, e: explicação, o?: opções próprias}]; opts: opções comuns
function pickGame(el, items, opts, { title = '', note = '' } = {}) {
  const ans = {};
  const draw = () => {
    const ok = items.filter((it, i) => ans[i] === it.c).length, n = Object.keys(ans).length;
    el.innerHTML = `${title ? `<div class="ord-h"><b>${title}</b><span class="note">${ok}/${items.length} certas · ${n} respondidas</span></div>` : ''}${note ? `<p class="note">${note}</p>` : ''}
      ${items.map((it, i) => { const o = it.o || opts, a = ans[i], d = a !== undefined; return `<div class="game-item"><div>${it.t}</div><div class="gbtns">${o.map((x, k) => `<button data-pi="${i}" data-pk="${k}" class="${d ? (k === it.c ? 'right' : k === a ? 'wrong' : '') : ''}" ${d ? 'disabled' : ''}>${x}</button>`).join('')}</div>${d ? `<div class="gexp">${a === it.c ? '✅' : '❌'} ${it.e}</div>` : ''}</div>`; }).join('')}
      <div class="btns"><button class="btn sm" data-pg="reset">Zerar</button></div>`;
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-pi]');
    if (b) { ans[+b.dataset.pi] = +b.dataset.pk; return draw(); }
    if (e.target.closest('[data-pg="reset"]')) { for (const k in ans) delete ans[k]; draw(); }
  });
  draw();
}
