// Conteúdo didático (Temas 6–10), números de referência e cronograma.

AULAS.push(
/* ============================================================ TEMA 6 */
{
  id: "Tema 6",
  cor: "#f87171",
  titulo: "Cirurgia: biossegurança, instalação e reabertura",
  cap: "Aulas 02/03 e 04/05 · Módulo 4",
  tema: "Paramentação, manobras cirúrgicas fundamentais, sequência de fresagem, estabilidade, 1 × 2 estágios, momento de instalação, protocolos de carga e reabertura",
  lab: "cirurgia",
  resumo: `
  <div class="tldr"><b>A ideia central:</b> a cirurgia de implante é um procedimento <b>estéril</b> e <b>atraumático</b>: incisão e retalho bem planejados, fresagem <b>progressiva</b> em baixa rotação com <b>irrigação abundante</b> (o osso necrosa acima de <b>47 °C por 1 minuto</b>), instalação com torque controlado e sutura sem tensão. A estabilidade obtida (torque e ISQ) decide entre <b>um ou dois estágios</b> e o <b>protocolo de carga</b>.</div>

  <section class="sec sig">
    <h3>🔤 Siglas deste tema</h3>
    <dl class="sym">
      <dt>Ncm</dt><dd>Newton-centímetro: unidade do torque de inserção e de aperto.</dd>
      <dt>ISQ</dt><dd>Quociente de estabilidade (análise de frequência de ressonância), 1–100.</dd>
      <dt>rpm</dt><dd>Rotações por minuto (fresagem ~800–1.200; inserção ~15–30).</dd>
      <dt>1 estágio</dt><dd>Cicatrizador exposto desde a cirurgia (não submerso).</dd>
      <dt>2 estágios</dt><dd>Tapa-implante, mucosa suturada por cima; reabertura depois.</dd>
    </dl>
  </section>

  <section class="sec">
    <h3><span class="n">1</span> Biossegurança e paramentação</h3>
    <div class="chain"><span>Gorro, máscara, óculos</span><span>Degermação das mãos</span><span>Secagem com compressa estéril</span><span>Avental estéril</span><span>Luvas estéreis</span><span>Antissepsia do paciente e campos</span></div>
    <ul>
      <li><b>Equipe</b>: cirurgião, instrumentador (estéril) e <b>circulante</b> (não estéril — abre embalagens, amarra o avental, ajusta luz e motor).</li>
      <li><b>Degermação</b>: clorexidina degermante 2% (ou PVPI), das mãos até os cotovelos, com as <b>mãos acima dos cotovelos</b> para a água escorrer para longe.</li>
      <li><b>Paciente</b>: bochecho de clorexidina 0,12% por 1 min; pele perioral com clorexidina 2% (do centro para a periferia); <b>campo fenestrado</b> estéril.</li>
      <li>Instrumental esterilizado em autoclave; mesa organizada na ordem de uso; implante manipulado só com instrumental (sem tocar a superfície).</li>
      <li>Irrigação com <b>soro fisiológico estéril</b>, de preferência resfriado.</li>
    </ul>
  </section>

  <section class="sec">
    <h3><span class="n">2</span> Manobras cirúrgicas fundamentais</h3>
    <div class="grid2">
      <div class="box"><b>Diérese (incisão)</b><br>Bisturi com lâmina <b>15/15C</b>, em contato com o osso, num só movimento. Incisão <b>supracrestal</b> (ou levemente palatina/lingual) preservando mucosa queratinizada. Relaxantes verticais <b>longe do implante</b>, com base do retalho mais larga (irrigação).</div>
      <div class="box"><b>Descolamento</b><br>Retalho <b>mucoperiosteal (total)</b> com descolador (Molt), expondo a crista e as tábuas sem dilacerar.</div>
      <div class="box"><b>Hemostasia</b><br>Anestésico com vasoconstritor, compressão com gaze, sutura; hemostáticos locais quando necessário.</div>
      <div class="box"><b>Síntese (sutura)</b><br>Bordas coaptadas <b>sem tensão</b> (tensão = deiscência e exposição do tapa-implante). Fios 4-0/5-0; pontos simples, colchoeiro; nó fora da linha de incisão. Remoção em 7–10 dias.</div>
    </div>
  </section>

  <section class="sec">
    <h3><span class="n">3</span> Instalação do implante (hands-on do Módulo 4)</h3>
    <ol>
      <li><b>Broca lança</b>: marca o ponto e rompe a cortical.</li>
      <li><b>Helicoidal 2,0 mm</b> até o comprimento planejado — conferir direção com <b>pino paralelizador</b> e profundidade com o medidor.</li>
      <li><b>Piloto 2/3 mm</b> (escalonada) → <b>helicoidal 3,0 mm</b> (para implante Ø 3,75).</li>
      <li><b>Escareador (countersink)</b> para alojar a plataforma; <b>macho de rosca</b> em osso muito denso (D1).</li>
      <li>Inserção com contra-ângulo em <b>baixa rotação</b> (~15–30 rpm) e torque limitado; finalizar com <b>torquímetro</b>.</li>
      <li><b>Tapa-implante</b> (2 estágios) ou <b>cicatrizador</b> (1 estágio) → sutura → radiografia periapical.</li>
    </ol>
    <div class="trap"><b>Calor mata osso:</b> acima de <b>47 °C por 1 min</b> há necrose óssea (Eriksson & Albrektsson). Previna com <b>irrigação abundante</b> (soro gelado), brocas <b>afiadas</b>, sequência <b>progressiva</b> de diâmetros, <b>movimentos intermitentes</b> (“bombeamento”) e pressão leve.</div>
    <div class="grid2">
      <div class="box"><b>Osso mole (D3/D4)</b><br><b>Subinstrumentação</b> (última broca menor), implante cônico, compactação com osteótomos.</div>
      <div class="box"><b>Osso denso (D1)</b><br>Fresagem completa, macho de rosca, cuidado com torque excessivo (necrose por compressão).</div>
    </div>
  </section>

  <section class="sec">
    <h3><span class="n">4</span> Estabilidade, estágios e momento de instalação</h3>
    <ul>
      <li><b>Torque de inserção</b>: ~<b>30–35 Ncm ou mais</b> costuma ser exigido para carga imediata; torques muito altos (&gt; ~50–60 Ncm) podem comprimir e necrosar a cortical.</li>
      <li><b>ISQ</b>: &gt; 70 alta estabilidade · 60–69 média · &lt; 60 baixa.</li>
      <li><b>1 estágio</b> (cicatrizador exposto): uma cirurgia a menos, condiciona o tecido. <b>2 estágios</b> (submerso): mais seguro com estabilidade baixa, enxertos ou prótese removível sobre a área.</li>
    </ul>
    <table class="t sm"><thead><tr><th>Momento de instalação (ITI)</th><th>Quando</th></tr></thead><tbody>
      <tr><td><b>Tipo 1 — imediato</b></td><td>No mesmo dia da extração</td></tr>
      <tr><td>Tipo 2 — precoce (tecido mole cicatrizado)</td><td>~4–8 semanas</td></tr>
      <tr><td>Tipo 3 — precoce (cicatrização óssea parcial)</td><td>~12–16 semanas</td></tr>
      <tr><td><b>Tipo 4 — tardio</b></td><td>&gt; 6 meses (alvéolo cicatrizado)</td></tr>
    </tbody></table>
    <div class="figslot" data-fig="carga"></div>
    <table class="t sm"><thead><tr><th>Protocolo de carga (ITI)</th><th>Prótese instalada</th><th>Pré-requisitos</th></tr></thead><tbody>
      <tr class="hl"><td><b>Imediata</b></td><td><b>&lt; 1 semana</b> após o implante</td><td>Alta estabilidade primária, sem parafunção, controle oclusal, ferulização em arcos totais</td></tr>
      <tr><td><b>Precoce</b></td><td>1 semana a 2 meses</td><td>Superfícies tratadas, boa estabilidade</td></tr>
      <tr><td><b>Convencional</b></td><td><b>&gt; 2 meses</b></td><td>Previsível em qualquer situação; indicada com estabilidade baixa, enxertos, implantes reduzidos, hospedeiro comprometido</td></tr>
    </tbody></table>
  </section>

  <section class="sec">
    <h3><span class="n">5</span> Reabertura (2º estágio)</h3>
    <ol>
      <li>Localizar o implante (guia, radiografia, palpação/sondagem).</li>
      <li>Incisão mínima sobre o tapa-implante, preservando (ou deslocando para vestibular) a mucosa queratinizada; <i>punch</i> só se a faixa queratinizada for ampla.</li>
      <li>Remover o tapa-implante, limpar a plataforma, checar <b>imobilidade</b> e ausência de dor.</li>
      <li>Instalar <b>cicatrizador</b> de altura adequada (1–2 mm acima da mucosa); radiografia para conferir o assentamento.</li>
      <li>Aguardar a cicatrização do tecido mole antes da moldagem de transferência (no cronograma de agosto: reabertura → controle pós-operatório e remoção de sutura → moldagem de transferência).</li>
    </ol>
    <div class="figslot" data-fig="art-tapa-implante cicatrizadores-ponte"></div>
  </section>`,
  pegadinhas: [
    "47 °C por 1 minuto = limite para necrose óssea (não 37 °C, não 60 °C).",
    "Fresagem progressiva, baixa rotação e irrigação abundante; inserção do implante em rotação ainda mais baixa.",
    "Carga imediata = prótese em até 1 semana; convencional = mais de 2 meses (ITI).",
    "Osso mole → subinstrumentar; osso denso → macho de rosca.",
    "Torque alto demais também é ruim: necrose por compressão.",
    "Circulante não é estéril: é quem abre as embalagens e amarra o avental.",
    "Incisões relaxantes longe do implante e base do retalho mais larga."
  ],
  cards: [
    ["Limite de temperatura para necrose óssea", "47 °C por 1 minuto (Eriksson & Albrektsson)."],
    ["Ordem básica das brocas (HE 3,75)", "Lança → helicoidal 2,0 → piloto 2/3 → helicoidal 3,0 → escareador (± macho de rosca)."],
    ["Função do pino paralelizador", "Conferir direção/paralelismo da perfuração."],
    ["Subinstrumentação", "Terminar com broca menor que o habitual em osso mole para aumentar a estabilidade primária."],
    ["Carga imediata (ITI)", "Prótese em até 1 semana após a instalação."],
    ["Carga precoce (ITI)", "Entre 1 semana e 2 meses."],
    ["Carga convencional (ITI)", "Mais de 2 meses."],
    ["Implante imediato (tipo 1)", "Instalado no mesmo dia da extração."],
    ["ISQ alto", "> 70 (60–69 médio; < 60 baixo)."],
    ["Torque de referência para carga imediata", "~30–35 Ncm ou mais (com ISQ alto)."],
    ["Lâmina mais usada", "15 / 15C."],
    ["Retalho para instalar implante", "Mucoperiosteal (total), descolado com descolador de Molt."]
  ]
},
/* ============================================================ TEMA 7 */
{
  id: "Tema 7",
  cor: "#34d399",
  titulo: "Moldagem de transferência e modelo de trabalho",
  cap: "Aulas 23/03, 06/04 e 13/04 · Módulo 2",
  tema: "Moldeira aberta × fechada, transferentes, materiais, gengiva artificial e gesso tipo IV",
  lab: "moldagem",
  resumo: `
  <div class="tldr"><b>A ideia central:</b> a moldagem de transferência copia a <b>posição tridimensional e a orientação</b> (indexação) do implante para um <b>análogo</b> no modelo de gesso. Duas técnicas: <b>moldeira fechada</b> com <b>transferente cônico</b> (ele fica na boca e é reposicionado no molde) e <b>moldeira aberta</b> com <b>transferente quadrado</b> (ele sai preso no molde). Depois faz-se a <b>gengiva artificial</b> e vaza-se <b>gesso tipo IV</b>. No Módulo 2 você faz as duas técnicas num manequim com implante HE plataforma regular.</div>

  <section class="sec sig">
    <h3>🔤 Termos deste tema</h3>
    <dl class="sym">
      <dt>Fechada</dt><dd>= indireta = de transferência = de reposicionamento. Transferente <b>cônico</b>.</dd>
      <dt>Aberta</dt><dd>= direta = de arrasto = <i>pick-up</i>. Transferente <b>quadrado</b> + moldeira <b>perfurada</b>.</dd>
      <dt>Análogo</dt><dd>Réplica do implante que fica no gesso.</dd>
      <dt>Ferulização</dt><dd>Unir os transferentes entre si (resina acrílica, fio dental + resina) para não se moverem.</dd>
      <dt>Passividade</dt><dd>Prótese que assenta sem gerar tensão nos implantes.</dd>
    </dl>
  </section>

  <section class="sec">
    <h3><span class="n">1</span> As duas técnicas</h3>
    <div class="figslot" data-fig="moldeiras"></div>
    <table class="t sm"><thead><tr><th></th><th>Moldeira FECHADA</th><th>Moldeira ABERTA</th></tr></thead><tbody>
      <tr><td>Transferente</td><td><b>Cônico</b> (sem retenções que travem)</td><td><b>Quadrado</b>, com retenções e parafuso longo</td></tr>
      <tr><td>Moldeira</td><td>De estoque, fechada</td><td><b>Perfurada</b> (janela) — no módulo, moldeira plástica perfurada nº 2</td></tr>
      <tr><td>Ao remover o molde</td><td>Transferente <b>fica na boca</b></td><td>Solta-se o parafuso pela janela; transferente <b>sai preso</b> no molde</td></tr>
      <tr><td>Análogo</td><td>Transferente sai da boca, é parafusado no análogo e <b>reposicionado</b> no molde</td><td>Análogo parafusado no transferente <b>já dentro</b> do molde</td></tr>
      <tr><td>Precisão</td><td>Menor (erro de reposicionamento)</td><td><b>Maior</b>, especialmente com múltiplos e divergentes (ferulizar)</td></tr>
      <tr><td>Indicação</td><td><b>Pouca abertura bucal</b>, espaço interoclusal reduzido, posterior, unitários paralelos</td><td>Múltiplos implantes, protocolo, implantes angulados, quando a passividade é crítica</td></tr>
    </tbody></table>
    <div class="figslot" data-fig="art-moldagem-posts art-moldagem-caps"></div>
    <div class="figslot" data-fig="art-moldagem-tecnicas"></div>
  </section>

  <section class="sec">
    <h3><span class="n">2</span> Cuidados que garantem o modelo correto</h3>
    <ul>
      <li>Escolher o transferente compatível com <b>conexão e plataforma</b> (ex.: HE plataforma regular 4,1).</li>
      <li><b>Conferir o assentamento</b> do transferente no implante (radiografia periapical, sobretudo no HE subgengival). Transferente mal assentado = modelo errado.</li>
      <li>Materiais: <b>silicone de adição</b> ou <b>poliéter</b> (melhor estabilidade dimensional) — silicone de condensação contrai (libera álcool) e deve ser vazado logo. Técnica: pasta densa + fluida.</li>
      <li>Luvas de <b>látex</b> podem inibir a presa do silicone de adição (enxofre): manipule com cuidado ou use luva sem látex.</li>
      <li>Ao parafusar o análogo, <b>segure o transferente</b> para ele não girar dentro do molde.</li>
      <li>Ferulizar transferentes em múltiplos implantes aumenta a precisão (moldeira aberta).</li>
    </ul>
  </section>

  <section class="sec">
    <h3><span class="n">3</span> Gengiva artificial e modelo de trabalho</h3>
    <div class="chain"><span>Análogo firme no molde</span><span>Isolar (vaselina)</span><span>Silicone de gengiva ao redor da junção</span><span>Recortar/biselar</span><span>Gesso tipo IV sob vibração</span></div>
    <ul>
      <li>A gengiva artificial (silicone, ex.: Gingifast) reproduz o <b>tecido mole</b> ao redor do implante e é <b>removível</b>: permite ver a plataforma do análogo e ajustar o <b>perfil de emergência</b> da prótese.</li>
      <li>Deve cobrir a junção transferente–análogo com alguns mm de altura; após a presa, recorta-se e bisela-se com lâmina para poder tirar e recolocar.</li>
      <li><b>Gesso tipo IV</b> (especial): alta resistência e <b>baixa expansão de presa</b>; proporção água/pó do fabricante e vibração para evitar bolhas.</li>
    </ul>
    <div class="extra"><b>Módulo 6 — moldagem com o provisório:</b> quando o provisório já condicionou a mucosa, faz-se um <b>transferente personalizado</b> copiando o perfil de emergência do provisório, para que o laboratório receba a forma do tecido mole.</div>
  </section>`,
  pegadinhas: [
    "Cônico = moldeira FECHADA; quadrado = moldeira ABERTA.",
    "Na fechada o transferente FICA na boca; na aberta ele SAI preso no molde.",
    "Moldeira aberta é mais precisa para múltiplos e implantes divergentes.",
    "Pouca abertura de boca ou pouco espaço interoclusal → moldeira fechada.",
    "Gesso do modelo de trabalho: tipo IV (baixa expansão, alta resistência).",
    "Silicone de condensação contrai com o tempo: vazar logo. Adição e poliéter são mais estáveis.",
    "Sem conferir assentamento do transferente, o modelo pode sair errado."
  ],
  cards: [
    ["Objetivo da moldagem de transferência", "Transferir posição 3D e indexação do implante para um análogo no modelo."],
    ["Moldeira fechada", "Transferente cônico; fica na boca e é reposicionado no molde com o análogo."],
    ["Moldeira aberta", "Transferente quadrado, moldeira perfurada; sai preso no molde."],
    ["Técnica mais precisa", "Moldeira aberta (com transferentes ferulizados em múltiplos)."],
    ["Indicação da moldeira fechada", "Abertura bucal limitada, espaço interoclusal reduzido, unitário posterior."],
    ["Materiais de eleição", "Silicone de adição ou poliéter."],
    ["Função da gengiva artificial", "Reproduzir o tecido mole e permitir ver a plataforma e ajustar o perfil de emergência."],
    ["Gesso do modelo de trabalho", "Tipo IV (especial): baixa expansão e alta resistência."],
    ["Como evitar giro do análogo", "Segurar o transferente enquanto aperta o parafuso do análogo."],
    ["Transferente personalizado", "Copia o perfil de emergência do provisório para o modelo."]
  ]
},
/* ============================================================ TEMA 8 */
{
  id: "Tema 8",
  cor: "#22d3ee",
  titulo: "Prótese sobre implante e provisórios",
  cap: "Aulas 25/05 e 01/06 · Módulos 5 e 6",
  tema: "Tipos de prótese, cimentada × parafusada, pilares, seleção de componentes, torque, perfil de emergência e provisórios",
  lab: "protese",
  resumo: `
  <div class="tldr"><b>A ideia central:</b> escolher a prótese é escolher <b>como ela se prende</b> (cimentada ou parafusada), <b>em que se apoia</b> (pilar: UCLA, munhão, minipilar cônico…) e <b>como sai da mucosa</b> (perfil de emergência). O provisório serve para <b>condicionar o tecido mole</b> e testar estética e oclusão antes da prótese definitiva.</div>

  <section class="sec sig">
    <h3>🔤 Termos deste tema</h3>
    <dl class="sym">
      <dt>UCLA</dt><dd>Pilar no nível do implante, fundido/usinado junto com a prótese; permite personalizar.</dd>
      <dt>Munhão</dt><dd>Pilar para prótese cimentada (funciona como um dente preparado).</dd>
      <dt>Minipilar cônico</dt><dd>Pilar intermediário para próteses múltiplas parafusadas (multi-unit).</dd>
      <dt>Antirrotacional</dt><dd>Com hexágono/indexador: unitárias.</dd>
      <dt>Rotacional</dt><dd>Sem hexágono: peças múltiplas esplintadas.</dd>
      <dt>Pré-carga</dt><dd>Tensão no parafuso que mantém a junção unida.</dd>
    </dl>
  </section>

  <section class="sec">
    <h3><span class="n">1</span> Tipos de prótese sobre implante</h3>
    <div class="grid2">
      <div class="box"><b>Fixas</b><br>Unitária, prótese parcial fixa e <b>protocolo</b> (fixa total, parafusada).</div>
      <div class="box"><b>Removível implantorretida</b><br><b>Overdenture</b>: bola/O-ring, Locator ou barra-clipe. Precisa de troca periódica das peças de retenção.</div>
    </div>
    <div class="figslot" data-fig="overdenture-bola overdenture-barra"></div>
  </section>

  <section class="sec">
    <h3><span class="n">2</span> Cimentada × parafusada</h3>
    <div class="pc">
      <div class="pro" style="background:var(--accbg);border-color:color-mix(in srgb,var(--acc) 30%,transparent)"><b style="color:var(--acc)">Parafusada</b><ul>
        <li><b>Reversível</b> (manutenção, reparos)</li><li><b>Sem cimento</b> subgengival</li><li>Funciona com <b>pouco espaço interoclusal</b></li>
        <li>− Orifício de acesso (estética/oclusão); exige eixo pelo cíngulo/oclusal; afrouxamento</li></ul></div>
      <div class="con" style="background:var(--warnbg);border-color:color-mix(in srgb,var(--warn) 30%,transparent)"><b style="color:var(--warn)">Cimentada</b><ul>
        <li>Sem orifício: estética e oclusão “limpas”</li><li>Corrige eixo desfavorável (munhão angulado)</li><li>Técnica parecida com prótese fixa; passividade mais fácil</li>
        <li>− <b>Excesso de cimento</b> → peri-implantite; difícil remover; precisa de altura de pilar</li></ul></div>
    </div>
    <p>Tendência atual: <b>parafusada sempre que a posição do implante permitir</b>; quando cimentar, margem próxima da mucosa (ou pilar personalizado) e remoção meticulosa do cimento.</p>
    <div class="figslot" data-fig="periimplantite-cimento"></div>
  </section>

  <section class="sec">
    <h3><span class="n">3</span> Pilares e seleção de componentes (Módulo 5)</h3>
    <table class="t sm"><thead><tr><th>Pilar</th><th>Uso típico</th></tr></thead><tbody>
      <tr><td><b>UCLA</b> (calcinável, com base metálica ou Ti-base)</td><td>Nível do implante; unitárias (antirrotacional) ou múltiplas (rotacional); corrige perfil e pequenas angulações</td></tr>
      <tr><td><b>Munhão universal</b> (reto ou angulado)</td><td>Prótese <b>cimentada</b>; precisa de altura para retenção</td></tr>
      <tr><td><b>Minipilar cônico / multi-unit</b></td><td>Próteses <b>múltiplas parafusadas</b> e protocolo; corrige divergência</td></tr>
      <tr><td><b>Pilar angulado</b> (15°, 17°, 30°…)</td><td>Corrigir eixo do implante</td></tr>
      <tr><td><b>Personalizado CAD/CAM</b> (Ti ou zircônia)</td><td>Estética, margem acompanhando a gengiva</td></tr>
      <tr><td><b>Bola/O-ring, Locator, barra</b></td><td>Overdenture</td></tr>
    </tbody></table>
    <ul>
      <li>Medir a <b>altura transmucosa</b> (espessura da mucosa) para escolher a cinta do pilar: margem levemente subgengival na região estética, supra ou justagengival na posterior.</li>
      <li><b>Unitária = antirrotacional</b>; <b>múltipla esplintada = rotacional</b> (o hexágono impediria o assentamento se os implantes não forem paralelos).</li>
      <li>Apertar com <b>torquímetro</b> no valor do fabricante (geralmente 20–35 Ncm) e <b>reapertar após alguns minutos</b>, porque parte da pré-carga se perde no assentamento das superfícies.</li>
    </ul>
    <div class="figslot" data-fig="pilares-multiunit"></div>
  </section>

  <section class="sec">
    <h3><span class="n">4</span> Perfil de emergência</h3>
    <p>É o contorno da prótese desde a plataforma do implante até sair da mucosa. Como o implante (~4 mm) é mais estreito que o dente, o perfil precisa “abrir” até a forma da coroa.</p>
    <div class="grid2">
      <div class="box"><b>Zona crítica</b> (logo abaixo da margem)<br>Define a altura da margem e do zênite. <b>Mais convexidade na vestibular empurra a margem para apical</b> (recessão); menos convexidade deixa a margem subir.</div>
      <div class="box"><b>Zona subcrítica</b> (perto do implante)<br>Reta ou côncava, para dar <b>volume</b> ao tecido mole e não comprimi-lo.</div>
    </div>
    <p>No Módulo 5 você <b>individualiza o contorno cervical</b> do componente; no Módulo 6 faz isso no provisório com resina.</p>
  </section>

  <section class="sec">
    <h3><span class="n">5</span> Provisórios cimentado e parafusado (Módulo 6)</h3>
    <div class="grid2">
      <div class="box"><b>Parafusado</b><br>Componente provisório (UCLA/cilindro com indexação) + coroa provisória unida com <b>resina flow</b>; acréscimos na cervical para o perfil; polimento (lixa d'água, disco de feltro); torque; orifício selado com <b>teflon</b> + resina.</div>
      <div class="box"><b>Cimentado</b><br>Pilar provisório/munhão + coroa reembasada + cimento provisório; teflon protegendo o parafuso; <b>remover todo o excesso</b> de cimento.</div>
    </div>
    <ul>
      <li>Ajuste oclusal com <b>papel carbono de 12 µm</b>: contatos leves, sem contato em excursões.</li>
      <li>Provisório <b>bem polido</b> na região subgengival (resina rugosa acumula biofilme).</li>
      <li>Depois do condicionamento: <b>moldagem com o próprio provisório</b> / transferente personalizado (Tema 7).</li>
    </ul>
  </section>`,
  pegadinhas: [
    "Excesso de cimento subgengival é fator de risco para peri-implantite.",
    "Parafusada é reversível e funciona com pouco espaço; cimentada corrige eixo e não tem orifício.",
    "Unitária: componente ANTIRROTACIONAL. Múltipla esplintada: ROTACIONAL.",
    "Minipilar cônico/multi-unit é para próteses múltiplas parafusadas, não para coroa cimentada unitária.",
    "Mais convexidade vestibular na zona crítica → margem gengival migra para APICAL.",
    "Reapertar o parafuso após alguns minutos: parte da pré-carga se perde.",
    "Papel carbono de 12 µm para ajustar contatos leves em implantes."
  ],
  cards: [
    ["Vantagens da prótese parafusada", "Reversível, sem cimento, funciona com pouco espaço interoclusal."],
    ["Vantagens da prótese cimentada", "Sem orifício de acesso, corrige eixo, passividade mais fácil."],
    ["Maior risco da cimentada", "Cimento retido subgengival → peri-implantite."],
    ["UCLA", "Pilar no nível do implante, permite personalizar o perfil (calcinável/base metálica)."],
    ["Munhão universal", "Pilar para prótese cimentada."],
    ["Minipilar cônico (multi-unit)", "Para próteses múltiplas parafusadas e protocolo; corrige divergência."],
    ["Componente para unitária", "Antirrotacional (com hexágono/indexador)."],
    ["Componente para peça múltipla esplintada", "Rotacional (sem hexágono)."],
    ["Perfil de emergência: zona crítica", "Logo abaixo da margem; define posição da margem e zênite."],
    ["Por que reapertar o parafuso?", "Assentamento das microrrugosidades reduz a pré-carga."],
    ["Selar acesso do parafuso no provisório", "Teflon + resina."],
    ["Função do provisório sobre implante", "Condicionar o tecido mole, testar estética, fonética e oclusão."]
  ]
},
/* ============================================================ TEMA 9 */
{
  id: "Tema 9",
  cor: "#fb923c",
  titulo: "Biomecânica e oclusão sobre implantes",
  cap: "Aulas 23/02 e 30/03",
  tema: "Transmissão de forças, micromovimento, mecanostato, alavancas e cantilever, oclusão protetora do implante e passividade",
  lab: "biomec",
  resumo: `
  <div class="tldr"><b>A ideia central:</b> sem ligamento periodontal, o implante não amortece nem “avisa” (menos propriocepção): a força vai <b>direto ao osso</b>, concentrada na <b>crista cervical</b>. Forças <b>axiais</b> são bem toleradas; forças <b>laterais</b>, coroas altas e <b>cantilevers</b> criam <b>alavancas</b> (momento = força × distância) que causam perda óssea, afrouxamento e fratura. A oclusão sobre implantes é feita para <b>proteger</b> o implante.</div>

  <section class="sec sig">
    <h3>🔤 Termos deste tema</h3>
    <dl class="sym">
      <dt>Momento</dt><dd>M = F × d: tendência de girar/fletir; quanto maior o braço d, maior.</dd>
      <dt>µε</dt><dd>Microdeformação do osso (unidade da teoria de Frost).</dd>
      <dt>A-P</dt><dd>Distância anteroposterior entre os implantes mais anteriores e os mais distais.</dd>
      <dt>Passividade</dt><dd>Estrutura que assenta sem tensão em todos os implantes.</dd>
    </dl>
  </section>

  <section class="sec">
    <h3><span class="n">1</span> Biomecânica da osseointegração</h3>
    <ul>
      <li><b>Micromovimento</b> durante a cicatrização: acima de ~<b>50–150 µm</b> forma-se tecido <b>fibroso</b> em vez de osso. Por isso estabilidade primária e controle de carga nas primeiras semanas.</li>
      <li><b>Mecanostato de Frost</b>: o osso responde à deformação — pouca carga (desuso) → reabsorção; carga fisiológica → equilíbrio; sobrecarga leve → formação; sobrecarga <b>patológica</b> (&gt; ~3.000 µε) → microdano e reabsorção.</li>
      <li>As tensões se concentram nas <b>primeiras roscas/crista</b>. Aumentar o <b>diâmetro</b> reduz mais a tensão na crista do que aumentar o comprimento.</li>
    </ul>
  </section>

  <section class="sec">
    <h3><span class="n">2</span> Dente × implante sob carga</h3>
    <div class="grid2">
      <div class="box"><b>Dente</b><br>Ligamento amortece, intrui ~25–100 µm, distribui ao longo da raiz, propriocepção fina.</div>
      <div class="box"><b>Implante</b><br>Rígido (~3–5 µm), força concentrada na crista, propriocepção reduzida (“osseopercepção”) → paciente aplica mais força sem perceber.</div>
    </div>
    <div class="trap"><b>Unir dente e implante</b> numa mesma prótese fixa é desfavorável: o dente se move, o implante não → o implante vira um “cantilever” que recebe a carga, e o dente pode intruir. Prefira próteses independentes.</div>
  </section>

  <section class="sec">
    <h3><span class="n">3</span> Fatores de sobrecarga</h3>
    <div class="chain lbl" data-lbl="Alavanca"><span>Força lateral</span><span>× braço (altura da coroa, cantilever)</span><span>= momento na crista</span><span>perda óssea / afrouxamento / fratura</span></div>
    <ul>
      <li><b>Cantilever</b> (extremo livre) e <b>mesa oclusal larga</b>, contatos fora do longo eixo.</li>
      <li><b>Proporção coroa-implante</b> desfavorável (coroa alta = braço maior).</li>
      <li>Cúspides altas, contatos em lateralidade/protrusão na coroa sobre implante.</li>
      <li><b>Bruxismo</b> e outros hábitos parafuncionais; antagonista natural ou implante (forças maiores que contra prótese total).</li>
      <li>Poucos implantes, implantes não ferulizados, estrutura <b>não passiva</b>.</li>
    </ul>
  </section>

  <section class="sec">
    <h3><span class="n">4</span> Oclusão protetora do implante</h3>
    <ul>
      <li>Contatos <b>axiais</b>, centralizados sobre o implante; <b>mesa oclusal estreita</b> e <b>cúspides baixas</b>.</li>
      <li><b>Contatos leves</b> (papel de 12 µm): em mordida leve, a coroa sobre implante quase não toca; em mordida forte, toca levemente como os dentes.</li>
      <li><b>Guia anterior/canina nos dentes naturais</b> quando possível; desoclusão imediata dos posteriores; sem contato em excursões na coroa sobre implante.</li>
      <li>Ferulizar implantes múltiplos (distribui forças). Placa miorrelaxante para bruxistas.</li>
      <li>Overdenture/protocolo contra prótese total: <b>oclusão balanceada bilateral</b>.</li>
    </ul>
  </section>

  <section class="sec">
    <h3><span class="n">5</span> Cantilever e passividade no protocolo</h3>
    <p>Regra prática: cantilever distal de até ~<b>1,5 × a distância A-P</b> na mandíbula (menor na maxila, osso menos denso). Implantes mais espalhados (A-P maior, distais inclinados no All-on-4) permitem cantilever maior.</p>
    <p><b>Passividade:</b> estrutura que não assenta passivamente gera tensões contínuas (afrouxamento, fratura de parafuso, perda óssea). Testes: <b>teste do parafuso único</b> (Sheffield — apertar um parafuso distal e observar desadaptação do outro lado), radiografia, sensação tátil ao apertar.</p>
    <div class="figslot" data-fig="protocolo-rx-all-on"></div>
  </section>`,
  pegadinhas: [
    "Implante não tem ligamento: menos propriocepção e carga concentrada na crista cervical.",
    "Força axial é bem tolerada; o problema é a lateral × braço de alavanca.",
    "Micromovimento acima de ~50–150 µm na cicatrização → tecido fibroso.",
    "Aumentar diâmetro reduz mais a tensão na crista do que aumentar comprimento.",
    "Guia em dentes naturais; coroa sobre implante sem contato em excursões.",
    "Cantilever máximo ≈ 1,5 × A-P na mandíbula; menor na maxila.",
    "Unir dente e implante na mesma prótese fixa é desfavorável."
  ],
  cards: [
    ["Momento fletor", "M = força × braço de alavanca (altura da coroa, cantilever)."],
    ["Micromovimento crítico", "~50–150 µm durante a cicatrização: acima disso, encapsulamento fibroso."],
    ["Mecanostato de Frost (sobrecarga patológica)", "Acima de ~3.000 µε: microdano e reabsorção óssea."],
    ["Onde se concentram as tensões", "Crista óssea cervical / primeiras roscas."],
    ["Diâmetro × comprimento", "Diâmetro reduz mais a tensão na crista."],
    ["Oclusão protetora do implante", "Contatos axiais e leves, mesa estreita, cúspides baixas, guia nos dentes naturais."],
    ["Papel carbono para implantes", "12 µm."],
    ["Regra do cantilever (mandíbula)", "Até ~1,5 × a distância A-P."],
    ["Teste de passividade de Sheffield", "Apertar um parafuso distal e observar desadaptação no lado oposto."],
    ["Overdenture contra PT", "Oclusão balanceada bilateral."]
  ]
},
/* ============================================================ TEMA 10 */
{
  id: "Tema 10",
  cor: "#e879f9",
  titulo: "Complicações e manutenção",
  cap: "Aula 30/03 · Clínica",
  tema: "Complicações cirúrgicas, biológicas (mucosite e peri-implantite), mecânicas e estéticas; diagnóstico 2017; terapia de suporte",
  lab: "complic",
  resumo: `
  <div class="tldr"><b>A ideia central:</b> complicações podem ser <b>cirúrgicas</b> (sangramento, lesão nervosa, seio), <b>biológicas</b> (falha precoce, <b>mucosite</b>, <b>peri-implantite</b>), <b>mecânicas</b> (afrouxamento e fratura de parafuso, lascamento) ou <b>estéticas</b>. O diagnóstico peri-implantar usa a classificação de <b>2017</b>: inflamação só de mucosa = <b>mucosite</b> (reversível); inflamação + <b>perda óssea progressiva</b> = <b>peri-implantite</b>.</div>

  <section class="sec sig">
    <h3>🔤 Siglas deste tema</h3>
    <dl class="sym">
      <dt>SS / BOP</dt><dd>Sangramento à sondagem (<i>bleeding on probing</i>).</dd>
      <dt>PS</dt><dd>Profundidade de sondagem.</dd>
      <dt>CIST</dt><dd>Terapia de suporte interceptativa cumulativa (Lang): etapas A, B, C, D (E).</dd>
      <dt>NAI</dt><dd>Nervo alveolar inferior.</dd>
    </dl>
  </section>

  <section class="sec">
    <h3><span class="n">1</span> Complicações cirúrgicas</h3>
    <ul>
      <li><b>Hemorragia</b>: perfuração da cortical <b>lingual</b> na mandíbula anterior/concavidade submandibular lesa artérias (sublingual, submentual) → hematoma de assoalho que pode <b>obstruir a via aérea</b> (emergência).</li>
      <li><b>Lesão nervosa</b> (NAI, mentual): parestesia/disestesia. Se o implante invadiu o canal, <b>remover ou recuar o quanto antes</b>; acompanhar e medicar conforme protocolo.</li>
      <li><b>Seio maxilar</b>: perfuração da membrana, implante deslocado para o seio, sinusite.</li>
      <li>Fenestração/deiscência da tábua vestibular, lesão de dente vizinho, fratura de mandíbula atrófica.</li>
      <li><b>Superaquecimento</b>, falta de estabilidade, mau posicionamento 3D.</li>
      <li><b>Deglutição/aspiração</b> de componentes pequenos (prender chaves com fio dental, gaze na orofaringe).</li>
      <li>Deiscência da sutura e exposição do tapa-implante (sutura com tensão, prótese pressionando).</li>
    </ul>
  </section>

  <section class="sec">
    <h3><span class="n">2</span> Complicações biológicas</h3>
    <div class="grid2">
      <div class="box"><b>Falha precoce</b> (antes da carga)<br>A osseointegração <b>não se forma</b>: superaquecimento, contaminação, infecção, micromovimento, baixa estabilidade, tabagismo.</div>
      <div class="box"><b>Falha tardia</b> (após a carga)<br>Perda da osseointegração já estabelecida: <b>sobrecarga</b> e <b>peri-implantite</b>.</div>
    </div>
    <div class="figslot" data-fig="perimp"></div>
    <table class="t sm"><thead><tr><th></th><th>Saúde</th><th>Mucosite</th><th>Peri-implantite</th></tr></thead><tbody>
      <tr><td>Sangramento/supuração à sondagem suave</td><td>Não</td><td><b>Sim</b></td><td><b>Sim</b></td></tr>
      <tr><td>Perda óssea além da remodelação inicial</td><td>Não</td><td>Não</td><td><b>Sim, progressiva</b></td></tr>
      <tr><td>Profundidade de sondagem</td><td>Sem valor fixo</td><td>Pode aumentar (edema)</td><td><b>Aumenta</b> vs. exame anterior</td></tr>
      <tr><td>Reversível?</td><td>—</td><td><b>Sim</b></td><td>Não espontaneamente</td></tr>
    </tbody></table>
    <div class="extra"><b>Sem exame anterior para comparar</b> (definição secundária, 2017): sangramento e/ou supuração + <b>PS ≥ 6 mm</b> + nível ósseo <b>≥ 3 mm</b> apical à porção intraóssea mais coronal do implante = peri-implantite.</div>
    <ul>
      <li><b>Fatores de risco</b>: história de <b>periodontite</b>, higiene ruim, <b>falta de manutenção</b>, <b>cimento retido</b>, tabagismo, diabetes mal controlado; pouca mucosa queratinizada favorece placa e desconforto.</li>
      <li>A peri-implantite costuma progredir <b>mais rápido</b> que a periodontite e forma defeito em <b>cratera</b> circunferencial.</li>
      <li><b>Radiografia de base</b> na instalação da prótese (e após 1 ano) é a referência para comparar depois.</li>
    </ul>
    <div class="figslot" data-fig="art-mucosite periimplantite-fumante"></div>
  </section>

  <section class="sec">
    <h3><span class="n">3</span> Tratamento (CIST, Lang)</h3>
    <table class="t sm"><thead><tr><th>Achado</th><th>Terapia</th></tr></thead><tbody>
      <tr><td>Placa/sangramento, PS ≤ 3 mm</td><td><b>A</b> — remoção mecânica do biofilme, polimento, orientação</td></tr>
      <tr><td>PS 4–5 mm</td><td><b>A + B</b> — + antisséptico (clorexidina)</td></tr>
      <tr><td>PS &gt; 5 mm, perda óssea ≤ 2 mm</td><td><b>A + B + C</b> — + antibiótico (local ou sistêmico)</td></tr>
      <tr><td>PS &gt; 5 mm, perda óssea &gt; 2 mm</td><td><b>A + B + C + D</b> — + cirurgia ressectiva (± implantoplastia) ou regenerativa</td></tr>
      <tr><td>Implante perdido/móvel</td><td><b>E</b> — explantação</td></tr>
    </tbody></table>
    <p>Mucosite: controle de biofilme resolve. Peri-implantite: não cirúrgico primeiro e, se não controlar, cirúrgico. Sempre remover a causa (ex.: cimento retido).</p>
  </section>

  <section class="sec">
    <h3><span class="n">4</span> Complicações mecânicas e estéticas</h3>
    <div class="grid2">
      <div class="box"><b>Mecânicas</b><ul><li><b>Afrouxamento do parafuso</b> (a mais comum; HE unitário)</li><li>Fratura do parafuso, do pilar ou (raro) do implante</li><li>Lascamento da cerâmica (<i>chipping</i>), fratura/desgaste da resina do protocolo</li><li>Perda de retenção da overdenture (trocar O-ring/matriz)</li><li>Descimentação</li></ul></div>
      <div class="box"><b>Estéticas</b><ul><li>Recessão da mucosa, exposição de cinta metálica</li><li>Sombra acinzentada com mucosa fina (&lt; 2 mm) — zircônia/enxerto conjuntivo</li><li>Ausência de papila (“buraco negro”)</li><li>Implante vestibularizado ou raso/profundo demais</li></ul></div>
    </div>
    <div class="figslot" data-fig="recessao-implante"></div>
  </section>

  <section class="sec">
    <h3><span class="n">5</span> Manutenção</h3>
    <ul>
      <li>Retornos periódicos conforme o risco (ex.: a cada 3–6 meses): sondagem suave, sangramento, supuração, mobilidade, oclusão, radiografia quando indicado.</li>
      <li>Higiene: escova, <b>escova interdental</b>, fio específico (superfloss), irrigador; para protocolo, passar sob a prótese.</li>
      <li>Placa miorrelaxante para bruxistas; reaperto/troca de componentes.</li>
    </ul>
  </section>`,
  pegadinhas: [
    "Mucosite = só tecido mole, reversível. Peri-implantite = + perda óssea progressiva.",
    "Não existe profundidade de sondagem “normal” fixa para implantes; vale a inflamação e a comparação com o exame anterior.",
    "Sem exame prévio: SS/supuração + PS ≥ 6 mm + osso ≥ 3 mm = peri-implantite.",
    "Afrouxamento do parafuso é a complicação mecânica mais comum (HE unitário).",
    "Hematoma no assoalho após perfuração lingual é emergência (via aérea).",
    "Implante que invadiu o canal com parestesia: remover/recuar o quanto antes.",
    "Falha precoce = antes da carga; tardia = depois da carga."
  ],
  cards: [
    ["Mucosite peri-implantar", "Sangramento à sondagem, sem perda óssea além da remodelação inicial; reversível."],
    ["Peri-implantite", "Inflamação + aumento da PS + perda óssea progressiva após a cicatrização."],
    ["Peri-implantite sem exame anterior", "SS/supuração + PS ≥ 6 mm + nível ósseo ≥ 3 mm."],
    ["Principal fator de risco para peri-implantite", "História de periodontite (também higiene ruim, sem manutenção, cimento retido, fumo)."],
    ["CIST — etapa C", "Antibiótico (local ou sistêmico), somado a A (mecânico) e B (clorexidina)."],
    ["CIST — etapa D", "Cirurgia ressectiva ou regenerativa (perda óssea > 2 mm)."],
    ["Complicação mecânica mais comum", "Afrouxamento do parafuso."],
    ["Falha precoce", "Antes da carga: osseointegração não se formou."],
    ["Perfuração lingual na mandíbula anterior", "Hemorragia do assoalho → risco de obstrução da via aérea."],
    ["Sombra acinzentada na mucosa", "Mucosa fina (< 2 mm) sobre componente metálico."],
    ["Radiografia de base", "Na instalação da prótese (e após 1 ano), para comparar a perda óssea depois."]
  ]
}
);

