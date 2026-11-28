'use strict';
/* =====================================================================
   Laboratórios interativos (um por tema)
   ===================================================================== */
const LAB = {};

/* ---------- TEMA 1 — Osseointegração ---------- */
LAB.osseo = el => {
  let wk = 3;
  el.innerHTML = `
  <div class="lab"><h3>📈 Estabilidade primária × secundária (o “vale” das primeiras semanas)</h3>
    <p class="muted">Curvas esquemáticas (formato clássico da literatura, sem valores reais). Arraste a semana e veja o que está acontecendo na interface osso-implante.</p>
    <div class="fields"><label class="field">Semana após a instalação: <b id="osW"></b><input type="range" id="osR" min="0" max="16" step="0.5" value="3"></label></div>
    <div class="lab-grid"><div id="osCh"></div><div><div class="readout" id="osRo"></div><div class="explain" id="osEx"></div></div></div>
  </div>
  <div class="lab"><h3>✅ Esse implante é um “sucesso” pelos critérios de Albrektsson (1986)?</h3>
    <p class="muted">Marque o que o exame mostrou. Lembre: <b>sobrevivência</b> = implante ainda na boca; <b>sucesso</b> = cumpre todos os critérios.</p>
    <ul class="check" id="alC">
      <li><input type="checkbox" id="al0" checked><label for="al0">Imóvel quando testado clinicamente (implante isolado)</label></li>
      <li><input type="checkbox" id="al1" checked><label for="al1">Radiografia sem radiolucidez peri-implantar</label></li>
      <li><input type="checkbox" id="al2" checked><label for="al2">Sem dor, infecção, neuropatia, parestesia ou invasão do canal mandibular persistentes</label></li>
    </ul>
    <div class="fields"><label class="field">Perda óssea no 1º ano (mm)<input type="number" id="al3" value="1.2" step="0.1" min="0"></label>
      <label class="field">Perda óssea por ano, depois do 1º ano (mm)<input type="number" id="al4" value="0.1" step="0.05" min="0"></label></div>
    <div class="explain" id="alEx"></div>
  </div>`;
  const P = w => 70 * Math.exp(-w / 4), S = w => 75 / (1 + Math.exp(-(w - 5) / 1.3)) - 1.5, T = w => P(w) + S(w);
  const fase = w => w < 1 ? ['Coágulo e inflamação', 'O sangue banha a superfície; forma-se o coágulo com malha de fibrina. Proteínas e plaquetas aderem à superfície (tanto melhor quanto mais rugosa/hidrofílica). Toda a estabilidade ainda é <b>mecânica</b> (primária).']
    : w < 2.5 ? ['Osteocondução', 'Células osteogênicas migram pela malha de fibrina <b>até a superfície do implante</b>. Começa a formação de osso imaturo (<i>woven bone</i>). O osso antigo comprimido pelas roscas começa a ser reabsorvido.']
    : w < 4.5 ? ['⚠️ Vale de estabilidade', 'O osso antigo que segurava o implante está sendo <b>reabsorvido</b> e o osso novo ainda não mineralizou: a estabilidade total é a mais baixa. É a fase mais vulnerável ao <b>micromovimento</b> (por isso a carga imediata exige alta estabilidade primária e controle oclusal).']
    : w < 8 ? ['Formação óssea “de novo” + início da remodelação', 'Matriz mineralizada se deposita <b>diretamente na superfície</b> (osteogênese de contato). O osso imaturo começa a ser trocado por osso lamelar. A estabilidade <b>secundária (biológica)</b> passa a dominar.']
    : ['Remodelação e adaptação à carga', 'Osso lamelar maduro, remodelação contínua (que dura a vida toda) adaptando a estrutura às cargas. Pela definição clássica, a osseointegração clínica já está estabelecida.'];
  const draw = () => {
    $('#osW', el).textContent = fmt(wk, 1);
    $('#osCh', el).innerHTML = lineChart({ xr: [0, 16], yr: [0, 100], xl: 'semanas', yl: 'estabilidade (esquemática)', xticks: [0, 2, 4, 6, 8, 10, 12, 14, 16],
      areas: [{ x0: 2.5, x1: 4.5, cls: 'warn', lab: 'vale' }],
      series: [{ f: P, cls: 's', lab: 'primária', lx: 1.2 }, { f: S, cls: 'd', lab: 'secundária', lx: 9, dy: 16 }, { f: T, cls: 'v', lab: 'total', lx: 12.5 }],
      marks: [{ x: wk, pts: [P(wk), S(wk), T(wk)] }] });
    const [t, d] = fase(wk);
    $('#osRo', el).innerHTML = `<div><small>Primária (mecânica)</small><b>${fmt(P(wk), 0)}</b></div><div><small>Secundária (biológica)</small><b>${fmt(S(wk), 0)}</b></div><div><small>Total</small><b>${fmt(T(wk), 0)}</b></div>`;
    $('#osEx', el).innerHTML = `<p><b>${t}</b></p><p>${d}</p>`;
  };
  const drawAl = () => {
    const c = [0, 1, 2].map(i => $('#al' + i, el).checked), y1 = parseNum($('#al3', el).value), yn = parseNum($('#al4', el).value);
    const fail = !c[0];
    const probs = [];
    if (!c[1]) probs.push('há radiolucidez peri-implantar');
    if (!c[2]) probs.push('há sinais/sintomas persistentes');
    if (y1 > 1.5) probs.push(`perda no 1º ano (${fmtA(y1)} mm) acima do ~1,5 mm considerado aceitável`);
    if (yn >= 0.2) probs.push(`perda anual após o 1º ano (${fmtA(yn)} mm) não é menor que 0,2 mm`);
    $('#alEx', el).innerHTML = fail
      ? `<p class="no">❌ Implante <b>móvel</b> = falha da osseointegração (formou-se tecido fibroso na interface). Deve ser removido. Não é sucesso nem “sobrevivência” útil.</p>`
      : probs.length ? `<p class="dn">⚠️ <b>Sobrevivência sem sucesso:</b> o implante está lá e imóvel, mas ${probs.join('; ')}.</p><p class="note">Na prova, “sobrevivência” e “sucesso” não são sinônimos.</p>`
        : `<p class="ok">✅ <b>Sucesso</b>: imóvel, sem radiolucidez, sem sintomas e perda óssea dentro do esperado (≤ ~1,5 mm no 1º ano e &lt; 0,2 mm/ano depois).</p><p class="note">Albrektsson também exigia, como padrão mínimo de um <i>sistema</i>, 85% de sucesso em 5 anos e 80% em 10 anos.</p>`;
  };
  el.addEventListener('input', e => { if (e.target.id === 'osR') { wk = +e.target.value; draw(); } if (e.target.id.startsWith('al')) drawAl(); });
  el.addEventListener('change', e => { if (e.target.id.startsWith('al')) drawAl(); });
  draw(); drawAl();
};

