'use strict';
/* =====================================================================
   Imagens de referência (fotos, radiografias, histologia).
   Do Wikimedia Commons e de artigos de acesso aberto (CC BY), baixadas
   do repositório aberto do PMC; crédito na legenda.
   Uso no conteúdo: <div class="figslot" data-fig="chave"></div>
   (várias chaves separadas por espaço viram uma grade).
   ===================================================================== */
const REFIMG = {
  'branemark-radiografia-coelho': {
    f: 'branemark-radiografia-coelho.jpg',
    cap: 'Radiografia do experimento original de Brånemark: câmara óptica de <b>titânio</b> fixada na tíbia de coelho. Foi ao tentar removê-la que ele percebeu o titânio “preso” ao osso.',
    by: 'Per-Ingvar Brånemark', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Branemark%27s_initial_radiograph.jpg'
  },
  'histologia-osseointegracao': {
    f: 'histologia-osseointegracao.jpg',
    cap: 'Corte histológico: o <b>implante</b> (preto, com o perfil das roscas) está em contato <b>direto</b> com o osso lamelar (rosa), sem cápsula fibrosa no meio — isso é osseointegração.',
    by: 'RobertGougaloff', lic: 'Domínio público', page: 'https://commons.wikimedia.org/wiki/File:Osseointegration_Histology.jpg'
  },
  'implante-roscas-macro': {
    f: 'implante-roscas-macro.jpg',
    cap: 'Macrogeometria de um implante <b>cônico</b> com roscas: corpo afunilando para o ápice e roscas mais agressivas, que ajudam na estabilidade primária.',
    by: 'Tafur Dental Clinic Gibraltar', lic: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Dental_implant_macro_thread_Tafur_Dental_Clinic_Gibraltar.jpg'
  },
  'platform-switching-rx': {
    f: 'platform-switching-rx.jpg',
    cap: 'Radiografia com dois implantes: à esquerda, pilar com o mesmo diâmetro da plataforma (<i>platform matching</i>); à direita, pilar mais estreito que a plataforma, formando um degrau (<i>platform switching</i>).',
    by: 'DRosenbach', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Platform_switch.jpg'
  },
  'implante-pilar-coroa': {
    f: 'implante-pilar-coroa.jpg',
    cap: 'As três partes de uma reabilitação unitária: <b>implante</b> (no osso), <b>pilar</b> (<i>abutment</i>, a conexão transmucosa) e <b>coroa</b>.',
    by: 'Coronation Dental Specialty Group', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Single_crown_implant.jpg', tall: true
  },
  'tc-planejamento': {
    f: 'tc-planejamento.jpg',
    cap: 'Planejamento virtual sobre <b>tomografia</b>: implantes posicionados no software sobre a reconstrução 3D da mandíbula e nos cortes transversais (avaliação de altura e espessura ósseas).',
    by: 'Dr. Jeffrey Dorfman', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:CT_Scan_for_Dental_Implants.jpg'
  },
  'scanner-intraoral': {
    f: 'scanner-intraoral.jpg',
    cap: '<b>Scanner intraoral</b>: substitui a moldagem convencional por uma “moldagem óptica” que gera o modelo digital (arquivo STL).',
    by: 'Викидим', lic: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Dentsply_Sirona_Primescan_intraoral_scanner_01.jpg'
  },
  'cicatrizadores-ponte': {
    f: 'cicatrizadores-ponte.jpg',
    cap: '<b>Cicatrizadores</b> (pilares de cicatrização) instalados na maxila: atravessam a mucosa e modelam o perfil de emergência antes da prótese.',
    by: 'Jpfon10', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Bridge_on_implants,_implants_and_healing_abutments_in_place.jpg'
  },
  'pilares-multiunit': {
    f: 'pilares-multiunit.jpg',
    cap: 'Pilares <b>multiunit</b> (para próteses parafusadas múltiplas) em boca, e tipos retos e <b>angulados</b> — os angulados corrigem a inclinação de implantes distais.',
    by: 'Trohimenko YS', lic: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Varieties_of_multi-unit_abutments.jpg'
  },
  'overdenture-barra': {
    f: 'overdenture-barra.jpg',
    cap: 'Overdenture inferior retida por <b>barra</b> sobre implantes (a prótese se prende à barra com clipes). Note as extensões distais da barra.',
    by: 'Coronation Dental Specialty Group', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Implant_overdenture_bar_retained.jpg'
  },
  'overdenture-bola': {
    f: 'overdenture-bola.jpg',
    cap: 'Overdenture inferior com <b>attachments tipo bola</b> (o-ring) sobre 4 implantes: sistema de retenção independente, sem barra.',
    by: 'Coronation Dental Specialty Group', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Implant_overdenture_4_implants_mandible.jpg'
  },
  'protocolo-rx-all-on': {
    f: 'protocolo-rx-all-on.jpg',
    cap: 'Panorâmica de reabilitações totais tipo <b>protocolo</b> (All-on-4 / All-on-6): implantes distais inclinados para aumentar a distância anteroposterior e reduzir o cantilever.',
    by: 'Danjhon', lic: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:X_Rays_All_on_4_and_All_on_6_Dental_Implants_Case.jpg'
  },
  'periimplantite-cimento': {
    f: 'periimplantite-cimento.gif',
    cap: '<b>Excesso de cimento</b> retido no sulco ao redor de uma coroa cimentada sobre implante, causando perda óssea (peri-implantite) — um dos riscos da prótese cimentada.',
    by: 'Coronation Dental Specialty Group', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Periimplantitis_due_to_dental_cement.gif'
  },
  'periimplantite-fumante': {
    f: 'periimplantite-fumante.gif',
    cap: 'Progressão de <b>peri-implantite</b> em paciente fumante pesado (radiografias com anos de intervalo): perda óssea marginal em torno dos implantes.',
    by: 'Coronation Dental Specialty Group', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Periimplantitis_progression_over_5_years_in_heavy_smoker.gif'
  },
  /* ---------- figuras de artigos de acesso aberto (licença CC BY) ---------- */
  'art-superficies-mev': {
    f: 'art-sup-mev.jpg',
    cap: 'Microscopia eletrônica (MEV) de duas superfícies de titânio. Em cima, <b>usinada</b> (<i>machined</i>): lisa, só com as marcas do torno. Embaixo, superfície <b>tratada por ataque ácido</b> (Osseotite): rugosa, cheia de microcavidades. Compare a 1ª coluna (controle), em 400× e 3000×.',
    art: 'Sivolella S et al., Clin Exp Dent Res, 2026', lic: 'CC BY 4.0', page: 'https://doi.org/10.1002/cre2.70289'
  },
  'art-moldagem-tecnicas': {
    f: 'art-mold-tecnicas.jpg',
    cap: 'Técnicas de moldagem num modelo-mestre com 4 implantes: <b>(B)</b> transferentes cônicos — moldeira <b>fechada</b>; <b>(D)</b> transferentes quadrados com parafuso longo — moldeira <b>aberta</b>; <b>(E)</b> transferentes unidos com fio dental e resina acrílica; <b>(F)</b> unidos com barras de resina pré-fabricadas (esplintagem).',
    art: 'Jaghsi AA et al., Eur J Dent, 2026', lic: 'CC BY', page: 'https://doi.org/10.1055/s-0045-1809980'
  },
  'art-moldagem-posts': {
    f: 'art-mold-posts.jpg',
    cap: '<b>Transferentes</b> (pilares de moldagem) parafusados nos implantes de um modelo, prontos para a moldagem de moldeira fechada.',
    art: 'Zweigardt W et al., Clin Exp Dent Res, 2026', lic: 'CC BY 4.0', page: 'https://doi.org/10.1002/cre2.70394'
  },
  'art-moldagem-caps': {
    f: 'art-mold-caps.jpg',
    cap: 'Os mesmos transferentes com as <b>tampas de transferência</b> (<i>caps</i>) plásticas encaixadas: elas ficam presas no material de moldagem quando a moldeira é removida.',
    art: 'Zweigardt W et al., Clin Exp Dent Res, 2026', lic: 'CC BY 4.0', page: 'https://doi.org/10.1002/cre2.70394'
  },
  'art-cicatrizadores': {
    f: 'art-cicatrizadores-alt.jpg',
    cap: '<b>Cicatrizadores</b> de 1, 3 e 5 mm de altura, montados na chave: a altura é escolhida pela espessura da mucosa (o cicatrizador deve ficar acima dela).',
    art: 'Martín-Martín A et al., J Clin Med, 2025', lic: 'CC BY 4.0', page: 'https://doi.org/10.3390/jcm14145140'
  },
  'art-tapa-implante': {
    f: 'art-tapa-implante.webp',
    cap: 'Cirurgia de <b>reabertura</b> (2º estágio): retalho levantado expondo os <b>tapa-implantes</b> (parafusos de cobertura) dourados, que serão trocados por cicatrizadores. No implante da esquerda, o encaixe da chave do tapa-implante está espanado — foi o caso relatado no artigo.',
    art: 'Seki K et al., Reports (MDPI), 2026', lic: 'CC BY 4.0', page: 'https://doi.org/10.3390/reports9030304'
  },
  'art-lekholm-zarb': {
    f: 'art-lekholm-zarb-rx.jpg',
    cap: 'Classificação de <b>Lekholm & Zarb</b> em radiografias periapicais: <b>1</b> quase todo osso cortical (compacto); <b>2</b> cortical espessa envolvendo trabeculado denso; <b>3</b> cortical fina com trabeculado denso; <b>4</b> cortical fina com trabeculado pouco denso.',
    art: 'Sailasri K et al., Cureus, 2022', lic: 'CC BY 3.0', page: 'https://doi.org/10.7759/cureus.32860'
  },
  'art-guia-cirurgico': {
    f: 'art-guia-cirurgico.jpg',
    cap: '<b>Cirurgia guiada</b> estática: (a) guia impresso assentado nos dentes; (b) implante instalado através da guia; (c) implante em posição; (d–e) provisório e coroa final; (f) radiografia final.',
    art: 'Lin CC et al., J Clin Med, 2020', lic: 'CC BY 4.0', page: 'https://doi.org/10.3390/jcm9040980'
  },
  'art-mucosite': {
    f: 'art-mucosite.jpg',
    cap: 'Implante com <b>mucosite peri-implantar</b>, caso de um ensaio clínico: (a) aspecto clínico; (b) radiografia <b>sem perda óssea</b> — é isso que separa a mucosite da peri-implantite.',
    art: 'Curcio J et al., Clin Implant Dent Relat Res, 2026', lic: 'CC BY 4.0', page: 'https://doi.org/10.1111/cid.70137'
  },
  'recessao-implante': {
    f: 'recessao-implante.jpg',
    cap: '<b>Recessão</b> da mucosa em implante sem mucosa queratinizada: o pilar metálico fica exposto (complicação estética).',
    by: 'Coronation Dental Specialty Group', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Gingival_recession_on_an_implant.jpg'
  }
};

function refFig(k) {
  const r = REFIMG[k];
  return `<figure class="refimg${r.tall ? ' tall' : ''}"><a href="assets/img/${r.f}" target="_blank" rel="noopener"><img src="assets/img/${r.f}" alt="${esc(r.cap.replace(/<[^>]+>/g, ''))}" loading="lazy"></a>
    <figcaption>${r.cap}<span class="credit">${r.art
      ? `Fonte: ${esc(r.art)} · ${r.lic} · <a href="${r.page}" target="_blank" rel="noopener">artigo</a>`
      : `Foto: ${esc(r.by)} · ${r.lic} · <a href="${r.page}" target="_blank" rel="noopener">Wikimedia Commons</a>`}</span></figcaption></figure>`;
}
