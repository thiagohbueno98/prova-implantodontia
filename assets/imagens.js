'use strict';
/* =====================================================================
   Imagens de referência (fotos, radiografias, histologia).
   Todas do Wikimedia Commons, com licença aberta; crédito na legenda.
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
  'recessao-implante': {
    f: 'recessao-implante.jpg',
    cap: '<b>Recessão</b> da mucosa em implante sem mucosa queratinizada: o pilar metálico fica exposto (complicação estética).',
    by: 'Coronation Dental Specialty Group', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Gingival_recession_on_an_implant.jpg'
  }
};

function refFig(k) {
  const r = REFIMG[k];
  return `<figure class="refimg${r.tall ? ' tall' : ''}"><a href="assets/img/${r.f}" target="_blank" rel="noopener"><img src="assets/img/${r.f}" alt="${esc(r.cap.replace(/<[^>]+>/g, ''))}" loading="lazy"></a>
    <figcaption>${r.cap}<span class="credit">Foto: ${esc(r.by)} · ${r.lic} · <a href="${r.page}" target="_blank" rel="noopener">Wikimedia Commons</a></span></figcaption></figure>`;
}