/* ---------- TEMA 2 — Desenho, superfícies e conexões ---------- */
const CONEX = {
  HE: { nome: 'Hexágono externo', cor: 'var(--c1)', antir: 'Hexágono baixo (0,7 mm) FORA do implante, sobre a plataforma', pros: ['Mais tempo de uso clínico (sistema Brånemark)', 'Compatível entre muitas marcas', 'Fácil de corrigir paralelismo em próteses múltiplas/protocolo', 'Componentes simples e baratos'], cons: ['Afrouxamento de parafuso, sobretudo em unitárias', 'Microgap (fenda) no nível ósseo: infiltrado bacteriano e mais perda óssea marginal', 'Forças laterais concentradas no parafuso', 'Estética menos favorável'] },
  HI: { nome: 'Hexágono interno', cor: 'var(--c2)', antir: 'Hexágono DENTRO do implante: parte do pilar encaixa no corpo do implante', pros: ['Maior área de contato pilar–implante', 'Menos afrouxamento que o HE', 'Melhor distribuição das forças laterais', 'Melhor resultado estético que o HE'], cons: ['Paredes cervicais do implante mais finas (implantes estreitos)', 'Ainda existe microgap', 'Menos tolerante a implantes divergentes em próteses múltiplas'] },
  CM: { nome: 'Cone Morse', cor: 'var(--c3)', antir: 'Encaixe cônico interno de pequena conicidade: o atrito “trava” o pilar (embricamento mecânico, “solda fria”)', pros: ['Melhor selamento bacteriano, microgap mínimo', 'Menor micromovimento e afrouxamento', 'Platform switching embutido: menor perda óssea marginal', 'Melhor estética (tecidos moles mais estáveis)'], cons: ['Pilar “afunda” um pouco ao apertar: altura final menos previsível', 'Componentes menos intercambiáveis entre marcas', 'Exige mais cuidado com paralelismo em próteses múltiplas', 'Pilar travado pode ser difícil de remover'] }
};
function conexSVG(k) {
  const body = `<path d="M70 70 L150 70 L150 210 Q110 240 70 210 Z" class="imp"/>` + [90, 115, 140, 165, 190].map(y => `<path d="M70 ${y} l-10 6 l10 6 M150 ${y} l10 6 l-10 6" class="thr"/>`).join('');
  const he = `<rect x="94" y="56" width="32" height="14" class="hex"/><rect x="88" y="20" width="44" height="36" rx="3" class="abut"/><line x1="70" y1="70" x2="150" y2="70" class="gap"/>`;
  const hi = `<rect x="94" y="70" width="32" height="26" class="hex"/><rect x="84" y="22" width="52" height="48" rx="3" class="abut"/><rect x="100" y="96" width="20" height="40" class="scr"/><line x1="70" y1="70" x2="150" y2="70" class="gap"/>`;
  const cm = `<path d="M92 70 L128 70 L120 130 L100 130 Z" class="abut"/><rect x="88" y="22" width="44" height="48" rx="3" class="abut"/><rect x="104" y="130" width="12" height="24" class="scr"/>`;
  const lab = { HE: 'hexágono externo', HI: 'hexágono interno', CM: 'cone interno' }[k];
  return `<svg class="chart conx" viewBox="0 0 220 250" role="img" aria-label="${CONEX[k].nome}">${body}${{ HE: he, HI: hi, CM: cm }[k]}
    <text x="186" y="40" class="tick" text-anchor="middle">pilar</text><text x="166" y="154" class="tick" text-anchor="start">implante</text>
    <text x="110" y="246" class="ptl" text-anchor="middle">${lab}</text><line x1="50" y1="70" x2="66" y2="70" class="gd"/>${k !== 'CM' ? '<text x="48" y="74" class="tick" text-anchor="end" style="fill:var(--no)">microgap</text>' : '<text x="48" y="74" class="tick" text-anchor="end">sem degrau</text>'}</svg>`;
}
LAB.conexoes = el => {
  let k = 'HE';
  el.innerHTML = `
  <div class="lab"><h3>🔩 Compare as conexões protéticas</h3>
    <p class="muted">Desenho esquemático em corte (sem escala). Toque em cada conexão.</p>
    <div class="btns" id="cxB">${Object.keys(CONEX).map(c => `<button class="btn sm" data-cx="${c}">${CONEX[c].nome}</button>`).join('')}</div>
    <div class="lab-grid"><div id="cxS"></div><div id="cxT"></div></div>
  </div>
  <div class="lab"><h3>🧰 Quem é quem? (nomenclatura do Módulo 1)</h3><div id="cxG"></div></div>`;
  const draw = () => {
    const c = CONEX[k];
    $$('#cxB [data-cx]', el).forEach(b => b.classList.toggle('on', b.dataset.cx === k));
    $('#cxS', el).innerHTML = conexSVG(k);
    $('#cxT', el).innerHTML = `<div class="box"><b>Antirrotacional:</b> ${c.antir}</div><div class="pc" style="margin-top:10px"><div class="pro"><b>Vantagens</b><ul>${c.pros.map(x => `<li>${x}</li>`).join('')}</ul></div><div class="con"><b>Desvantagens</b><ul>${c.cons.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`;
  };
  el.addEventListener('click', e => { const b = e.target.closest('[data-cx]'); if (b) { k = b.dataset.cx; draw(); } });
  draw();
  pickGame($('#cxG', el), [
    { t: 'Parafusado no implante logo após a cirurgia em <b>dois estágios</b>; fica submerso sob a mucosa.', o: ['Cicatrizador', 'Tapa-implante', 'Análogo'], c: 1, e: 'Tapa-implante (parafuso de cobertura) protege a plataforma enquanto o implante fica submerso.' },
    { t: 'Fica <b>exposto</b> na boca e molda o tecido mole ao redor (1 estágio ou após a reabertura).', o: ['Cicatrizador', 'Transferente', 'Tapa-implante'], c: 0, e: 'Cicatrizador (healing abutment): atravessa a mucosa e forma o “túnel” de tecido mole.' },
    { t: 'Réplica do implante (ou do pilar) que vai <b>dentro do modelo de gesso</b>.', o: ['Transferente', 'Análogo', 'Munhão'], c: 1, e: 'Análogo (réplica): reproduz a plataforma do implante no modelo de trabalho.' },
    { t: 'Componente <b>cônico</b>, usado na moldeira <b>fechada</b>; fica na boca quando o molde sai.', o: ['Transferente cônico', 'Transferente quadrado', 'Scan body'], c: 0, e: 'Cônico = moldeira fechada (técnica indireta/de reposicionamento).' },
    { t: 'Componente com parafuso longo que sai pela janela da moldeira <b>aberta</b> e é capturado no molde.', o: ['Transferente cônico', 'Transferente quadrado', 'Cicatrizador'], c: 1, e: 'Quadrado = moldeira aberta (técnica direta/de arrasto/“pick-up”).' },
    { t: 'Intermediário que liga o implante à coroa; o “dente preparado” sobre o qual se cimenta.', o: ['Munhão (pilar)', 'Análogo', 'Tapa-implante'], c: 0, e: 'Pilar = intermediário = abutment. O munhão universal recebe coroa cimentada.' },
    { t: 'Equivalente digital do transferente: parafusado no implante para o <b>scanner intraoral</b> localizar sua posição.', o: ['Scan body', 'Análogo digital', 'Guia cirúrgico'], c: 0, e: 'Scan body (marcador de escaneamento); o software troca pela biblioteca do implante.' },
    { t: 'Instrumento que mede o torque ao apertar implante, pilar ou parafuso protético.', o: ['Catraca/torquímetro', 'Chave hexagonal', 'Contra-ângulo'], c: 0, e: 'Torquímetro (catraca com escala). Torque de pilar segue o fabricante.' }
  ], null, { title: 'Identifique o componente' });
};