/* ---------- Números de referência (formulário) ---------- */
const NUMEROS = [
  ["Tema 1", "Protocolo de Brånemark (sem carga)", "3 meses (mandíbula) / 6 meses (maxila)", "sem carga, protocolo original de 2 estágios"],
  ["Tema 1", "Critério de sucesso: perda óssea", "≤ ~1,5 mm no 1º ano; < 0,2 mm/ano depois", "Albrektsson 1986"],
  ["Tema 1", "Taxa mínima de sucesso", "85% em 5 anos · 80% em 10 anos", "Albrektsson 1986"],
  ["Tema 1", "Mucosa peri-implantar", "~3–4 mm (EJ ~2 mm + TC ~1–1,5 mm)", "mucosa ≤ 2 mm → reabsorção óssea"],
  ["Tema 1", "Vale de estabilidade", "2ª–4ª semana", ""],
  ["Tema 1", "Mucosa queratinizada desejável", "≥ 2 mm", ""],
  ["Tema 2", "Rugosidade ideal", "Sa 1–2 µm (moderada)", "> 2 µm = rugosa (TPS)"],
  ["Tema 2", "HE plataforma regular", "Implante 3,75 mm · plataforma 4,1 mm · hex 0,7 mm", ""],
  ["Tema 3", "Glicemia em jejum", "< 100 normal · 100–125 pré · ≥ 126 diabetes", "mg/dL"],
  ["Tema 3", "HbA1c", "< 5,7% · 5,7–6,4% · ≥ 6,5%", ""],
  ["Tema 3", "Plaquetas", "150–450 mil; < 50 mil não operar", ""],
  ["Tema 3", "Profilaxia antibiótica", "Amoxicilina 2 g, 1 h antes (alérgico: clindamicina 600 mg)", "dose única"],
  ["Tema 3", "Corticoide pré-operatório", "Dexametasona 4–8 mg, 1 h antes", "dose única"],
  ["Tema 3", "Clorexidina", "0,12% intraoral · 2% extraoral", ""],
  ["Tema 3", "PA para adiar cirurgia", "≥ 180/110 mmHg", ""],
  ["Tema 4", "Implante ↔ dente", "≥ 1,5 mm", ""],
  ["Tema 4", "Implante ↔ implante", "≥ 3 mm", "Tarnow 2000"],
  ["Tema 4", "Margem do canal mandibular", "~2 mm", ""],
  ["Tema 4", "Espaço para n implantes", "n = espaço ÷ (Ø + 3)", "unitário Ø 4: 7 mm"],
  ["Tema 4", "Espessura óssea mínima", "≈ Ø + 2 mm (2 mm vestibular ideal)", ""],
  ["Tema 4", "Misch (HU)", "D1 > 1250 · D2 850–1250 · D3 350–850 · D4 150–350 · D5 < 150", ""],
  ["Tema 4", "Papila entre dentes", "contato ≤ 5 mm da crista → ~100%", "Tarnow 1992"],
  ["Tema 4", "Overdenture mandibular", "2 implantes", "McGill 2002"],
  ["Tema 4", "Espaço interoclusal mínimo", "~7 mm (unitária) · ~12–15 mm (protocolo)", ""],
  ["Tema 5", "Erro médio da cirurgia guiada", "~1 mm entrada · ~1,5 mm ápice · alguns graus", ""],
  ["Tema 6", "Necrose térmica do osso", "47 °C por 1 minuto", "Eriksson & Albrektsson"],
  ["Tema 6", "Rotação de fresagem", "~800–1.200 rpm com irrigação", "inserção ~15–30 rpm"],
  ["Tema 6", "Torque para carga imediata", "≥ ~30–35 Ncm (+ ISQ ≥ ~70)", ""],
  ["Tema 6", "ISQ", "> 70 alto · 60–69 médio · < 60 baixo", ""],
  ["Tema 6", "Carga (ITI)", "Imediata < 1 sem · precoce 1 sem–2 meses · convencional > 2 meses", ""],
  ["Tema 6", "Momento de instalação (ITI)", "Tipo 1 imediato · 2: 4–8 sem · 3: 12–16 sem · 4: > 6 meses", ""],
  ["Tema 6", "Remoção de sutura", "7–10 dias", ""],
  ["Tema 8", "Torque de pilar", "conforme fabricante (geralmente 20–35 Ncm) + reaperto", ""],
  ["Tema 8", "Papel carbono", "12 µm", ""],
  ["Tema 9", "Micromovimento tolerado", "~50–150 µm", "acima → fibrose"],
  ["Tema 9", "Cantilever (mandíbula)", "≤ ~1,5 × A-P", "Misch admite até 2,5 × com fatores de força baixos (máx. 2 pônticos)"],
  ["Tema 9", "Mobilidade dente × implante", "~25–100 µm × ~3–5 µm", ""],
  ["Tema 10", "Peri-implantite sem exame prévio", "SS/supuração + PS ≥ 6 mm + osso ≥ 3 mm", "Workshop 2017"],
  ["Tema 10", "CIST", "A ≤ 3 mm · A+B 4–5 · A+B+C > 5 (osso ≤ 2) · +D (osso > 2)", "Lang"]
];

