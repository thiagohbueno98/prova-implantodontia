'use strict';
/* =====================================================================
   Onde ler cada tema no livro de referência:
   Misch CE. Implantes Dentais Contemporâneos. 3ª ed. Rio de Janeiro: Elsevier, 2008.
   Este arquivo (público) só indica capítulos, páginas (numeração impressa) e
   figuras. Acrescenta um bloco "📖 No livro" ao fim de cada resumo.
   Figuras e trechos do livro ficam na parte privada, cifrada com senha
   (assets/livro/*.bin, aberta por livro-priv.js; gerada por tools/build-livro.mjs).
   ===================================================================== */
// temas que têm figuras/trechos na parte privada
const LIVRO_PRIV = ['Tema 2', 'Tema 4', 'Tema 6', 'Tema 7', 'Tema 8', 'Tema 9', 'Tema 10'];
const LIVRO_REF = 'Misch CE. <i>Implantes Dentais Contemporâneos</i>, 3ª ed. Elsevier, 2008';

const LIVRO = {
  'Tema 1': {
    caps: [
      ['1', 'Razões para os Implantes Dentais', '3–25'],
      ['26', 'Fisiologia, Metabolismo e Biomecânica do Osso', '557–598'],
      ['41', 'Implante Não é Dente: uma Comparação de Índices Periodontais', '1055–1072']
    ],
    figs: [
      ['Fig. 41-7 e 41-8', '1056', 'espaço biológico do dente × ausência de fibras inseridas no implante'],
      ['Fig. 41-10', '1066', 'sulco, epitélio juncional e tecido conjuntivo ao redor do implante']
    ]
  },
  'Tema 2': {
    caps: [
      ['2', 'Forma Radicular — Terminologia dos Componentes Genéricos', '26–37'],
      ['11', 'Base Científica para o Desenho do Implante Dental', '200–232'],
      ['24', 'Biomateriais Utilizados em Implantes Dentais', '511–542'],
      ['27', 'Superfícies dos Implantes Dentais: uma Revisão', '599–620']
    ],
    figs: [
      ['Fig. 2-3', '28', 'corpos de implante cilíndricos, parafusados e combinados'],
      ['Fig. 2-6', '31', 'nomenclatura genérica dos componentes'],
      ['Fig. 2-7', '32', 'extensão transmucosa (= cicatrizador)'],
      ['Fig. 2-8 e 2-9', '32–33', 'pilares para prótese parafusada, cimentada e individualizados'],
      ['Fig. 27-1 a 27-15', '602–613', 'superfícies usinada, jateada, TPS, ataque ácido, jateada + ácido (SLA) e HA vistas na histologia']
    ],
    nota: 'O Misch usa nomes genéricos: <b>parafuso de cobertura</b> = tapa-implante; <b>extensão transmucosa</b> = cicatrizador; <b>pilar de transferência</b> = transferente. O livro é de 2008, então quase não trata de <i>platform switching</i> nem de cone Morse (só uma menção na p. 30).'
  },
  'Tema 3': {
    caps: [
      ['20', 'Avaliação Médica do Paciente Candidato a Implante Dental', '421–466'],
      ['21', 'Farmacologia em Implantodontia', '467–489'],
      ['12', 'Próteses Pré-implante: Avaliação Geral e Critérios Específicos', '233–275']
    ]
  },
  'Tema 4': {
    caps: [
      ['3', 'Técnicas e Diagnóstico por Imagem', '38–67'],
      ['7', 'Densidade Óssea: Fator Determinante para o Plano de Tratamento', '130–146'],
      ['8', 'Planos de Tratamento Considerando a Posição e o Número de Implantes', '147–159'],
      ['9', 'Tamanho do Implante: Considerações Biomecânicas e Estéticas', '160–177'],
      ['10', 'Osso Disponível e Planos de Tratamento', '178–199'],
      ['22', 'Anatomia Aplicada aos Implantes Dentais', '490–501']
    ],
    figs: [
      ['Fig. 7-11 e 7-12', '135–136', 'as quatro densidades D1–D4'],
      ['p. 137', '137', 'faixas em unidades Hounsfield (D1 > 1.250 … D5 < 150)'],
      ['p. 156', '156', 'implante a pelo menos 1,5 mm do dente adjacente']
    ]
  },
  'Tema 5': {
    caps: [
      ['13', 'Modelos de Diagnóstico e Guias Cirúrgicos', '276–292'],
      ['3', 'Técnicas e Diagnóstico por Imagem (tomografia interativa)', '38–67']
    ],
    nota: 'Edição de 2008: cobre guias cirúrgicos e planejamento em tomografia, mas não scanner intraoral nem fluxo totalmente digital — para isso use os slides.'
  },
  'Tema 6': {
    caps: [
      ['29', 'Densidade Óssea: Efeito sobre a Abordagem Cirúrgica e a Cicatrização', '645–667'],
      ['30', 'Reposição Unitária Posterior: Roteiro Cirúrgico', '668–683'],
      ['31', 'Cirurgia para Implante na Mandíbula Anterior e Posterior: Instalação', '684–719'],
      ['32', 'Cirurgia de Segundo Estágio: Abertura e Complicações da Cicatrização', '720–738'],
      ['35', 'Carga Imediata na Implantodontia', '799–838']
    ],
    figs: [
      ['p. 649–650', '649', 'aquecimento ósseo na fresagem (47 °C) e como evitá-lo'],
      ['Fig. 32-10 e 32-11', '724', 'incisão de reabertura preservando tecido queratinizado'],
      ['Fig. 32-24 e 32-31', '728–732', 'escolha da altura da extensão transmucosa (3–5 mm acima do osso)']
    ]
  },
  'Tema 7': {
    caps: [
      ['2', 'Terminologia dos Componentes Genéricos (transferentes e análogos)', '33–35']
    ],
    figs: [
      ['Fig. 2-10', '34', 'pilar de transferência indireto (moldeira fechada) e direto (aberta)'],
      ['Fig. 2-11', '34', 'moldeira fechada com transferentes indiretos em 8 implantes maxilares (passo a passo na legenda)'],
      ['Fig. 2-12', '35', 'análogos do implante e do pilar']
    ],
    nota: 'O livro trata a moldagem de transferência de forma resumida, dentro da terminologia de componentes.'
  },
  'Tema 8': {
    caps: [
      ['5', 'Opções Protéticas na Implantodontia (FP-1 a RP-5)', '92–104'],
      ['14', 'Mandíbula Desdentada: Sobredentaduras Implanto-suportadas', '293–313'],
      ['15', 'Mandíbula Completamente Desdentada: Restaurações Fixas', '314–326'],
      ['16', 'Substituição de um Elemento Unitário', '327–366']
    ]
  },
  'Tema 9': {
    caps: [
      ['4', 'Teorema do Tratamento da Tensão para a Implantodontia', '68–91'],
      ['6', 'Plano de Tratamento: Fatores de Força do Paciente', '105–129'],
      ['25', 'A Biomecânica Clínica na Implantodontia', '543–556'],
      ['28', 'A Resposta do Osso às Cargas Mecânicas', '621–644']
    ],
    figs: [
      ['Fig. 8-4', '149', 'cantilever e distância A-P'],
      ['p. 309 e 319', '309', 'cantilever nas próteses fixas mandibulares']
    ],
    nota: 'No Misch, o cantilever pode chegar a <b>2,5 × a distância A-P</b>, mas só com fatores de força baixos e boa densidade óssea, e nunca com mais de 2 pônticos. A regra de ~1,5 × usada no site é mais conservadora — siga a da disciplina na prova.'
  },
  'Tema 10': {
    caps: [
      ['41', 'Implante Não é Dente: uma Comparação de Índices Periodontais', '1055–1072'],
      ['42', 'Manutenção de Implantes Dentais: Escala de Qualidade de Saúde do Implante', '1073–1085'],
      ['32', 'Cirurgia de Segundo Estágio: Complicações da Cicatrização', '720–738']
    ],
    figs: [
      ['Fig. 41-11', '1069', 'profundidade de sondagem peri-implantar; na mesma página começa a seção “Doença periimplantar”'],
      ['Fig. 32-1 a 32-9', '721–723', 'exposição precoce espontânea do implante durante a cicatrização']
    ]
  }
};

(function addLivro() {
  if (typeof AULAS === 'undefined') return;
  AULAS.forEach(a => {
    const L = LIVRO[a.id]; if (!L) return;
    a.resumo += `
  <section class="sec livro">
    <h3>📖 No livro de referência</h3>
    <p class="note">${LIVRO_REF}. Páginas pela numeração impressa.</p>
    <ul class="livro-caps">${L.caps.map(([c, t, p]) => `<li><b>Cap. ${c}</b> — ${t} <span class="pg">p. ${p}</span></li>`).join('')}</ul>
    ${L.figs ? `<h4>Figuras para olhar</h4><ul class="livro-figs">${L.figs.map(([f, p, d]) => `<li><b>${f}</b>${f.startsWith('p.') ? '' : ` <span class="pg">p. ${p}</span>`} — ${d}</li>`).join('')}</ul>` : ''}
    ${L.nota ? `<div class="ler"><b>Atenção:</b> ${L.nota}</div>` : ''}
    ${LIVRO_PRIV.includes(a.id) ? `<div class="livro-priv" data-tema="${a.id}"></div>` : ''}
  </section>`;
  });
})();