/* ---------- TEMA 3 — Avaliação do paciente ---------- */
LAB.exames = el => {
  el.innerHTML = `
  <div class="lab"><h3>🩺 Esse paciente pode operar hoje?</h3>
    <p class="muted">Valores de referência <b>didáticos</b>, usados em clínicas de graduação (cada serviço tem seu protocolo). Mude os dados e veja os alertas.</p>
    <div class="fields">
      <label class="field">PA sistólica (mmHg)<input type="number" id="exPs" value="130"></label>
      <label class="field">PA diastólica (mmHg)<input type="number" id="exPd" value="85"></label>
      <label class="field">Glicemia em jejum (mg/dL)<input type="number" id="exG" value="95"></label>
      <label class="field">HbA1c (%)<input type="number" id="exA" value="5.4" step="0.1"></label>
      <label class="field">Plaquetas (mil/mm³)<input type="number" id="exPl" value="250"></label>
      <label class="field">RNI (INR)<input type="number" id="exI" value="1.0" step="0.1"></label>
      <label class="field">Cigarros por dia<input type="number" id="exC" value="0"></label>
    </div>
    <div class="fields">
      <label class="field">Bisfosfonato / denosumabe<select id="exB" class="sel-inline"><option value="0">Não usa</option><option value="1">Oral (osteoporose)</option><option value="2">Endovenoso (oncológico)</option></select></label>
      <label class="field">Radioterapia de cabeça e pescoço<select id="exR" class="sel-inline"><option value="0">Não</option><option value="1">Sim</option></select></label>
      <label class="field">Infarto ou AVC<select id="exM" class="sel-inline"><option value="0">Não / há mais de 6 meses</option><option value="1">Há menos de 6 meses</option></select></label>
    </div>
    <div id="exOut"></div>
  </div>`;
  const draw = () => {
    const v = id => parseNum($('#' + id, el).value), s = id => $('#' + id, el).value;
    const ps = v('exPs'), pd = v('exPd'), g = v('exG'), a = v('exA'), pl = v('exPl'), inr = v('exI'), cg = v('exC');
    const L = [];
    const add = (lvl, t) => L.push([lvl, t]);
    if (ps >= 180 || pd >= 110) add('no', `PA ${ps}/${pd}: <b>não operar</b>; aferir de novo e encaminhar ao médico (crise/urgência hipertensiva).`);
    else if (ps >= 160 || pd >= 100) add('warn', `PA ${ps}/${pd}: elevada. Reavaliar, considerar sedação mínima, pedir controle médico antes de cirurgia eletiva.`);
    else add('ok', `PA ${ps}/${pd}: adequada.`);
    if (g >= 126 || a >= 6.5) add(a >= 8 || g >= 200 ? 'no' : 'warn', `Glicemia ${g} mg/dL / HbA1c ${a}%: faixa de <b>diabetes</b>. ${a >= 8 ? 'Mal controlado: adiar e controlar com o médico.' : 'Controlado: pode operar com cuidados (risco maior de infecção e cicatrização lenta).'}`);
    else if (g >= 100 || a >= 5.7) add('warn', `Glicemia ${g} / HbA1c ${a}%: faixa de pré-diabetes. Orientar e acompanhar.`);
    else add('ok', `Glicemia ${g} mg/dL e HbA1c ${a}%: normais (&lt; 100 mg/dL e &lt; 5,7%).`);
    if (pl < 50) add('no', `Plaquetas ${pl} mil: risco de sangramento; <b>não operar</b> eletivamente.`);
    else if (pl < 100) add('warn', `Plaquetas ${pl} mil: cautela, discutir com o médico e reforçar hemostasia local.`);
    else add('ok', `Plaquetas ${pl} mil: normais (150–450 mil).`);
    if (inr > 3.5) add('no', `RNI ${inr}: acima do aceitável para cirurgia. Falar com o médico (nunca suspender anticoagulante por conta própria).`);
    else if (inr > 1.5) add('warn', `RNI ${inr}: paciente provavelmente anticoagulado. Até ~3,0–3,5 costuma ser possível com hemostáticos locais e sutura; confirmar com o médico.`);
    else add('ok', `RNI ${inr}: normal.`);
    if (cg > 10) add('warn', `Fumante de ${cg} cigarros/dia: fator de risco importante (falha precoce, peri-implantite). Orientar parar (ao menos antes e depois da cirurgia).`);
    else if (cg > 0) add('warn', `Fumante (${cg}/dia): risco aumentado; orientar.`);
    if (s('exB') === '2') add('no', 'Bisfosfonato <b>endovenoso</b> (oncológico): alto risco de osteonecrose dos maxilares. Contraindicação para implante eletivo.');
    if (s('exB') === '1') add('warn', 'Bisfosfonato oral: risco baixo, mas aumenta com o tempo de uso (&gt; 3–4 anos). Termo de consentimento e contato com o médico.');
    if (s('exR') === '1') add('warn', 'Radioterapia de cabeça e pescoço: risco de osteorradionecrose e falha, maior com doses altas (acima de ~50–60 Gy) no campo do implante. Planejar com o oncologista.');
    if (s('exM') === '1') add('no', 'Infarto/AVC há menos de 6 meses: adiar procedimento eletivo.');
    const worst = L.some(x => x[0] === 'no') ? 'no' : L.some(x => x[0] === 'warn') ? 'warn' : 'ok';
    $('#exOut', el).innerHTML = `<div class="fb ${worst === 'ok' ? 'ok' : 'no'}" style="margin-bottom:10px"><div class="fb-h"><span>${worst === 'no' ? '⛔ Adiar a cirurgia' : worst === 'warn' ? '⚠️ Pode ser possível, com cuidados' : '✅ Apto para a cirurgia eletiva'}</span></div></div>
      <ul class="traps">${L.map(([l, t]) => `<li style="border-left-color:var(--${l === 'ok' ? 'ok' : l === 'no' ? 'no' : 'warn'})">${t}</li>`).join('')}</ul>`;
  };
  el.addEventListener('input', draw); el.addEventListener('change', draw);
  draw();
};