/* ---------- Cronograma da disciplina (2026) ---------- */
const CRONO = [
  ["23/02", "Apresentação; Introdução à Implantodontia (histórico, osseointegração, histologia, anatomia, biomecânica, indicações e contraindicações); desenho e superfícies; nomenclatura", [0, 1, 8]],
  ["02/03", "Manobras cirúrgicas fundamentais, biossegurança e paramentação · Módulo 1: nomenclatura e materiais", [5, 1]],
  ["09/03", "Exame e avaliação do paciente · Terapêutica medicamentosa · Requisição ao laboratório", [2]],
  ["16/03", "Planejamento cirúrgico/protético e articulador · Ferramentas digitais · Posicionamento e número de implantes", [3, 4]],
  ["23/03", "Módulo 2 (teórico): moldagem de transferência, gengiva artificial e modelo de trabalho", [6]],
  ["30/03", "Terapêutica medicamentosa · Complicações · Biomecânica e oclusão · Ferramentas digitais", [2, 9, 8, 4]],
  ["06/04 e 13/04", "Módulo 2 (lab): moldeira aberta e fechada, gengiva artificial, gesso tipo IV", [6]],
  ["27/04", "Guia cirúrgico e planejamento virtual (Blue Sky/exocad) · Imaginologia · Módulo 3 (I-CAT Vision)", [3, 4]],
  ["04/05", "Cirurgia de instalação e reabertura · Kit cirúrgico · Módulo 4: hands-on em bloco", [5]],
  ["18/05", "Avaliação do 1º semestre", []],
  ["25/05", "Prótese sobre implantes · Tipos de conexão · Módulo 5: componentes e perfil de emergência", [7, 1]],
  ["01/06", "Módulo 6: provisórios cimentado e parafusado; moldagem com o provisório", [7, 6]],
  ["08/06", "Clínica: triagem (anamnese, exame, moldagem de estudo, articulador, exames complementares)", [2, 3]],
  ["15/06", "Clínica: abertura dos casos e seleção de pilares", [5, 7]],
  ["03/08", "Clínica: reabertura, pós-operatório, remoção de sutura, moldagem de transferência", [5, 6]],
  ["23/11", "Avaliação final (2º semestre)", []],
  ["07/12", "Estudo dirigido — Exame anual e 2º semestre", []]
];
