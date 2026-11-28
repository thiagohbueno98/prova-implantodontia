// Conteúdo didático: resumos, flashcards e pegadinhas (Temas 1–5).
// Organizado pelos tópicos do cronograma de Implantodontia (5º ano, 2026).
// Base: literatura de referência (Brånemark, Albrektsson, ITI, Misch, Lekholm & Zarb, Workshop 2017)
// e materiais didáticos de universidades públicas. Não substitui os slides da disciplina.
// <div class="figslot" data-fig="nome"></div> é preenchido por FIGLIB (app.js).

const AULAS = [
/* ============================================================ TEMA 1 */
{
  id: "Tema 1",
  cor: "#2dd4bf",
  titulo: "Introdução e osseointegração",
  cap: "Aula 23/02",
  tema: "Histórico, biologia e histologia, mucosa peri-implantar, critérios de sucesso, indicações e contraindicações",
  lab: "osseo",
  resumo: `
  <div class="tldr"><b>A ideia central:</b> um implante de titânio colocado com técnica cuidadosa fica <b>diretamente</b> unido ao osso vivo, sem tecido fibroso no meio. Isso é a <b>osseointegração</b>. Ela acontece em fases (osteocondução → formação óssea “de novo” → remodelação) e depende de o implante <b>não se mexer</b> enquanto o osso se forma. Diferente do dente, o implante <b>não tem ligamento periodontal</b> — e isso muda a biologia, a mucosa ao redor e a biomecânica.</div>

  <section class="sec sig">
    <h3>🔤 Siglas e termos deste tema</h3>
    <dl class="sym">
      <dt>Fixação</dt><dd>Outro nome do implante (o “parafuso” de titânio dentro do osso).</dd>
      <dt>BIC</dt><dd><i>Bone-to-implant contact</i>: porcentagem da superfície do implante em contato direto com osso. Nunca é 100%.</dd>
      <dt>Estab. primária</dt><dd>Estabilidade <b>mecânica</b> obtida no ato da instalação (atrito do implante no osso).</dd>
      <dt>Estab. secundária</dt><dd>Estabilidade <b>biológica</b>, obtida com o osso novo que se forma na superfície.</dd>
      <dt>ISQ</dt><dd>Quociente de estabilidade do implante (0–100), medido por análise de frequência de ressonância.</dd>
      <dt>EJ / TC</dt><dd>Epitélio juncional / tecido conjuntivo da mucosa peri-implantar.</dd>
      <dt>TiO₂</dt><dd>Camada de óxido de titânio que se forma sozinha na superfície e torna o metal biocompatível.</dd>
    </dl>
  </section>

  <section class="sec">
    <h3><span class="n">1</span> Histórico: de um coelho a milhões de implantes</h3>
    <div class="chain"><span>1952 — câmara de titânio no osso de coelho</span><span>1962 — implantes em cães</span><span>1965 — 1º paciente (Gösta Larsson)</span><span>1982 — Conferência de Toronto</span></div>
    <ul>
      <li><b>Per-Ingvar Brånemark</b> (anatomista sueco, Gotemburgo) estudava microcirculação óssea com uma câmara óptica de <b>titânio</b> na tíbia de coelhos. Ao tentar retirá-la, viu que o titânio estava <b>preso ao osso</b>. Chamou o fenômeno de <b>osseointegração</b>.</li>
      <li>Em <b>1965</b> tratou o primeiro paciente, <b>Gösta Larsson</b>, que tinha deformidades graves de mandíbula: implantes mandibulares suportando uma prótese fixa. Os implantes funcionaram por cerca de <b>40 anos</b>, até a morte do paciente.</li>
      <li>O reconhecimento mundial veio na <b>Conferência de Toronto (1982)</b>, organizada por George Zarb.</li>
      <li>Na Suíça, <b>André Schroeder</b> (ITI) descreveu o mesmo fenômeno como “anquilose funcional” e popularizou implantes de <b>um estágio</b> (não submersos).</li>
    </ul>
    <div class="box"><b>Protocolo original de Brånemark</b><ul><li>Implante de titânio <b>usinado</b> (liso), conexão <b>hexágono externo</b>.</li><li><b>Dois estágios</b>: implante submerso, sem carga, por <b>3 meses na mandíbula e 6 meses na maxila</b>; depois reabertura.</li><li>Técnica cirúrgica atraumática (baixa rotação, irrigação) — respeito ao osso vivo.</li></ul></div>
    <div class="figslot" data-fig="branemark-radiografia-coelho"></div>
  </section>

  <section class="sec">
    <h3><span class="n">2</span> O que é osseointegração (definições que caem)</h3>
    <div class="grid3">
      <div class="box"><b>Histológica (Brånemark)</b><br>Conexão <b>direta, estrutural e funcional</b> entre osso vivo, ordenado, e a superfície de um implante <b>submetido a carga</b>.</div>
      <div class="box"><b>Microscópica (Albrektsson)</b><br>Contato direto osso–implante, <b>sem tecido fibroso</b> interposto, visível em microscopia óptica.</div>
      <div class="box"><b>Clínica (Zarb & Albrektsson)</b><br>Fixação <b>rígida e assintomática</b> de um material aloplástico, mantida no osso durante a carga funcional.</div>
    </div>
    <div class="trap"><b>Pegadinha:</b> se o implante se mexer muito durante a cicatrização, forma-se uma <b>cápsula fibrosa</b> (como uma “pseudoarticulação”) — é <b>fibrointegração</b>, ou seja, <b>falha</b>. Não existe implante “um pouco móvel” que esteja osseointegrado.</div>
    <div class="figslot" data-fig="histologia-osseointegracao"></div>
  </section>

  <section class="sec">
    <h3><span class="n">3</span> Bases biológicas: as 3 fases da cicatrização (Davies)</h3>
    <div class="chain lbl" data-lbl="Fases"><span>Coágulo + fibrina</span><span>① Osteocondução</span><span>② Formação óssea “de novo”</span><span>③ Remodelação</span></div>
    <div class="grid3">
      <div class="box"><b class="c1">① Osteocondução</b><br>Células osteogênicas <b>migram</b> pela malha de fibrina do coágulo até a superfície. Superfícies <b>rugosas</b> seguram melhor a fibrina → mais células chegam.</div>
      <div class="box"><b class="c2">② Formação “de novo”</b><br>Os osteoblastos depositam matriz mineralizada <b>diretamente na superfície</b> (parecida com a linha cimentante). Forma-se osso imaturo (<i>woven</i>) já na 1ª–2ª semana.</div>
      <div class="box"><b class="c3">③ Remodelação</b><br>Osso imaturo vira <b>osso lamelar</b> (a partir de ~4 semanas, claro aos ~2–3 meses) e se adapta à carga. Continua a vida toda.</div>
    </div>
    <div class="grid2">
      <div class="box"><b>Osteogênese de contato</b><br>O osso se forma <b>na superfície do implante</b> e cresce em direção ao osso antigo. Favorecida por superfícies tratadas.</div>
      <div class="box"><b>Osteogênese à distância</b><br>O osso cresce do <b>osso antigo</b> em direção ao implante, que fica só “cercado”. Mais lenta (típica de superfícies lisas/usinadas).</div>
    </div>
    <h4>Estabilidade primária × secundária</h4>
    <p>No dia da cirurgia, toda a estabilidade é <b>primária</b> (mecânica). Ela depende de: <b>densidade óssea</b>, <b>desenho do implante</b> (cônico &gt; cilíndrico em osso mole) e <b>técnica</b> (subinstrumentar aumenta o atrito). Nas primeiras semanas o osso antigo em contato com as roscas é <b>reabsorvido</b> antes de o novo estar maduro: a estabilidade total cai — o <b>“vale de estabilidade”</b>, por volta da <b>2ª–4ª semana</b>. Depois a estabilidade <b>secundária</b> (biológica) domina.</p>
    <p class="cta-lab">🧪 No laboratório deste tema você arrasta as semanas e vê as curvas.</p>
  </section>

  <section class="sec">
    <h3><span class="n">4</span> Histologia: dente × implante</h3>
    <div class="figslot" data-fig="mucosa"></div>
    <table class="t sm"><thead><tr><th></th><th>Dente</th><th>Implante</th></tr></thead><tbody>
      <tr><td>Ligamento periodontal</td><td>Sim (amortece, dá propriocepção)</td><td><b>Não</b> — osso direto na superfície (anquilose funcional)</td></tr>
      <tr><td>Mobilidade fisiológica</td><td>~25–100 µm (intrui)</td><td>~3–5 µm (praticamente rígido)</td></tr>
      <tr><td>Fibras do conjuntivo</td><td><b>Perpendiculares</b>, inseridas no cemento</td><td><b>Paralelas/circulares</b> à superfície, sem inserção</td></tr>
      <tr><td>Vascularização</td><td>Do ligamento + osso + supraperiosteal</td><td>Menor (sem ligamento) — conjuntivo tipo “cicatriz”, mais colágeno e menos fibroblastos</td></tr>
      <tr><td>Defesa contra biofilme</td><td>Melhor</td><td>Pior: inflamação avança mais rápido para o osso</td></tr>
    </tbody></table>
    <h4>Mucosa peri-implantar (“distância biológica” do implante)</h4>
    <p>Do topo da mucosa até a crista óssea há <b>~3–4 mm</b>: epitélio do sulco, <b>epitélio juncional (~2 mm)</b> e <b>tecido conjuntivo (~1–1,5 mm)</b>. Se a mucosa for fina (<b>≤ 2 mm</b>), o corpo <b>reabsorve osso</b> para “abrir espaço” e formar essa barreira (Berglundh & Lindhe, 1996). Por isso a crista óssea “desce” um pouco no primeiro ano (saucerização).</p>
    <div class="extra"><b>Mucosa queratinizada:</b> faixa de <b>≥ 2 mm</b> ao redor do implante facilita a higiene e está associada a menos desconforto, menos placa e menos mucosite.</div>
  </section>

  <section class="sec">
    <h3><span class="n">5</span> Critérios de sucesso (Albrektsson, 1986)</h3>
    <ol>
      <li>Implante <b>imóvel</b> quando testado clinicamente (isoladamente).</li>
      <li>Radiografia <b>sem radiolucidez</b> peri-implantar.</li>
      <li>Perda óssea vertical <b>menor que 0,2 mm por ano</b> após o primeiro ano de função (no 1º ano, até ~<b>1,5 mm</b> é considerado aceitável).</li>
      <li><b>Sem sinais e sintomas persistentes</b>: dor, infecção, neuropatia, parestesia ou violação do canal mandibular.</li>
      <li>Como padrão mínimo de um sistema: <b>85% de sucesso em 5 anos</b> e <b>80% em 10 anos</b>.</li>
    </ol>
    <div class="grid2"><div class="box"><b>Sobrevivência</b><br>O implante <b>continua na boca</b>, mesmo com problemas.</div><div class="box"><b>Sucesso</b><br>Continua na boca <b>e</b> cumpre todos os critérios.</div></div>
  </section>

  <section class="sec">
    <h3><span class="n">6</span> Indicações e contraindicações</h3>
    <div class="grid3">
      <div class="box"><b>Unitário</b><br>Repõe um dente sem desgastar os vizinhos.</div>
      <div class="box"><b>Parcial</b><br>Prótese fixa implantossuportada (inclusive extremo livre).</div>
      <div class="box"><b>Total</b><br>Protocolo (fixa) ou <b>overdenture</b> (removível retida em implantes).</div>
    </div>
    <div class="pc">
      <div class="con"><b>Contraindicações absolutas (ou adiar)</b><ul>
        <li>Infarto/AVC recente (&lt; 6 meses), cardiopatia descompensada</li>
        <li>Câncer em tratamento ativo (quimio/rádio), imunossupressão grave</li>
        <li><b>Bisfosfonato endovenoso</b> (uso oncológico) — risco de osteonecrose</li>
        <li>Paciente ASA IV–V, distúrbio psiquiátrico grave, drogadição</li>
        <li><b>Crescimento ósseo incompleto</b> (o implante não acompanha o crescimento: fica em infraoclusão)</li>
      </ul></div>
      <div class="pro" style="background:var(--warnbg);border-color:color-mix(in srgb,var(--warn) 30%,transparent)"><b style="color:var(--warn)">Contraindicações relativas / fatores de risco</b><ul>
        <li><b>Diabetes</b> descompensado (controlado não contraindica)</li>
        <li><b>Tabagismo</b> (principalmente &gt; 10 cigarros/dia)</li>
        <li><b>Radioterapia</b> de cabeça e pescoço (risco maior com doses altas)</li>
        <li>Bisfosfonato oral prolongado, osteoporose</li>
        <li>Bruxismo, periodontite não tratada, higiene ruim</li>
        <li>Osso insuficiente (resolvível com enxerto/regeneração)</li>
      </ul></div>
    </div>
  </section>`,
  pegadinhas: [
    "Implante móvel não está “parcialmente osseointegrado”: mobilidade = falha (fibrointegração).",
    "O implante NÃO tem ligamento periodontal; as fibras do conjuntivo são PARALELAS à superfície, não inseridas.",
    "O “vale” de estabilidade acontece por volta da 2ª–4ª semana, não no dia da cirurgia.",
    "Sobrevivência ≠ sucesso: um implante pode estar na boca e não cumprir os critérios.",
    "Diabetes CONTROLADO não é contraindicação; bisfosfonato ENDOVENOSO oncológico é.",
    "Brånemark: 3 meses na mandíbula e 6 meses na maxila (e não o contrário).",
    "Mucosa fina (≤ 2 mm) leva à reabsorção óssea para formar a distância biológica."
  ],
  cards: [
    ["Quem descobriu a osseointegração?", "Per-Ingvar Brånemark (Suécia), estudando microcirculação com câmaras de titânio em coelhos (1952)."],
    ["Primeiro paciente com implantes (1965)", "Gösta Larsson — implantes mandibulares que funcionaram por ~40 anos."],
    ["Definição clínica de osseointegração", "Fixação rígida e assintomática de material aloplástico, mantida no osso sob carga funcional."],
    ["3 fases da cicatrização peri-implantar (Davies)", "Osteocondução → formação óssea “de novo” → remodelação."],
    ["Estabilidade primária depende de…", "Densidade óssea, desenho do implante e técnica cirúrgica (ex.: subinstrumentação)."],
    ["Vale de estabilidade", "2ª–4ª semana: osso antigo reabsorvido antes de o novo amadurecer."],
    ["Fibras conjuntivas ao redor do implante", "Paralelas/circulares à superfície, sem inserção (no dente: perpendiculares, inseridas no cemento)."],
    ["Mucosa peri-implantar (altura)", "~3–4 mm: epitélio juncional ~2 mm + conjuntivo ~1–1,5 mm."],
    ["Critério de Albrektsson para perda óssea", "< 0,2 mm/ano após o 1º ano (no 1º ano, até ~1,5 mm)."],
    ["Taxas mínimas de Albrektsson", "85% de sucesso em 5 anos e 80% em 10 anos."],
    ["Protocolo de Brånemark", "Dois estágios; sem carga 3 meses (mandíbula) e 6 meses (maxila)."],
    ["Por que não instalar implante em adolescente?", "O osso ainda cresce e o implante não acompanha (fica em infraoclusão, como dente anquilosado)."]
  ]
},
/* ============================================================ TEMA 2 */
{
  id: "Tema 2",
  cor: "#60a5fa",
  titulo: "Desenho, superfícies, conexões e nomenclatura",
  cap: "Aulas 23/02, 02/03 e 25/05 · Módulo 1",
  tema: "Material, macro e microgeometria, tratamentos de superfície, HE/HI/Cone Morse, platform switching e componentes",
  lab: "conexoes",
  resumo: `
  <div class="tldr"><b>A ideia central:</b> o implante é um “parafuso” de <b>titânio</b> cuja <b>forma</b> (macrogeometria) define a estabilidade primária, cuja <b>superfície</b> (microgeometria) define a velocidade e a qualidade da osseointegração, e cuja <b>conexão</b> com o pilar (hexágono externo, hexágono interno ou cone Morse) define estabilidade do parafuso, selamento e perda óssea marginal. No Módulo 1 o foco é chamar cada peça pelo <b>nome certo</b>.</div>

  <section class="sec sig">
    <h3>🔤 Siglas deste tema</h3>
    <dl class="sym">
      <dt>HE</dt><dd>Hexágono externo (o antirrotacional fica <b>fora</b>, sobre a plataforma).</dd>
      <dt>HI</dt><dd>Hexágono interno (o antirrotacional fica <b>dentro</b> do implante).</dd>
      <dt>CM</dt><dd>Cone Morse (encaixe cônico interno travado por atrito).</dd>
      <dt>Plataforma</dt><dd>Topo do implante onde o pilar se apoia. Ex.: HE regular = implante Ø 3,75 mm com plataforma 4,1 mm.</dd>
      <dt>Sa</dt><dd>Rugosidade média de superfície (em µm, medida em área).</dd>
      <dt>SLA</dt><dd><i>Sandblasted, Large-grit, Acid-etched</i>: jateamento + ataque ácido.</dd>
      <dt>Ti cp</dt><dd>Titânio comercialmente puro (graus 1 a 4; o grau 4 é o mais resistente).</dd>
    </dl>
  </section>

  <section class="sec">
    <h3><span class="n">1</span> Material</h3>
    <ul>
      <li><b>Titânio comercialmente puro</b> (grau 4 é o mais usado) ou <b>liga Ti-6Al-4V</b> (grau 5, mais resistente). Também há liga titânio-zircônio (para implantes estreitos) e implantes de <b>zircônia</b> (cerâmicos, estéticos).</li>
      <li>O titânio forma espontaneamente uma camada de <b>óxido (TiO₂)</b> de poucos nanômetros: é ela que entra em contato com o osso e garante a <b>biocompatibilidade</b> e resistência à corrosão.</li>
    </ul>
  </section>

  <section class="sec">
    <h3><span class="n">2</span> Macrogeometria (a forma)</h3>
    <div class="grid2">
      <div class="box"><b>Cilíndrico (paredes paralelas)</b><br>Bom em osso denso; inserção previsível; menos compressão.</div>
      <div class="box"><b>Cônico</b><br>Comprime o osso ao entrar → <b>mais estabilidade primária</b> em osso mole (D3/D4) e em <b>alvéolos de extração</b>; ajuda a evitar concavidades e raízes vizinhas.</div>
    </div>
    <ul>
      <li><b>Roscas</b>: aumentam a área de contato e convertem forças. Variam no passo, profundidade e forma (em V, quadrada, trapezoidal). <b>Câmaras de corte</b> apicais = implante autorrosqueante. <b>Microroscas</b> cervicais distribuem carga na crista.</li>
      <li><b>Diâmetro</b>: estreito (&lt; ~3,5 mm), regular (~3,75–4,1 mm), largo (≥ ~4,5–5 mm). O diâmetro influencia mais a distribuição de tensões na crista do que o comprimento.</li>
      <li><b>Comprimento</b>: padrão ~8–15 mm; <b>curtos</b> ≤ ~8 mm (extracurtos &lt; 6 mm) evitam enxertos em rebordos baixos.</li>
      <li><b>Nível ósseo (bone level)</b> × <b>nível tecidual (tissue level)</b>: no tissue level há um colar polido que atravessa a mucosa (pensado para 1 estágio).</li>
    </ul>
    <div class="figslot" data-fig="implante-roscas-macro"></div>
  </section>

  <section class="sec">
    <h3><span class="n">3</span> Microgeometria (a superfície)</h3>
    <table class="t sm"><thead><tr><th>Classificação (Albrektsson & Wennerberg)</th><th>Sa</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td>Lisa</td><td>&lt; 0,5 µm</td><td>Superfícies polidas (colar)</td></tr>
      <tr><td>Minimamente rugosa</td><td>0,5–1 µm</td><td><b>Usinada</b> (Brånemark original)</td></tr>
      <tr class="hl"><td><b>Moderadamente rugosa</b></td><td><b>1–2 µm</b></td><td>Jateada + ácido (SLA), oxidada/anodizada — <b>melhor resposta óssea</b></td></tr>
      <tr><td>Rugosa</td><td>&gt; 2 µm</td><td>Plasma spray de titânio (TPS)</td></tr>
    </tbody></table>
    <ul>
      <li><b>Jateamento</b> (partículas de óxido de alumínio, TiO₂…), <b>ataque ácido</b> (HCl, H₂SO₄, HF), a combinação dos dois (<b>SLA</b>), <b>anodização/oxidação</b>, recobrimento com <b>hidroxiapatita</b> (risco de delaminação) e superfícies <b>hidrofílicas</b> (“ativas”).</li>
      <li>Superfície tratada → retém mais fibrina (osteocondução), mais BIC, osseointegração <b>mais rápida</b> → permite carga mais cedo. Mas se ficar <b>exposta</b> na boca, acumula mais biofilme (pior na peri-implantite).</li>
    </ul>
    <div class="figslot" data-fig="art-superficies-mev"></div>
  </section>

  <section class="sec">
    <h3><span class="n">4</span> Conexões protéticas</h3>
    <div class="figslot" data-fig="conex"></div>
    <table class="t sm"><thead><tr><th></th><th>Hexágono externo</th><th>Hexágono interno</th><th>Cone Morse</th></tr></thead><tbody>
      <tr><td>Antirrotacional</td><td>Hexágono de 0,7 mm sobre a plataforma</td><td>Hexágono dentro do implante</td><td>Cone interno (atrito/“solda fria”), às vezes com indexador</td></tr>
      <tr><td>Afrouxamento do parafuso</td><td><b>Maior</b> (unitárias)</td><td>Menor</td><td><b>Mínimo</b></td></tr>
      <tr><td>Microgap / infiltração</td><td>No nível ósseo</td><td>Existe</td><td><b>Mínimo</b> (melhor selamento)</td></tr>
      <tr><td>Perda óssea marginal</td><td>Maior (até a 1ª rosca)</td><td>Intermediária</td><td><b>Menor</b></td></tr>
      <tr><td>Próteses múltiplas / protocolo</td><td><b>Fácil</b> corrigir paralelismo</td><td>Moderado</td><td>Exige mais planejamento</td></tr>
      <tr><td>Destaque</td><td>Mais estudado, compatível entre marcas</td><td>Equilíbrio</td><td>Estética, estabilidade, platform switching embutido</td></tr>
    </tbody></table>
    <div class="extra"><b>Platform switching:</b> usar pilar de diâmetro <b>menor</b> que a plataforma. A junção pilar–implante (e o infiltrado inflamatório) se afasta da crista óssea → <b>menos remodelação óssea marginal</b>.</div>
    <div class="figslot" data-fig="platform-switching-rx"></div>
  </section>

  <section class="sec">
    <h3><span class="n">5</span> Nomenclatura (Módulo 1 — “trazer a lista completa de materiais”)</h3>
    <table class="t sm"><thead><tr><th>Componente</th><th>O que é / para que serve</th></tr></thead><tbody>
      <tr><td><b>Implante / fixação</b></td><td>Parte intraóssea.</td></tr>
      <tr><td><b>Montador</b></td><td>Peça que leva o implante (HE antigo) até o leito; removido após a instalação.</td></tr>
      <tr><td><b>Tapa-implante</b> (parafuso de cobertura)</td><td>Fecha a plataforma em cirurgia de <b>2 estágios</b>; fica submerso.</td></tr>
      <tr><td><b>Cicatrizador</b></td><td>Atravessa a mucosa; usado em <b>1 estágio</b> ou após a <b>reabertura</b>; molda o tecido mole.</td></tr>
      <tr><td><b>Transferente</b> (transfer)</td><td><b>Cônico</b> → moldeira fechada; <b>quadrado</b> → moldeira aberta.</td></tr>
      <tr><td><b>Análogo</b> (réplica)</td><td>Reproduz o implante (ou pilar) no <b>modelo de gesso</b>.</td></tr>
      <tr><td><b>Pilar / intermediário / abutment</b></td><td>Liga implante e prótese (munhão, UCLA, minipilar cônico, angulado…).</td></tr>
      <tr><td><b>Parafuso protético</b></td><td>Fixa o pilar ou a prótese; apertado com <b>torquímetro</b>.</td></tr>
      <tr><td><b>Scan body</b></td><td>“Transferente digital” para o scanner intraoral.</td></tr>
      <tr><td><b>Kit cirúrgico</b></td><td>Brocas (lança, helicoidal 2,0, piloto 2/3, helicoidal 3,0, escareador), macho de rosca, medidor de profundidade, pino paralelizador, chaves e catraca.</td></tr>
    </tbody></table>
    <div class="trap"><b>Pegadinha clássica:</b> confundir <b>tapa-implante</b> (submerso, 2 estágios) com <b>cicatrizador</b> (exposto, transmucoso). E confundir <b>transferente</b> (vai na boca durante a moldagem) com <b>análogo</b> (vai no modelo).</div>
    <div class="figslot" data-fig="implante-pilar-coroa art-cicatrizadores"></div>
  </section>`,
  pegadinhas: [
    "Rugosidade ideal é a MODERADA (Sa 1–2 µm), não a máxima: acima de 2 µm a resposta não melhora.",
    "Implante cônico dá MAIS estabilidade primária em osso mole e alvéolo fresco.",
    "HE = antirrotacional FORA do implante; HI = DENTRO; Cone Morse = atrito do cone.",
    "Cone Morse tem menor perda óssea e melhor selamento; HE é mais fácil para próteses múltiplas com divergência.",
    "Platform switching = pilar MENOR que a plataforma (não o contrário).",
    "Transferente vai na boca; análogo vai no modelo.",
    "Tapa-implante = 2 estágios (submerso); cicatrizador = 1 estágio ou após a reabertura."
  ],
  cards: [
    ["Por que o titânio é biocompatível?", "Forma espontaneamente uma camada de óxido (TiO₂) estável e resistente à corrosão."],
    ["Rugosidade “ideal” (Sa)", "Moderada: 1–2 µm (ex.: jateamento + ataque ácido, oxidação)."],
    ["Vantagem do implante cônico", "Maior estabilidade primária em osso de baixa densidade e alvéolos de extração."],
    ["HE plataforma regular", "Implante Ø 3,75 mm com plataforma 4,1 mm; hexágono externo de 0,7 mm de altura."],
    ["Maior desvantagem do HE unitário", "Afrouxamento do parafuso (e microgap no nível ósseo)."],
    ["Cone Morse: princípio", "Encaixe cônico de pequena conicidade travado por atrito (“solda fria”)."],
    ["Platform switching", "Pilar de diâmetro menor que a plataforma: afasta o microgap da crista e reduz perda óssea."],
    ["Tapa-implante × cicatrizador", "Tapa: submerso (2 estágios). Cicatrizador: transmucoso (1 estágio/reabertura)."],
    ["Transferente cônico", "Moldeira fechada (técnica indireta, de reposicionamento)."],
    ["Transferente quadrado", "Moldeira aberta (técnica direta, de arrasto, “pick-up”)."],
    ["Análogo", "Réplica do implante (ou pilar) dentro do modelo de gesso."],
    ["Bone level × tissue level", "Bone level: plataforma no nível ósseo. Tissue level: colar polido transmucoso."]
  ]
},
/* ============================================================ TEMA 3 */
{
  id: "Tema 3",
  cor: "#f472b6",
  titulo: "Avaliação do paciente e terapêutica medicamentosa",
  cap: "Aulas 09/03 e 30/03 · Triagem clínica",
  tema: "Anamnese, exame clínico, exames complementares, protocolos medicamentosos, pós-operatório e requisição ao laboratório",
  lab: "exames",
  resumo: `
  <div class="tldr"><b>A ideia central:</b> antes de pensar em implante, avalia-se a <b>pessoa</b> (saúde geral, medicamentos, hábitos, expectativa), depois a <b>boca</b> (espaço protético, periodonto, oclusão) e só então o <b>osso</b> (imagem). Os exames pedidos na triagem da disciplina são <b>hemograma completo, glicemia em jejum, coagulograma, radiografias e tomografia</b>. A medicação de rotina é curta: <b>antibiótico profilático em dose única</b>, <b>corticoide pré-operatório</b>, analgésico e <b>clorexidina</b>.</div>

  <section class="sec sig">
    <h3>🔤 Siglas deste tema</h3>
    <dl class="sym">
      <dt>ASA</dt><dd>Classificação do estado físico (I saudável … IV doença sistêmica grave com risco de vida).</dd>
      <dt>HbA1c</dt><dd>Hemoglobina glicada: média da glicemia dos últimos ~3 meses.</dd>
      <dt>TP / RNI</dt><dd>Tempo de protrombina e sua razão normalizada (INR); avalia a via extrínseca e o efeito da varfarina.</dd>
      <dt>TTPa</dt><dd>Tempo de tromboplastina parcial ativada (via intrínseca; heparina).</dd>
      <dt>TCFC</dt><dd>Tomografia computadorizada de feixe cônico (<i>cone beam</i>).</dd>
      <dt>VO</dt><dd>Via oral.</dd>
    </dl>
  </section>

  <section class="sec">
    <h3><span class="n">1</span> Exame do paciente: roteiro da triagem</h3>
    <div class="chain"><span>Queixa e expectativa</span><span>Anamnese</span><span>Exame extra e intraoral</span><span>Moldagem de estudo + articulador</span><span>Exames complementares</span><span>Plano</span></div>
    <div class="grid2">
      <div class="box"><b>Anamnese</b><ul>
        <li>Doenças: cardiovasculares, diabetes, osteoporose, coagulopatias, câncer/radioterapia.</li>
        <li><b>Medicamentos</b>: anticoagulantes/antiagregantes, <b>bisfosfonatos e denosumabe</b>, corticoides, imunossupressores.</li>
        <li>Alergias (penicilina, dipirona, AINEs, látex).</li>
        <li>Hábitos: <b>tabagismo</b>, etilismo, <b>bruxismo</b>.</li>
      </ul></div>
      <div class="box"><b>Exame clínico</b><ul>
        <li><b>Espaço protético</b> mesiodistal e interoclusal (vertical).</li>
        <li>Rebordo: altura e espessura à palpação, mucosa queratinizada, freios.</li>
        <li>Periodonto e cáries dos remanescentes (doença ativa deve ser tratada <b>antes</b>).</li>
        <li>Oclusão, guias, ATM, abertura bucal, linha do sorriso, biotipo gengival.</li>
      </ul></div>
    </div>
  </section>

  <section class="sec">
    <h3><span class="n">2</span> Exames complementares (o que pedir e como ler)</h3>
    <table class="t sm"><thead><tr><th>Exame</th><th>Para quê</th><th>Referência didática</th></tr></thead><tbody>
      <tr><td><b>Hemograma completo</b></td><td>Anemia, infecção, leucemia, <b>plaquetas</b></td><td>Plaquetas 150–450 mil/mm³; &lt; 50 mil: não operar</td></tr>
      <tr><td><b>Glicemia em jejum</b></td><td>Diabetes (cicatrização, infecção)</td><td>&lt; 100 normal · 100–125 pré-diabetes · ≥ 126 mg/dL diabetes</td></tr>
      <tr><td>HbA1c (complementar)</td><td>Controle glicêmico</td><td>&lt; 5,7% normal · ≥ 6,5% diabetes · controle bom ~&lt; 7%</td></tr>
      <tr><td><b>Coagulograma</b></td><td>TP/RNI, TTPa, tempo de sangramento</td><td>RNI normal ~1; anticoagulado até ~3,0–3,5 com hemostasia local (com o médico)</td></tr>
      <tr><td><b>Radiografias</b></td><td>Periapical (detalhe), panorâmica (visão geral)</td><td>Panorâmica <b>distorce</b> e não mostra espessura</td></tr>
      <tr><td><b>Tomografia (TCFC)</b></td><td>Altura, <b>espessura</b>, estruturas nobres, densidade</td><td>Padrão para planejar implantes</td></tr>
    </tbody></table>
    <div class="trap"><b>Atenção:</b> nunca mande o paciente suspender anticoagulante ou antiagregante “por conta própria”: o risco trombótico costuma ser maior que o de sangramento. Converse com o médico e use hemostasia local (sutura, esponja de colágeno, ácido tranexâmico).</div>
  </section>

  <section class="sec">
    <h3><span class="n">3</span> Terapêutica medicamentosa em implantodontia</h3>
    <div class="grid2">
      <div class="box"><b class="c1">Antibiótico profilático</b><br><b>Amoxicilina 2 g VO, 1 hora antes</b> (dose única) — reduz a falha precoce de implantes (revisão Cochrane).<br>Alérgicos à penicilina: <b>clindamicina 600 mg</b> (ou azitromicina 500 mg) 1 h antes.<br><span class="muted">Antibiótico pós-operatório só em casos específicos (enxertos extensos, cirurgia longa, infecção).</span></div>
      <div class="box"><b class="c2">Anti-inflamatório (analgesia preventiva)</b><br><b>Dexametasona 4–8 mg VO, 1 hora antes</b> (dose única) — corticoide, reduz edema e dor e não interfere na agregação plaquetária.<br><span class="muted">AINE pós-operatório por curto período só se a dor persistir.</span></div>
      <div class="box"><b class="c3">Analgésico</b><br><b>Dipirona 500 mg–1 g</b> a cada 4–6 h por 24–48 h (alternativa: paracetamol 750 mg a cada 6 h).</div>
      <div class="box"><b class="c4">Antissepsia</b><br>Bochecho de <b>clorexidina 0,12%</b> por 1 min antes; <b>clorexidina 2%</b> na pele perioral. Pós-operatório: clorexidina 0,12% 2×/dia por ~7 dias.</div>
    </div>
    <p><b>Pacientes ansiosos:</b> sedação mínima por via oral (benzodiazepínico, ex.: midazolam 7,5 mg ou alprazolam 0,5 mg ~30–45 min antes), sempre com acompanhante.</p>
    <div class="extra"><b>Doses de adulto saudável, como aparecem nos protocolos de ensino (ex.: Andrade, <i>Terapêutica medicamentosa em Odontologia</i>).</b> A prescrição real considera alergias, interações, gestação, função renal/hepática e o protocolo da clínica.</div>
  </section>

  <section class="sec">
    <h3><span class="n">4</span> Orientações pós-operatórias</h3>
    <ul>
      <li><b>Compressa fria</b> nas primeiras 24–48 h (intermitente); cabeça elevada ao deitar.</li>
      <li>Dieta líquida/pastosa e fria nos primeiros dias; não mastigar sobre a área.</li>
      <li>Não bochechar com força nem cuspir nas primeiras 24 h; <b>não fumar</b>.</li>
      <li>Prótese removível sobre a região só <b>aliviada/reembasada</b> (pressão sobre o implante = micromovimento).</li>
      <li>Remoção de sutura em ~<b>7–10 dias</b>; controle pós-operatório.</li>
    </ul>
  </section>

  <section class="sec">
    <h3><span class="n">5</span> Requisição de trabalhos protéticos ao laboratório</h3>
    <p>É um documento: precisa ser <b>completo e legível</b> para o técnico não ter que adivinhar.</p>
    <ul>
      <li>Identificação: paciente, cirurgião-dentista (CRO), datas e <b>prazo</b>.</li>
      <li>Tipo de trabalho: provisório, coroa, ponte, protocolo, overdenture; etapa (prova de estrutura, cerâmica, acabamento).</li>
      <li><b>Sistema do implante</b>: marca, <b>conexão</b> (HE/HI/CM), <b>plataforma</b>, componente/pilar escolhido.</li>
      <li>Cimentada ou parafusada; material (metalocerâmica, zircônia, resina); <b>cor</b> (escala) e características.</li>
      <li>O que vai junto: modelo de trabalho com análogos e gengiva artificial, antagonista, registro oclusal, componentes, montagem em articulador.</li>
    </ul>
  </section>`,
  pegadinhas: [
    "Exames pedidos na triagem da disciplina: hemograma completo, glicemia em jejum, coagulograma, radiografias e tomografia.",
    "Glicemia em jejum ≥ 126 mg/dL = diabetes; 100–125 = pré-diabetes.",
    "Profilaxia: amoxicilina 2 g UMA hora antes, dose única (alérgico: clindamicina 600 mg).",
    "Dexametasona pré-operatória é corticoide (dose única), não AINE.",
    "Não suspender anticoagulante sem o médico; usar hemostasia local.",
    "Panorâmica não mostra a espessura (V-L) do rebordo e distorce medidas: tomografia para planejar.",
    "A requisição ao laboratório deve informar marca, conexão e plataforma do implante."
  ],
  cards: [
    ["Exames da triagem (cronograma)", "Hemograma completo, glicemia em jejum, coagulograma, radiografias e tomografias."],
    ["Glicemia em jejum: valores", "< 100 normal; 100–125 pré-diabetes; ≥ 126 mg/dL diabetes."],
    ["HbA1c: valores", "< 5,7% normal; 5,7–6,4% pré-diabetes; ≥ 6,5% diabetes."],
    ["Profilaxia antibiótica em implantes", "Amoxicilina 2 g VO 1 h antes (dose única)."],
    ["Alérgico à penicilina", "Clindamicina 600 mg VO 1 h antes (ou azitromicina 500 mg)."],
    ["Corticoide pré-operatório", "Dexametasona 4–8 mg VO, 1 h antes, dose única."],
    ["Analgésico pós-operatório", "Dipirona 500 mg–1 g de 4/4 a 6/6 h por 24–48 h (ou paracetamol 750 mg)."],
    ["Antissepsia", "Clorexidina 0,12% intraoral (bochecho 1 min) e 2% extraoral."],
    ["RNI em anticoagulado", "Cirurgia menor geralmente possível até ~3,0–3,5 com hemostasia local, após contato com o médico."],
    ["Plaquetas < 50.000", "Não operar eletivamente (risco de sangramento)."],
    ["Remoção de sutura", "7 a 10 dias."],
    ["Requisição ao laboratório deve ter…", "Dados, prazo, tipo de trabalho, marca/conexão/plataforma, componente, material, cor e materiais enviados."]
  ]
},
/* ============================================================ TEMA 4 */
{
  id: "Tema 4",
  cor: "#fbbf24",
  titulo: "Imaginologia e planejamento",
  cap: "Aulas 16/03 e 27/04 · Módulo 3",
  tema: "Planejamento reverso, articulador, radiografias e tomografia, densidade óssea, estruturas nobres, distâncias, posição 3D e número de implantes",
  lab: "espaco",
  resumo: `
  <div class="tldr"><b>A ideia central:</b> o implante é colocado onde a <b>prótese</b> precisa dele, não onde “sobra osso” — é o <b>planejamento reverso</b> (do dente para o osso). Usa-se modelo montado em <b>articulador</b>, enceramento e <b>tomografia</b> para medir altura, espessura e densidade, respeitando as distâncias de segurança: <b>1,5 mm</b> do dente, <b>3 mm</b> entre implantes, <b>2 mm</b> do canal mandibular e osso suficiente ao redor.</div>

  <section class="sec sig">
    <h3>🔤 Siglas deste tema</h3>
    <dl class="sym">
      <dt>TCFC</dt><dd>Tomografia de feixe cônico; arquivo <b>DICOM</b>.</dd>
      <dt>HU</dt><dd>Unidades Hounsfield (densidade na TC médica).</dd>
      <dt>NAI</dt><dd>Nervo alveolar inferior (dentro do canal mandibular).</dd>
      <dt>V-L / V-P</dt><dd>Vestibulolingual / vestibulopalatina (espessura do rebordo).</dd>
      <dt>ASA (articulador)</dt><dd>Articulador semiajustável (não confundir com a classificação ASA de risco).</dd>
      <dt>A-P</dt><dd>Distância anteroposterior entre implantes (usada no cantilever, Tema 9).</dd>
    </dl>
  </section>

  <section class="sec">
    <h3><span class="n">1</span> Planejamento cirúrgico-protético (reverso)</h3>
    <div class="chain"><span>Modelos de estudo</span><span>Montagem em articulador</span><span>Enceramento / dentes virtuais</span><span>Guia tomográfico</span><span>TCFC</span><span>Guia cirúrgico</span></div>
    <ul>
      <li><b>Montagem em articulador semiajustável</b> com arco facial e registro interoclusal: mostra o <b>espaço interoclusal</b>, plano oclusal, curvas e a relação entre arcos — informações que a boca sozinha não dá.</li>
      <li><b>Enceramento diagnóstico</b>: mostra onde o dente final ficará; vira guia tomográfico (com marcadores radiopacos) e depois <b>guia cirúrgico</b>.</li>
      <li>Espaço interoclusal mínimo de referência: ~<b>7 mm</b> para coroa unitária e bem mais para protocolo (~12–15 mm).</li>
    </ul>
  </section>

  <section class="sec">
    <h3><span class="n">2</span> Imaginologia</h3>
    <table class="t sm"><thead><tr><th>Exame</th><th>Vantagem</th><th>Limitação</th></tr></thead><tbody>
      <tr><td><b>Periapical</b></td><td>Detalhe, baixa dose; controle pós-operatório e do nível ósseo; confirmar assentamento de componentes</td><td>Área pequena; 2D</td></tr>
      <tr><td><b>Panorâmica</b></td><td>Visão geral dos arcos, seio, canal, dentes</td><td><b>Distorção/ampliação</b> variável; <b>não mostra espessura</b></td></tr>
      <tr class="hl"><td><b>TCFC</b></td><td>3D: altura, <b>espessura</b>, cortes transversais (parassagitais), canal, seio, concavidades</td><td>Dose maior que RX; artefatos de metal; “HU” não calibrados</td></tr>
    </tbody></table>
    <div class="extra"><b>Módulo 3 (I-CAT Vision):</b> software gratuito para abrir o arquivo DICOM e fazer medições: espessura e altura óssea, distância a estruturas nobres, densidade e reconstrução panorâmica/transversal.</div>
    <div class="figslot" data-fig="tc-planejamento"></div>
  </section>

  <section class="sec">
    <h3><span class="n">3</span> Qualidade e quantidade óssea</h3>
    <div class="grid2">
      <div class="box"><b>Lekholm & Zarb (1985) — qualidade</b><ul>
        <li><b>Tipo 1</b>: osso cortical homogêneo.</li>
        <li><b>Tipo 2</b>: cortical espessa + trabecular denso.</li>
        <li><b>Tipo 3</b>: cortical fina + trabecular denso.</li>
        <li><b>Tipo 4</b>: cortical fina + trabecular de baixa densidade.</li>
      </ul><b>Quantidade (forma)</b>: A (rebordo preservado) → E (reabsorção extrema do osso basal).</div>
      <div class="box"><b>Misch — densidade (HU na TC)</b><ul>
        <li><b>D1</b> &gt; 1250 — mandíbula anterior (“carvalho”)</li>
        <li><b>D2</b> 850–1250 — mandíbula ant./post. (“pinho”)</li>
        <li><b>D3</b> 350–850 — maxila e mandíbula posterior (“balsa”)</li>
        <li><b>D4</b> 150–350 — maxila posterior (“isopor”)</li>
        <li><b>D5</b> &lt; 150 — osso imaturo</li>
      </ul></div>
    </div>
    <p><b>Implicação:</b> osso <b>D1</b> = risco de superaquecimento (usar macho de rosca e muita irrigação). Osso <b>D4</b> = pouca estabilidade (subinstrumentar, implante cônico, esperar mais para carregar).</p>
    <div class="figslot" data-fig="art-lekholm-zarb"></div>
  </section>

  <section class="sec">
    <h3><span class="n">4</span> Estruturas anatômicas nobres e distâncias</h3>
    <div class="figslot" data-fig="dist"></div>
    <div class="grid2">
      <div class="box"><b>Mandíbula</b><ul>
        <li><b>Canal mandibular (NAI)</b>: manter ~<b>2 mm</b> de margem.</li>
        <li><b>Forame mentual</b> (entre/abaixo dos pré-molares): ~2 mm; atenção à <b>alça anterior</b> do nervo, que pode passar mesialmente ao forame.</li>
        <li><b>Fossa submandibular</b> (concavidade lingual posterior) e região anterior lingual: perfuração lingual → <b>hemorragia</b> de assoalho (artérias sublingual/submentual).</li>
      </ul></div>
      <div class="box"><b>Maxila</b><ul>
        <li><b>Seio maxilar</b> na região posterior: altura insuficiente → levantamento de seio (técnica traumática com osteótomos ou janela lateral).</li>
        <li><b>Fossa nasal</b> e <b>canal incisivo</b> (nasopalatino) na região anterior.</li>
        <li>Tábua vestibular fina na região estética.</li>
      </ul></div>
    </div>
    <table class="t sm"><thead><tr><th>Regra</th><th>Distância</th><th>Por quê</th></tr></thead><tbody>
      <tr><td>Implante ↔ dente</td><td><b>≥ 1,5 mm</b></td><td>Preserva o osso interproximal e a papila</td></tr>
      <tr><td>Implante ↔ implante</td><td><b>≥ 3 mm</b></td><td>Evita perda da crista entre eles (Tarnow, 2000)</td></tr>
      <tr><td>Osso ao redor do implante</td><td>≥ 1 mm por lado; idealmente <b>2 mm na vestibular</b></td><td>Estabilidade da tábua e dos tecidos moles</td></tr>
      <tr><td>Ápice ↔ canal mandibular</td><td>~<b>2 mm</b></td><td>Margem para erro de medida e de fresagem</td></tr>
    </tbody></table>
    <div class="ex"><b>Conta rápida:</b> cada implante “consome” <b>Ø + 3 mm</b> do espaço (1,5 de cada lado). Unitário Ø 4 → precisa de <b>7 mm</b>. Dois implantes Ø 4 → 2 × 7 = <b>14 mm</b> (1,5 + 4 + 3 + 4 + 1,5). Espessura óssea mínima ≈ Ø + 2 mm.</div>
  </section>

  <section class="sec">
    <h3><span class="n">5</span> Posição tridimensional e número de implantes</h3>
    <div class="grid3">
      <div class="box"><b>Mesiodistal</b><br>≥ 1,5 mm dos dentes; centrado no espaço da futura coroa.</div>
      <div class="box"><b>Vestibulolingual</b><br>Ligeiramente palatino/lingual à emergência ideal, preservando ~2 mm de osso vestibular; eixo saindo pelo <b>cíngulo</b> (anterior) ou pela <b>fossa central</b> (posterior) para permitir prótese parafusada.</div>
      <div class="box"><b>Apicocoronal</b><br>Plataforma ~3 mm apical à margem gengival planejada (~1 mm apical à junção cemento-esmalte dos vizinhos) na região estética.</div>
    </div>
    <ul>
      <li><b>Papila</b>: entre dentes, se a distância do ponto de contato à crista óssea for <b>≤ 5 mm</b>, a papila está presente em quase 100% dos casos (Tarnow, 1992). Entre dois implantes a papila é mais baixa (~3–3,5 mm).</li>
      <li><b>Overdenture mandibular</b>: <b>2 implantes</b> (consenso de McGill, 2002: padrão mínimo para o edêntulo inferior). Overdenture maxilar: em geral 4.</li>
      <li><b>Protocolo mandibular</b>: 4–6 implantes entre os forames mentuais (All-on-4 inclina os distais para aumentar a distância A-P). Maxila: em geral 4–6+.</li>
      <li><b>Molar</b> (~10–12 mm): 1 implante largo costuma ser a escolha; dois implantes exigem ≥ ~13–14 mm.</li>
    </ul>
    <h4>Guia cirúrgico</h4>
    <p><b>Convencional</b> (placa de acrílico sobre o enceramento, perfurada) ou <b>prototipado</b> (desenhado no software e impresso — cirurgia guiada). Pode ser dentossuportado, mucossuportado ou ossossuportado.</p>
  </section>`,
  pegadinhas: [
    "Planejamento reverso: a prótese define a posição do implante, não o osso disponível.",
    "Implante–dente 1,5 mm; implante–implante 3 mm (não o contrário).",
    "Panorâmica não mede espessura óssea; para isso, tomografia (cortes transversais).",
    "D1 = risco de superaquecimento; D4 = risco de falta de estabilidade primária.",
    "Maxila posterior costuma ser D3/D4; mandíbula anterior, D1/D2.",
    "A alça anterior do nervo mentual pode estar mesial ao forame: margem de segurança.",
    "Overdenture inferior: 2 implantes é o padrão mínimo (McGill).",
    "“HU” da tomografia de feixe cônico não é calibrado como na TC médica."
  ],
  cards: [
    ["Planejamento reverso", "Planejar a prótese primeiro (enceramento) e posicionar o implante a partir dela."],
    ["Por que montar em articulador?", "Avaliar espaço interoclusal, plano oclusal e relação entre arcos."],
    ["Distância implante–dente", "≥ 1,5 mm."],
    ["Distância implante–implante", "≥ 3 mm."],
    ["Margem até o canal mandibular", "~2 mm."],
    ["Espaço mínimo para 1 implante Ø 4 mm", "7 mm (1,5 + 4 + 1,5)."],
    ["Misch D1 / D4 (HU)", "D1 > 1250 HU (mandíbula anterior); D4 150–350 HU (maxila posterior)."],
    ["Lekholm & Zarb tipo 4", "Cortical fina com trabecular de baixa densidade."],
    ["Regra da papila (Tarnow 1992)", "Ponto de contato a ≤ 5 mm da crista óssea → papila presente em ~98–100%."],
    ["Overdenture mandibular (McGill)", "2 implantes como padrão mínimo."],
    ["Exame padrão para planejar implantes", "Tomografia computadorizada de feixe cônico (TCFC)."],
    ["Perfuração lingual na mandíbula anterior", "Risco de hemorragia do assoalho (artéria sublingual/submentual) e obstrução de via aérea."]
  ]
},
/* ============================================================ TEMA 5 */
{
  id: "Tema 5",
  cor: "#a78bfa",
  titulo: "Ferramentas digitais",
  cap: "Aulas 16/03, 30/03 e 27/04 · Hands-on",
  tema: "Scanner intraoral, DICOM e STL, planejamento virtual, guia cirúrgico, manufatura aditiva e subtrativa",
  lab: "digital",
  resumo: `
  <div class="tldr"><b>A ideia central:</b> no fluxo digital juntamos <b>dois arquivos</b> — a tomografia (<b>DICOM</b>: o osso por dentro) e o escaneamento (<b>STL</b>: dentes e gengiva por fora). No software planejamos o dente virtual, posicionamos o implante e desenhamos um <b>guia cirúrgico</b>, que é <b>impresso</b> (manufatura aditiva). Coroas e pilares costumam ser <b>fresados</b> (manufatura subtrativa).</div>

  <section class="sec sig">
    <h3>🔤 Siglas deste tema</h3>
    <dl class="sym">
      <dt>DICOM</dt><dd>Formato de imagem médica (tomografia): volume em <b>voxels</b>.</dd>
      <dt>STL</dt><dd>Malha de <b>triângulos</b> que descreve uma superfície (escaneamento, modelos, guias).</dd>
      <dt>CAD / CAM</dt><dd>Desenho assistido por computador / manufatura assistida por computador.</dd>
      <dt>SLA / DLP</dt><dd>Tipos de impressão 3D em resina (laser / projetor).</dd>
      <dt>Scan body</dt><dd>Marcador parafusado no implante para o scanner registrar sua posição.</dd>
    </dl>
  </section>

  <section class="sec">
    <h3><span class="n">1</span> Scanner intraoral</h3>
    <div class="pc">
      <div class="pro"><b>Vantagens</b><ul><li>Conforto (sem moldeira e material de moldagem)</li><li>Arquivo enviado na hora ao laboratório; pode repetir uma área só</li><li>Visualização e comunicação com o paciente</li><li>Sem distorção de gesso e moldes</li></ul></div>
      <div class="con"><b>Limitações</b><ul><li>Erro acumula em arcos totais/edêntulos extensos (“costura” das imagens)</li><li>Sangue, saliva e margens subgengivais atrapalham</li><li>Custo e curva de aprendizado</li></ul></div>
    </div>
    <p>Para implantes usa-se o <b>scan body</b>: o software reconhece seu formato e posiciona o implante virtual (biblioteca do sistema). O modelo é impresso com um <b>análogo digital</b>.</p>
    <div class="figslot" data-fig="scanner-intraoral"></div>
  </section>

  <section class="sec">
    <h3><span class="n">2</span> Planejamento virtual e cirurgia guiada</h3>
    <div class="chain"><span>TCFC (DICOM)</span><span>Escaneamento (STL)</span><span>Sobreposição</span><span>Dente virtual</span><span>Implante</span><span>Guia (STL)</span><span>Impressão</span><span>Cirurgia guiada</span></div>
    <ul>
      <li><b>Softwares</b> citados no cronograma: <b>I-CAT Vision</b> (visualizar e medir a tomografia), <b>Blue Sky Plan</b> (planejamento de implantes e guias) e <b>exocad</b> (CAD protético). Há vários outros comerciais.</li>
      <li>A sobreposição é feita por <b>pontos coincidentes</b> (dentes) entre STL e DICOM. Em edêntulos usa-se <b>dupla tomografia</b> (prótese com marcadores radiopacos).</li>
      <li>Traça-se o <b>canal mandibular</b>, escolhe-se o implante na biblioteca e verifica-se a distância às estruturas.</li>
      <li><b>Guia</b>: dentossuportado (mais preciso), mucossuportado ou ossossuportado; recebe <b>anilhas</b> metálicas por onde passam as brocas do kit guiado.</li>
      <li>Cirurgia <b>totalmente guiada</b> (todas as brocas e o implante pelo guia) × <b>parcialmente guiada</b> (só a broca piloto).</li>
      <li><b>Sem retalho (flapless)</b>: menos dor e edema, mas sem visão direta do osso e exige mucosa queratinizada.</li>
    </ul>
    <div class="trap"><b>Precisão não é perfeita:</b> revisões mostram desvios médios em torno de 1 mm na entrada, ~1,5 mm no ápice e alguns graus de angulação. Por isso a margem de segurança de ~2 mm das estruturas nobres continua valendo na cirurgia guiada.</div>
    <div class="figslot" data-fig="art-guia-cirurgico"></div>
  </section>

  <section class="sec">
    <h3><span class="n">3</span> Manufatura aditiva × subtrativa</h3>
    <div class="grid2">
      <div class="box"><b class="c2">Aditiva (impressão 3D)</b><br>Constrói <b>camada por camada</b>: estereolitografia (laser), DLP, LCD; sinterização a laser para metais.<br><b>Usos:</b> guias cirúrgicos, modelos, moldeiras individuais, provisórios, padrões para fundição.<br><b>+</b> pouco desperdício, formas complexas.</div>
      <div class="box"><b class="c4">Subtrativa (fresagem/usinagem)</b><br><b>Remove</b> material de um bloco ou disco.<br><b>Usos:</b> coroas de zircônia e dissilicato, PMMA, pilares personalizados, barras de titânio/Co-Cr.<br><b>−</b> desperdício, desgaste das fresas, limite pelo diâmetro da fresa.</div>
    </div>
  </section>`,
  pegadinhas: [
    "DICOM é a tomografia (volume); STL é a superfície escaneada (malha de triângulos).",
    "Guia impresso = manufatura ADITIVA; coroa fresada = SUBTRATIVA.",
    "Cirurgia guiada tem erro (≈ 1 mm na entrada, mais no ápice): mantenha margem de segurança.",
    "Scan body é o equivalente digital do transferente.",
    "Guia dentossuportado é mais preciso que o mucossuportado.",
    "Scanner intraoral acumula erro em arcos totais extensos."
  ],
  cards: [
    ["DICOM", "Formato da tomografia: volume em voxels (osso, canal, seio)."],
    ["STL", "Malha triangulada de superfície (escaneamento, modelos, guias)."],
    ["Como se juntam DICOM e STL?", "Sobreposição por pontos coincidentes (dentes) no software."],
    ["Scan body", "Marcador parafusado no implante para o scanner localizar sua posição."],
    ["Manufatura aditiva", "Impressão 3D camada por camada (guias, modelos, provisórios)."],
    ["Manufatura subtrativa", "Fresagem de blocos/discos (zircônia, PMMA, pilares, barras)."],
    ["Guia mais preciso", "Dentossuportado."],
    ["Cirurgia flapless: limitação", "Sem visão direta do osso; exige mucosa queratinizada e bom planejamento."],
    ["Função do I-CAT Vision (Módulo 3)", "Abrir o DICOM e medir altura, espessura, densidade e distância a estruturas nobres."],
    ["Erro médio da cirurgia guiada", "~1 mm na entrada, ~1,5 mm no ápice, alguns graus de angulação."]
  ]
}
];