/* ---------- TEMA 4 — Planejamento ---------- */
const COMP = [6, 7, 8, 8.5, 10, 11.5, 13, 15], DIAM = [3.3, 3.5, 3.75, 4.0, 4.3, 5.0];
LAB.espaco = el => {
  el.innerHTML = `
  <div class="lab"><h3>📏 Cabe implante? Quantos? De que tamanho?</h3>
    <p class="muted">Regras de distância usadas no planejamento: <b>1,5 mm</b> do dente, <b>3 mm</b> entre implantes, <b>≥ 1 mm</b> de osso de cada lado (idealmente 2 mm na vestibular) e margem de segurança das estruturas nobres. Medidas tiradas da tomografia.</p>
    <div class="fields">
      <label class="field">Região<select id="esRg" class="sel-inline"><option value="mp">Mandíbula posterior (canal mandibular)</option><option value="ma">Mandíbula anterior</option><option value="xp">Maxila posterior (seio maxilar)</option><option value="xa">Maxila anterior (fossa nasal)</option></select></label>
      <label class="field">Espaço mesiodistal entre dentes (mm)<input type="number" id="esMd" value="15" step="0.5"></label>
      <label class="field">Espessura óssea V-L (mm)<input type="number" id="esL" value="6.5" step="0.5"></label>
      <label class="field">Altura óssea disponível (mm)<input type="number" id="esH" value="12" step="0.5"></label>
    </div>
    <div id="esSvg"></div><div class="readout" id="esRo"></div><div class="explain" id="esEx"></div>
  </div>
  <div class="lab"><h3>🦴 Densidade óssea pela tomografia (Misch)</h3>
    <div class="fields"><label class="field">Unidades Hounsfield (HU): <b id="huV"></b><input type="range" id="huR" min="0" max="1600" step="10" value="600"></label></div>
    <div class="explain" id="huEx"></div>
  </div>`;
  const draw = () => {
    const rg = $('#esRg', el).value, md = parseNum($('#esMd', el).value), L = parseNum($('#esL', el).value), H = parseNum($('#esH', el).value);
    const mg = rg === 'mp' ? 2 : 1, est = { mp: 'canal mandibular (nervo alveolar inferior)', ma: 'cortical basal/ápices vizinhos (atenção à concavidade lingual)', xp: 'assoalho do seio maxilar', xa: 'assoalho da fossa nasal e canal incisivo' }[rg];
    const cmax = H - mg, dmax = Math.min(L - 2, md - 3);
    const comp = COMP.filter(c => c <= cmax).pop(), diam = DIAM.filter(d => d <= dmax).pop();
    const dUse = diam || 3.3, n = Math.max(0, Math.floor(md / (dUse + 3)));
    $('#esRo', el).innerHTML = `<div><small>Comprimento máx.</small><b>${fmtA(Math.max(0, cmax), 1)} mm</b></div><div><small>Implante sugerido</small><b>${comp ? fmtA(comp, 1) + ' mm' : '—'}</b></div><div><small>Diâmetro máx.</small><b>${fmtA(Math.max(0, dmax), 2)} mm</b></div><div><small>Nº de implantes (Ø ${fmtA(dUse, 2)})</small><b>${n}</b></div>`;
    const W = 520, x0 = 50, cy = 82, sc = Math.min((W - 2 * x0) / Math.max(md, 6), 110 / Math.max(L, 4)), bw = md * sc, bh = L * sc, yb = cy + bh / 2 + 16;
    const imps = [];
    let x = x0 + 1.5 * sc;
    for (let i = 0; i < n; i++) { imps.push(x + dUse * sc / 2); x += (dUse + 3) * sc; }
    const used = n ? n * (dUse + 3) : 0, sobra = md - used;
    $('#esSvg', el).innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${yb + 22}" role="img" aria-label="Vista oclusal esquemática do espaço">
      <rect x="${x0 - 44}" y="${cy - 40}" width="40" height="80" rx="14" class="tooth"/><rect x="${x0 + bw + 4}" y="${cy - 40}" width="40" height="80" rx="14" class="tooth"/>
      <rect x="${x0}" y="${cy - bh / 2}" width="${bw}" height="${bh}" class="bone"/>
      ${imps.map(c => `<circle cx="${c}" cy="${cy}" r="${dUse * sc / 2}" class="impc"/>`).join('')}
      ${imps.length ? `<line x1="${x0}" y1="${yb}" x2="${x0 + 1.5 * sc}" y2="${yb}" class="dim"/><text x="${x0 + 0.75 * sc}" y="${yb + 15}" class="tick" text-anchor="middle">1,5</text>` : ''}
      ${imps.length > 1 ? `<line x1="${imps[0] + dUse * sc / 2}" y1="${yb}" x2="${imps[1] - dUse * sc / 2}" y2="${yb}" class="dim"/><text x="${(imps[0] + imps[1]) / 2}" y="${yb + 15}" class="tick" text-anchor="middle">3</text>` : ''}
      <text x="${W / 2}" y="16" class="ptl" text-anchor="middle">${fmtA(md, 1)} mm de espaço · osso V-L ${fmtA(L, 1)} mm</text></svg>`;
    const msg = [];
    msg.push(`<p><b>Vertical:</b> ${fmtA(H, 1)} mm de osso − ${mg} mm de margem até o ${est} = <b>${fmtA(cmax, 1)} mm</b>. ${comp ? `Maior comprimento comercial que cabe: <b>${fmtA(comp, 1)} mm</b>${comp < 8 ? ' (implante <b>curto</b>; exige estabilidade e cuidado com a proporção coroa-implante)' : ''}.` : `Não cabe nem um implante de 6 mm: ${rg === 'xp' ? '<b>levantamento do seio maxilar</b>' : 'enxerto/regeneração óssea vertical'} ou outra opção protética.`}</p>`);
    msg.push(`<p><b>Horizontal:</b> diâmetro ≤ espessura − 2 mm (1 mm de cada lado) e ≤ espaço − 3 mm (1,5 mm de cada dente). ${diam ? `Maior diâmetro comercial: <b>${fmtA(diam, 2)} mm</b>.` : 'Nem um implante estreito (3,3 mm) cabe com segurança: <b>regeneração óssea guiada/enxerto</b> ou mudar o plano.'}</p>`);
    msg.push(`<p><b>Quantos?</b> Cada implante “ocupa” Ø + 3 mm (1,5 + Ø + 1,5, e os 3 mm entre implantes se dividem). Então n = espaço ÷ (Ø + 3) = ${fmtA(md, 1)} ÷ ${fmtA(dUse + 3, 2)} → <b>${n}</b>${n ? ` (sobram ${fmtA(sobra, 1)} mm)` : ''}.</p>`);
    $('#esEx', el).innerHTML = msg.join('');
  };
  const drawHU = () => {
    const hu = +$('#huR', el).value;
    const c = hu > 1250 ? ['D1', 'cortical densa — “carvalho/madeira de lei”', 'mandíbula anterior (ocasional)', 'risco de <b>superaquecimento</b>: brocas afiadas, irrigação abundante, macho de rosca, cuidado com torque excessivo. Vascularização menor.']
      : hu > 850 ? ['D2', 'cortical espessa e porosa + trabecular grosso — “pinho”', 'mandíbula anterior e posterior; às vezes maxila anterior', 'o “melhor dos mundos”: boa estabilidade primária e boa vascularização.']
      : hu > 350 ? ['D3', 'cortical fina + trabecular fino — “balsa”', 'maxila anterior e posterior, mandíbula posterior', 'estabilidade menor: considerar subinstrumentar, implante cônico, superfície tratada.']
      : hu > 150 ? ['D4', 'trabecular fino, quase sem cortical — “isopor”', 'maxila posterior (túber)', 'difícil estabilidade primária: <b>subinstrumentação</b>, osteótomos/compactação, implantes cônicos/mais largos, cicatrização mais longa antes da carga.']
        : ['D5', 'osso imaturo, não mineralizado', 'áreas recém-enxertadas', 'aguardar maturação antes de instalar.'];
    $('#huV', el).textContent = hu;
    $('#huEx', el).innerHTML = `<p><b style="font-size:20px">${c[0]}</b> · ${c[1]}</p><p><b>Onde é comum:</b> ${c[2]}.</p><p><b>Implicação cirúrgica:</b> ${c[3]}</p><p class="note">Faixas (TC médica): D1 &gt; 1250 · D2 850–1250 · D3 350–850 · D4 150–350 · D5 &lt; 150 HU. Na TCFC (feixe cônico) os “HU” não são calibrados: use como estimativa.</p>`;
  };
  el.addEventListener('input', e => { if (e.target.id === 'huR') drawHU(); else draw(); });
  el.addEventListener('change', draw);
  draw(); drawHU();
};

/* ---------- TEMA 5 — Fluxo digital ---------- */
LAB.digital = el => {
  el.innerHTML = `<div class="lab"><h3>🖥️ Monte o fluxo da cirurgia guiada</h3><div id="dgO"></div></div>
    <div class="lab"><h3>🗂️ Arquivo, aditiva ou subtrativa?</h3><div id="dgP"></div></div>`;
  orderGame($('#dgO', el), ['Tomografia (TCFC) → arquivo DICOM', 'Escaneamento intraoral ou do modelo → arquivo STL', 'Importar e sobrepor DICOM + STL no software (alinhar pelos dentes)', 'Traçar o canal mandibular e fazer o enceramento/dente virtual', 'Posicionar o implante (biblioteca) guiado pela prótese', 'Desenhar o guia cirúrgico e exportar em STL', 'Imprimir o guia (manufatura aditiva) e colocar as anilhas', 'Provar o guia e operar com o kit de cirurgia guiada'], { title: 'Toque nas etapas na ordem', note: 'Planejamento reverso: primeiro o dente (virtual), depois o implante.' });
  pickGame($('#dgP', el), [
    { t: 'Arquivo gerado pelo tomógrafo, com o volume em voxels (osso, canal, seio).', o: ['DICOM', 'STL'], c: 0, e: 'DICOM = imagem médica volumétrica.' },
    { t: 'Malha de triângulos da superfície dos dentes e da gengiva, gerada pelo scanner intraoral.', o: ['DICOM', 'STL'], c: 1, e: 'STL = superfície (malha triangular), sem informação interna.' },
    { t: 'Guia cirúrgico em resina impresso camada por camada.', o: ['Aditiva', 'Subtrativa'], c: 0, e: 'Impressão 3D (estereolitografia, DLP, LCD) = aditiva.' },
    { t: 'Coroa de zircônia fresada a partir de um disco.', o: ['Aditiva', 'Subtrativa'], c: 1, e: 'Fresagem CAD/CAM remove material de um bloco = subtrativa.' },
    { t: 'Modelo de trabalho com análogo digital, impresso em resina.', o: ['Aditiva', 'Subtrativa'], c: 0, e: 'Modelos e guias costumam ser impressos.' },
    { t: 'Pilar personalizado de titânio usinado.', o: ['Aditiva', 'Subtrativa'], c: 1, e: 'Usinagem/fresagem = subtrativa. (Metais também podem ser sinterizados a laser — aditiva.)' },
    { t: 'Mais desperdício de material e limite imposto pelo diâmetro da fresa.', o: ['Aditiva', 'Subtrativa'], c: 1, e: 'Desvantagens típicas da subtrativa.' }
  ], null, { title: 'Classifique' });
};

/* ---------- TEMA 6 — Cirurgia ---------- */
LAB.cirurgia = el => {
  el.innerHTML = `<div class="lab"><h3>🧤 Paramentação: qual a ordem?</h3><div id="ciP"></div></div>
    <div class="lab"><h3>🛠️ Sequência da cirurgia de instalação (implante HE 3,75 mm, dois estágios)</h3><div id="ciO"></div></div>
    <div class="lab"><h3>⏱️ Que protocolo de carga eu posso usar?</h3>
      <div class="fields">
        <label class="field">Torque de inserção (Ncm): <b id="ciTv"></b><input type="range" id="ciT" min="5" max="80" value="40"></label>
        <label class="field">ISQ: <b id="ciQv"></b><input type="range" id="ciQ" min="40" max="85" value="72"></label>
      </div>
      <ul class="check"><li><input type="checkbox" id="ciB"><label for="ciB">Bruxismo / parafunção</label></li><li><input type="checkbox" id="ciE"><label for="ciE">Enxerto ósseo extenso no mesmo tempo</label></li><li><input type="checkbox" id="ciF"><label for="ciF">Vários implantes ferulizados (ex.: protocolo)</label></li></ul>
      <div class="explain" id="ciEx"></div></div>`;
  orderGame($('#ciP', el), ['Gorro, máscara e óculos/protetor facial', 'Degermação cirúrgica das mãos e antebraços (mãos acima dos cotovelos)', 'Secar com compressa estéril', 'Vestir o avental estéril (o circulante amarra atrás)', 'Calçar as luvas estéreis', 'Antissepsia do paciente (clorexidina 0,12% intraoral; 2% extraoral) e campos estéreis'], { title: 'Toque na ordem' });
  orderGame($('#ciO', el), ['Anestesia e incisão supracrestal (preservando mucosa queratinizada)', 'Descolamento do retalho mucoperiosteal', 'Broca lança: marcar e romper a cortical', 'Broca helicoidal 2,0 mm até o comprimento planejado (conferir com pino guia/medidor)', 'Broca piloto 2/3 mm (escalonada)', 'Broca helicoidal 3,0 mm', 'Escareador (countersink) para a plataforma — macho de rosca se osso D1', 'Instalar o implante com contra-ângulo em baixa rotação e finalizar com torquímetro', 'Parafusar o tapa-implante', 'Sutura sem tensão'], { title: 'Toque na ordem', note: 'Fresagem com irrigação abundante (soro gelado), movimento intermitente e brocas afiadas: acima de 47 °C por 1 minuto o osso necrosa.' });
  const draw = () => {
    const T = +$('#ciT', el).value, Q = +$('#ciQ', el).value, b = $('#ciB', el).checked, en = $('#ciE', el).checked, fe = $('#ciF', el).checked;
    $('#ciTv', el).textContent = T; $('#ciQv', el).textContent = Q;
    let r;
    if (T < 15 || Q < 55) r = ['no', 'Estabilidade primária <b>insuficiente</b>', 'Não carregar. Preferir <b>dois estágios</b> (submerso, tapa-implante) e cicatrização convencional; se estiver girando, considerar implante mais largo/maior ou nova instalação após cicatrização.'];
    else if (T >= 35 && Q >= 70 && !b && !en) r = ['ok', '<b>Carga imediata</b> possível (prótese em até 1 semana)', `Boa estabilidade primária (torque ≥ ~35 Ncm e ISQ ≥ ~70)${fe ? ' e ferulização dos implantes, que reduz o micromovimento' : ''}. Mesmo assim: controle oclusal rigoroso (provisório sem contatos em excursões).`];
    else if (T >= 25 && Q >= 60) r = ['warn', '<b>Carga precoce</b> (1 semana a 2 meses) ou convencional', `Estabilidade moderada${b ? '; o bruxismo aumenta o risco de micromovimento' : ''}${en ? '; enxerto extenso indica esperar' : ''}. Instalar cicatrizador (1 estágio) ou tapa-implante e aguardar.`];
    else r = ['warn', '<b>Carga convencional</b> (&gt; 2 meses)', 'Estabilidade baixa/limítrofe ou modificadores de risco presentes: espere a estabilidade secundária.'];
    if (T > 60) r[2] += ' <br>⚠️ Torque muito alto pode causar <b>necrose por compressão</b> do osso cortical e perda óssea marginal.';
    $('#ciEx', el).innerHTML = `<p class="${r[0] === 'ok' ? 'ok' : r[0] === 'no' ? 'no' : 'dn'}">${r[1]}</p><p>${r[2]}</p><p class="note">Definições ITI: imediata &lt; 1 semana · precoce 1 semana–2 meses · convencional &gt; 2 meses após a instalação. Limiares de torque/ISQ são referências usuais da literatura, não regras absolutas.</p>`;
  };
  el.addEventListener('input', e => { if (e.target.id.startsWith('ci')) draw(); });
  el.addEventListener('change', e => { if (e.target.id.startsWith('ci')) draw(); });
  draw();
};

/* ---------- TEMA 7 — Moldagem de transferência ---------- */
LAB.moldagem = el => {
  el.innerHTML = `<div class="lab"><h3>🟦 Moldeira FECHADA (transferente cônico)</h3><div id="moF"></div></div>
    <div class="lab"><h3>🟥 Moldeira ABERTA (transferente quadrado)</h3><div id="moA"></div></div>
    <div class="lab"><h3>🩷 Gengiva artificial e modelo de trabalho</h3><div id="moG"></div></div>
    <div class="lab"><h3>🤔 Qual técnica você escolheria?</h3><div id="moP"></div></div>`;
  orderGame($('#moF', el), ['Remover o cicatrizador', 'Parafusar o transferente cônico no implante (conferir assentamento — RX em HE)', 'Moldar com moldeira de estoque fechada (silicone denso + fluido)', 'Remover o molde: o transferente FICA na boca', 'Desparafusar o transferente e parafusá-lo no análogo', 'Reposicionar o conjunto transferente + análogo no molde', 'Recolocar o cicatrizador no paciente'], { title: 'Toque na ordem' });
  orderGame($('#moA', el), ['Remover o cicatrizador', 'Parafusar o transferente quadrado (parafuso longo) e conferir assentamento', 'Provar a moldeira perfurada: o parafuso deve sair pela janela', 'Moldar e deixar o parafuso exposto pela janela', 'Após a presa, desparafusar o parafuso longo pela janela', 'Remover o molde com o transferente CAPTURADO dentro dele', 'Parafusar o análogo no transferente, segurando para não girar', 'Recolocar o cicatrizador no paciente'], { title: 'Toque na ordem' });
  orderGame($('#moG', el), ['Conferir análogo bem assentado e firme no molde', 'Isolar a região com vaselina (pincel nº 1 / cavibrush)', 'Injetar o silicone de gengiva artificial ao redor da junção transferente–análogo', 'Após a presa, recortar e biselar a gengiva com lâmina para poder removê-la e reinseri-la', 'Vazar gesso tipo IV sob vibração', 'Após a presa, separar o modelo de trabalho do molde'], { title: 'Toque na ordem' });
  pickGame($('#moP', el), [
    { t: 'Paciente com pouca abertura de boca, implante em segundo molar.', o: ['Aberta', 'Fechada'], c: 1, e: 'Moldeira fechada: não precisa de espaço para o parafuso longo sair pela moldeira.' },
    { t: 'Protocolo inferior com 4 implantes divergentes.', o: ['Aberta', 'Fechada'], c: 0, e: 'Aberta (de preferência com transferentes ferulizados): mais precisa com múltiplos e divergentes; o transferente sai preso no molde.' },
    { t: 'Unitário em pré-molar, implante bem paralelo, quer a técnica mais simples.', o: ['Aberta', 'Fechada'], c: 1, e: 'Fechada é simples e suficiente para unitários paralelos.' },
    { t: 'Necessidade de máxima precisão para uma estrutura metálica de vários elementos (passividade).', o: ['Aberta', 'Fechada'], c: 0, e: 'Passividade depende de transferência precisa: aberta + ferulização.' }
  ], null, { title: 'Escolha a técnica' });
};

/* ---------- TEMA 8 — Prótese sobre implante ---------- */
LAB.protese = el => {
  el.innerHTML = `<div class="lab"><h3>⚖️ Cimentada ou parafusada?</h3>
      <p class="muted">Marque as características do caso. O placar mostra para qual lado o caso pende (é um raciocínio didático, não uma regra fechada).</p>
      <ul class="check" id="prC">${[
        ['Espaço interoclusal reduzido (pouca altura para o pilar)', 'p', 2],
        ['Necessidade de remover a prótese no futuro (manutenção, prótese extensa, protocolo)', 'p', 2],
        ['Margem da prótese profunda (subgengival) — risco de cimento retido', 'p', 2],
        ['Implante com eixo saindo pela face VESTIBULAR do dente (orifício apareceria)', 'c', 2],
        ['Técnica mais parecida com prótese fixa convencional / custo menor', 'c', 1],
        ['Paciente com histórico de periodontite (risco de peri-implantite)', 'p', 1],
        ['Estrutura extensa com dificuldade de passividade', 'c', 1]
      ].map(([t, s, w], i) => `<li><input type="checkbox" data-pr="${s}${w}" id="pr${i}"><label for="pr${i}">${t}</label></li>`).join('')}</ul>
      <div class="explain" id="prEx"></div></div>
    <div class="lab"><h3>🔧 Escolha do pilar</h3><div id="prP"></div></div>
    <div class="lab"><h3>🦷 Provisório parafusado (Módulo 6)</h3><div id="prO"></div></div>`;
  const draw = () => {
    let p = 0, c = 0;
    $$('#prC input', el).forEach(i => { if (i.checked) { const s = i.dataset.pr[0], w = +i.dataset.pr[1]; if (s === 'p') p += w; else c += w; } });
    $('#prEx', el).innerHTML = `<div class="hbars"><div class="hbar"><span>Parafusada</span><span class="tr"><i style="width:${pct(p, 10)}%;background:var(--c1)"></i></span><span class="v">${p}</span></div><div class="hbar"><span>Cimentada</span><span class="tr"><i style="width:${pct(c, 10)}%;background:var(--c4)"></i></span><span class="v">${c}</span></div></div>
      <p>${p === c ? 'Empate: hoje a tendência é preferir a <b>parafusada</b> quando a posição do implante permite (reversível e sem cimento).' : p > c ? 'O caso pende para a <b>parafusada</b>: reversível, sem cimento subgengival, funciona com pouco espaço.' : 'O caso pende para a <b>cimentada</b>: sem orifício de acesso, corrige eixo desfavorável e facilita passividade. Cuidado redobrado com o excesso de cimento.'}</p>`;
  };
  el.addEventListener('change', e => { if (e.target.closest('#prC')) draw(); });
  draw();
  pickGame($('#prP', el), [
    { t: 'Coroa unitária anterior, implante bem posicionado, quero personalizar o perfil de emergência e parafusar direto no implante.', o: ['UCLA antirrotacional', 'Minipilar cônico', 'Pilar bola'], c: 0, e: 'UCLA (nível do implante, com hexágono = antirrotacional) permite individualizar o perfil e parafusar.' },
    { t: 'Protocolo inferior parafusado sobre 4 implantes com leve divergência.', o: ['UCLA antirrotacional', 'Minipilar cônico / multi-unit', 'Munhão universal'], c: 1, e: 'Minipilares cônicos (multi-unit): corrigem divergência e a prótese parafusa sobre eles (componentes rotacionais).' },
    { t: 'Coroa cimentada em molar, boa altura interoclusal.', o: ['Munhão universal', 'Pilar bola', 'Tapa-implante'], c: 0, e: 'Munhão (pilar para cimentada) funciona como um preparo; precisa de altura para reter.' },
    { t: 'Overdenture inferior sobre 2 implantes.', o: ['Pilar bola/O-ring ou Locator', 'UCLA', 'Munhão universal'], c: 0, e: 'Sistemas de retenção (bola/O-ring, locator, barra-clipe) para próteses removíveis implantorretidas.' },
    { t: 'Ponte de 3 elementos parafusada direto nos implantes: os componentes devem ser…', o: ['Antirrotacionais (com hexágono)', 'Rotacionais (sem hexágono)'], c: 1, e: 'Em peças múltiplas esplintadas usa-se componente rotacional: o hexágono de cada implante impediria o assentamento se os implantes não forem perfeitamente paralelos.' }
  ], null, { title: 'Qual pilar?' });
  orderGame($('#prO', el), ['Selecionar o componente provisório parafusado (UCLA/cilindro provisório com indexação)', 'Proteger o acesso do parafuso e adaptar a coroa provisória sobre o componente', 'Unir coroa e componente com resina (flow)', 'Remover e acrescentar resina na região cervical, desenhando o perfil de emergência', 'Acabamento e polimento fora da boca (lixa, disco de feltro)', 'Parafusar com o torque indicado e selar o orifício (teflon + resina)', 'Ajuste oclusal com papel carbono 12 µm (contatos leves)'], { title: 'Toque na ordem' });
};

/* ---------- TEMA 9 — Biomecânica ---------- */
LAB.biomec = el => {
  el.innerHTML = `<div class="lab"><h3>🏗️ Alavanca: por que força lateral e coroa alta são perigosas</h3>
      <div class="fields">
        <label class="field">Força mastigatória (N): <b id="bmFv"></b><input type="range" id="bmF" min="50" max="500" step="10" value="200"></label>
        <label class="field">Inclinação da força em relação ao longo eixo (°): <b id="bmAv"></b><input type="range" id="bmA" min="0" max="45" value="0"></label>
        <label class="field">Altura da coroa / braço vertical (mm): <b id="bmHv"></b><input type="range" id="bmH" min="6" max="18" step="0.5" value="10"></label>
        <label class="field">Contato fora do eixo (mm, cantilever/mesa larga): <b id="bmDv"></b><input type="range" id="bmD" min="0" max="8" step="0.5" value="0"></label>
      </div>
      <div class="readout" id="bmRo"></div><div class="explain" id="bmEx"></div></div>
    <div class="lab"><h3>📐 Cantilever no protocolo (regra da distância A-P)</h3>
      <div class="fields"><label class="field">Distância A-P (do centro dos implantes mais anteriores à linha dos mais distais), mm<input type="number" id="cnAP" value="10" step="0.5"></label>
      <label class="field">Arco<select id="cnArc" class="sel-inline"><option value="1.5">Mandíbula (≈ 1,5 × A-P)</option><option value="1">Maxila (≈ 1 × A-P, osso menos denso)</option></select></label>
      <label class="field">Cantilever desejado (mm)<input type="number" id="cnC" value="14" step="0.5"></label></div>
      <div class="explain" id="cnEx"></div></div>`;
  const draw = () => {
    const F = +$('#bmF', el).value, a = +$('#bmA', el).value * Math.PI / 180, h = +$('#bmH', el).value, d = +$('#bmD', el).value;
    ['F', 'A', 'H', 'D'].forEach(k => $('#bm' + k + 'v', el).textContent = $('#bm' + k, el).value);
    const Fa = F * Math.cos(a), Fl = F * Math.sin(a), M = (Fl * h + Fa * d) / 1000;
    $('#bmRo', el).innerHTML = `<div><small>Componente axial</small><b>${fmt(Fa, 0)} N</b></div><div><small>Componente lateral</small><b>${fmt(Fl, 0)} N</b></div><div><small>Momento na crista</small><b>${fmt(M, 2)} N·m</b></div>`;
    $('#bmEx', el).innerHTML = M < 0.05 ? '<p class="ok">Força axial e centrada: quase sem momento fletor. É o ideal — o osso tolera bem compressão axial.</p>'
      : `<p>Momento = força lateral × altura + força axial × distância fora do eixo = ${fmt(Fl, 0)} × ${fmtA(h, 1)} + ${fmt(Fa, 0)} × ${fmtA(d, 1)} ≈ <b>${fmt(M * 1000, 0)} N·mm</b>.</p><p>Esse momento se concentra na <b>crista óssea cervical</b> e no <b>parafuso</b>: perda óssea marginal, afrouxamento e fratura. Para reduzir: contatos axiais, cúspides baixas, mesa oclusal estreita, sem cantilever, coroa mais baixa (proporção coroa-implante), guia nos dentes naturais.</p>`;
    const ap = parseNum($('#cnAP', el).value), k = parseNum($('#cnArc', el).value), c = parseNum($('#cnC', el).value), mx = ap * k;
    $('#cnEx', el).innerHTML = `<p>Cantilever máximo ≈ ${fmtA(k, 1)} × ${fmtA(ap, 1)} = <b>${fmtA(mx, 1)} mm</b>. ${c <= mx ? `<span class="ok">✅ ${fmtA(c, 1)} mm está dentro.</span>` : `<span class="no">❌ ${fmtA(c, 1)} mm excede: o extremo livre vira uma alavanca classe I e sobrecarrega o implante distal e os parafusos.</span>`}</p><p class="note">Implantes mais espalhados (maior A-P, como no All-on-4 com distais inclinados) permitem cantilever maior. A regra é uma referência; bruxismo e antagonista natural pedem cantilever menor.</p>`;
  };
  el.addEventListener('input', draw); el.addEventListener('change', draw);
  draw();
};

/* ---------- TEMA 10 — Complicações ---------- */
LAB.complic = el => {
  el.innerHTML = `<div class="lab"><h3>🔍 Diagnóstico peri-implantar (Classificação 2017/2018)</h3>
    <ul class="check" id="cpC">
      <li><input type="checkbox" id="cpS"><label for="cpS">Sangramento (linha ou gota) e/ou supuração à sondagem suave</label></li>
      <li><input type="checkbox" id="cpPr"><label for="cpPr">Tenho exame anterior (radiografia/sondagem da instalação da prótese) para comparar</label></li>
    </ul>
    <div class="fields">
      <label class="field">Profundidade de sondagem (mm)<input type="number" id="cpPd" value="4" step="0.5"></label>
      <label class="field" id="cpBlL">Perda óssea além da remodelação inicial (mm)<input type="number" id="cpBl" value="0" step="0.5"></label>
      <label class="field">Aumento da sondagem vs. exame anterior (mm)<input type="number" id="cpIn" value="0" step="0.5"></label>
    </div>
    <div class="explain" id="cpEx"></div></div>
    <div class="lab"><h3>🧯 Classifique a complicação</h3><div id="cpP"></div></div>`;
  const draw = () => {
    const s = $('#cpS', el).checked, pr = $('#cpPr', el).checked, pd = parseNum($('#cpPd', el).value), bl = parseNum($('#cpBl', el).value), inc = parseNum($('#cpIn', el).value);
    $('#cpBlL', el).firstChild.textContent = pr ? 'Perda óssea além da remodelação inicial (mm)' : 'Nível ósseo: mm apicais à parte intraóssea mais coronal do implante';
    let d, t;
    if (!s) { d = ['ok', 'Saúde peri-implantar']; t = 'Sem sinais inflamatórios. Não existe uma faixa de profundidade de sondagem “saudável” fixa: o que importa é a inflamação. Saúde pode existir mesmo com suporte ósseo reduzido.'; }
    else if (pr ? (bl > 0 && inc > 0) : (pd >= 6 && bl >= 3)) { d = ['no', 'Peri-implantite']; t = pr ? 'Sangramento/supuração + aumento da sondagem + perda óssea progressiva após a cicatrização inicial.' : 'Sem exame anterior: definição secundária = sangramento/supuração + sondagem ≥ 6 mm + nível ósseo ≥ 3 mm apical à porção intraóssea mais coronal.'; }
    else { d = ['warn', 'Mucosite peri-implantar']; t = 'Inflamação só do tecido mole (sangramento à sondagem), sem perda óssea além da remodelação inicial. É <b>reversível</b> com controle do biofilme — e é a precursora da peri-implantite.'; }
    const cist = !s && pd <= 3 ? 'nenhuma terapia; manutenção' : pd <= 3 ? 'A — remoção mecânica do biofilme + polimento + orientação' : pd <= 5 ? 'A + B — mecânico + antisséptico (clorexidina)' : bl <= 2 ? 'A + B + C — + antibiótico (local ou sistêmico)' : 'A + B + C + D — + cirurgia (ressectiva ou regenerativa); E = remoção do implante se perdido';
    $('#cpEx', el).innerHTML = `<p class="${d[0] === 'ok' ? 'ok' : d[0] === 'no' ? 'no' : 'dn'}" style="font-size:17px">${d[1]}</p><p>${t}</p><p><b>Terapia de suporte cumulativa (CIST, Lang):</b> ${cist}.</p>`;
  };
  el.addEventListener('input', e => { if (e.target.closest('.lab') && e.target.id.startsWith('cp')) draw(); });
  el.addEventListener('change', e => { if (e.target.id.startsWith('cp')) draw(); });
  draw();
  pickGame($('#cpP', el), [
    { t: 'Implante móvel na reabertura, 4 meses após a instalação, sem nunca ter recebido carga.', o: ['Biológica precoce', 'Biológica tardia', 'Mecânica'], c: 0, e: 'Falha precoce: a osseointegração não se formou (superaquecimento, contaminação, micromovimento, infecção, tabagismo).' },
    { t: 'Coroa sobre implante HE unitário “solta” repetidamente.', o: ['Biológica', 'Mecânica', 'Estética'], c: 1, e: 'Afrouxamento do parafuso: complicação mecânica mais comum, típica do HE unitário.' },
    { t: 'Parestesia do lábio inferior logo após implante em molar inferior.', o: ['Cirúrgica (lesão nervosa)', 'Mecânica', 'Peri-implantite'], c: 0, e: 'Lesão do nervo alveolar inferior: avaliar com TCFC; se o implante invadiu o canal, remover/recuar o quanto antes.' },
    { t: 'Inchaço progressivo do assoalho da boca durante fresagem na região anterior da mandíbula.', o: ['Hemorragia por perfuração lingual (emergência)', 'Enfisema leve, sem gravidade', 'Mucosite'], c: 0, e: 'Perfuração da cortical lingual pode lesar artérias sublingual/submentual: hematoma de assoalho pode obstruir a via aérea.' },
    { t: 'Sombra acinzentada na gengiva vestibular de um implante anterior com mucosa fina.', o: ['Estética', 'Mecânica', 'Biológica precoce'], c: 0, e: 'Transparência do metal com mucosa fina (&lt; 2 mm): pilar de zircônia/enxerto de conjuntivo ajudam.' },
    { t: 'Perda óssea em “cratera” ao redor de coroa cimentada com excesso de cimento subgengival.', o: ['Peri-implantite', 'Mucosite', 'Falha precoce'], c: 0, e: 'Cimento retido é fator de risco clássico para peri-implantite.' }
  ], null, { title: 'Que tipo de complicação?' });
};
