'use strict';
/* =====================================================================
   Parte privada: figuras e trechos do livro de referência, cifrados.
   Os arquivos em assets/livro/ só abrem com a senha (AES-GCM + PBKDF2).
   A chave derivada fica guardada só neste aparelho (localStorage).
   ===================================================================== */
const LP = {
  KEY: 'implanto_livro_key',
  key: null, data: null, urls: {}, busy: null,
  async meta() { const r = await fetch('assets/livro/meta.json', { cache: 'no-cache' }); if (!r.ok) throw new Error('sem meta'); return r.json(); },
  async open(bin) {
    const iv = bin.slice(0, 12), ct = bin.slice(12);
    return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, this.key, ct));
  },
  async get(path) { const r = await fetch(path); if (!r.ok) throw new Error(path); return new Uint8Array(await r.arrayBuffer()); },
  async unlock(senha) {
    const m = await this.meta();
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(senha), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: Uint8Array.from(atob(m.salt), c => c.charCodeAt(0)), iterations: m.iter, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, true, ['decrypt']);
    await this.useKey(key);
    try { const raw = new Uint8Array(await crypto.subtle.exportKey('raw', key)); localStorage.setItem(this.KEY, JSON.stringify({ salt: m.salt, k: btoa(String.fromCharCode(...raw)) })); } catch (e) { /* sem armazenamento */ }
  },
  async useKey(key) {
    this.key = key;
    this.data = JSON.parse(new TextDecoder().decode(await this.open(await this.get('assets/livro/data.bin')))); // senha errada → lança erro
  },
  async restore() {
    if (this.data) return true;
    if (this.busy) return this.busy;
    this.busy = (async () => {
      let s = null; try { s = JSON.parse(localStorage.getItem(this.KEY) || 'null'); } catch (e) { }
      if (!s) return false;
      try {
        const m = await this.meta(); if (m.salt !== s.salt) return false; // conteúdo foi recifrado com outra senha
        const key = await crypto.subtle.importKey('raw', Uint8Array.from(atob(s.k), c => c.charCodeAt(0)), 'AES-GCM', false, ['decrypt']);
        await this.useKey(key); return true;
      } catch (e) { this.key = null; return false; }
    })();
    const ok = await this.busy; this.busy = null; return ok;
  },
  forget() { try { localStorage.removeItem(this.KEY); } catch (e) { } this.key = null; this.data = null; },
  async img(id) {
    if (!this.urls[id]) this.urls[id] = URL.createObjectURL(new Blob([await this.open(await this.get(`assets/livro/${id}.bin`))], { type: 'image/jpeg' }));
    return this.urls[id];
  }
};

function lpLocked(slot, msg = '') {
  slot.innerHTML = `<div class="lp-lock"><b>🔒 Figuras e trechos do livro</b>
    <p class="note">Conteúdo privado. Digite a senha uma vez — ela fica lembrada neste aparelho.</p>
    <form class="lp-form"><input type="password" class="lp-pw" placeholder="Senha" autocomplete="current-password" aria-label="Senha do conteúdo do livro"><button class="btn sm pri" type="submit">Abrir</button></form>
    ${msg ? `<p class="lp-err">${msg}</p>` : ''}</div>`;
  slot.querySelector('.lp-form').addEventListener('submit', async e => {
    e.preventDefault();
    const pw = slot.querySelector('.lp-pw').value; if (!pw) return;
    slot.querySelector('button').disabled = true; slot.querySelector('button').textContent = 'Abrindo…';
    try { await LP.unlock(pw); document.querySelectorAll('.livro-priv').forEach(lpFill); }
    catch (err) { lpLocked(slot, 'Senha incorreta.'); }
  });
}

async function lpRender(slot) {
  const items = LP.data.temas[slot.dataset.tema];
  if (!items || !items.length) { slot.innerHTML = ''; return; }
  slot.innerHTML = `<h4>📕 Do livro (Misch, 3ª ed.)</h4>${items.map((it, i) => it.trecho
    ? `<blockquote class="lp-quote"><b>${esc(it.titulo || '')}</b><p>“${esc(it.cap)}”</p><cite>${esc(it.ref)}</cite></blockquote>`
    : `<figure class="refimg lp-fig" data-i="${i}">${it.imgs.map(() => `<div class="lp-ph">carregando…</div>`).join('')}
        <figcaption><b>${esc(it.ref)}</b> — ${esc(it.cap)}</figcaption></figure>`).join('')}
    <p class="note lp-foot">${esc(LP.data.fonte)} · uso pessoal de estudo · <button class="lp-out" type="button">esquecer senha neste aparelho</button></p>`;
  slot.querySelector('.lp-out').addEventListener('click', () => { LP.forget(); document.querySelectorAll('.livro-priv').forEach(lpFill); });
  for (const fig of slot.querySelectorAll('.lp-fig')) {
    const it = items[+fig.dataset.i], phs = fig.querySelectorAll('.lp-ph');
    it.imgs.forEach(async (id, k) => {
      try { const u = await LP.img(id); phs[k].outerHTML = `<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="${esc(it.ref)}"></a>`; }
      catch (e) { phs[k].textContent = 'erro ao abrir a imagem'; }
    });
  }
}

async function lpFill(slot) {
  if (!window.crypto || !crypto.subtle) { slot.innerHTML = '<p class="note">Este navegador não permite abrir o conteúdo privado.</p>'; return; }
  if (LP.data || await LP.restore()) return lpRender(slot);
  lpLocked(slot);
}
function fillLivroPriv(el) { el.querySelectorAll('.livro-priv').forEach(lpFill); }
