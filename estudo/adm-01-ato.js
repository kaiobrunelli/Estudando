/* Direito Administrativo · Tópico 01 — Ato administrativo.
   Fonte: Estratégia Concursos, Aula 05 (PDF simplificado) — teoria, esquemas e questões comentadas.
   bl(texto, lateral) = um bloco com a coluna de texto e a coluna lateral. */
(function () {
  const bl = (tx, la = "") => `<div class="bl"><div class="tx">${tx}</div><aside class="la">${la}</aside></div>`;
  const larg = (html) => `<div class="largo">${html}</div>`;
  const sec = (n, t) => `<h2 id="s${n.replace(".", "-")}"><span class="n">${n}</span>${t}</h2>`;
  const lei = (t) => `<p class="lref">${t}</p>`;
  const np = (t) => `<p class="np"><b>NA PROVA</b>${t}</p>`;
  const rem = (t) => `<p class="rem">${t}</p>`;
  const { caiu, pega, memo } = EST;

  EST.topico({
    materia: "administrativo",
    id: "ato-administrativo",
    numero: "01",
    edital: { disc: "adm", itens: "3 · Ato administrativo" },
    titulo: "Ato administrativo",
    subtitulo: "Conceito, atributos, elementos, vícios, espécies, extinção e convalidação",
    lead: "A manifestação unilateral da Administração que produz efeitos jurídicos imediatos — e tudo o que a banca extrai dela: atributos, elementos, vícios, espécies e as formas de desfazê-la ou salvá-la.",
    secoes: [
      ["1.1", "Conceito e fato administrativo"],
      ["1.2", "Atributos (PATI)"],
      ["1.3", "Elementos (CoFiFoMOb)"],
      ["1.4", "Competência, delegação e avocação"],
      ["1.5", "Finalidade e forma"],
      ["1.6", "Motivo, motivação e objeto"],
      ["1.7", "Vícios dos elementos"],
      ["1.8", "Mérito e classificações"],
      ["1.9", "Espécies"],
      ["1.10", "Extinção: anulação e revogação"],
      ["1.11", "Convalidação"],
    ],
    base: ["Lei 9.784/1999, arts. 11 a 15, 50, 53 a 55", "Súmulas 346 e 473 do STF", "Súmula 633 do STJ", "Lei 4.717/1965, art. 2º"],
    // "Para fixar": frase-resumo + palavras-chave no fim de cada seção
    fixas: {
      "1.1": ["Ato administrativo é <b>declaração</b> do Estado com <b>efeito jurídico imediato</b>, sob regime público e controle judicial; <b>atos da administração</b> é o gênero maior; <b>fato</b> é atividade material; e o <b>silêncio</b> só vale se a lei disser.",
        ["declaração","efeito imediato","gênero × espécie","fato = material","silêncio só com lei"]],
      "1.2": ["<b>PATI</b>: só a <b>presunção</b> acompanha todo ato (relativa, inverte o ônus); <b>autoexecutoriedade</b> depende de lei ou urgência; <b>tipicidade</b> só nos unilaterais; <b>imperatividade</b> só quando impõe obrigação.",
        ["PATI","presunção relativa","lei ou urgência","multa não se autoexecuta","exigibilidade = indireta"]],
      "1.3": ["<b>CoFiFoMOb</b>: competência, finalidade e forma são <b>sempre vinculadas</b>; motivo e objeto guardam o <b>mérito</b> do ato discricionário.",
        ["CoFiFoMOb","Lei 4.717, art. 2º","3 vinculados","mérito = motivo + objeto"]],
      "1.4": ["Competência vem da <b>lei</b> e é <b>irrenunciável</b>; <b>delegar é regra</b> (sem hierarquia), <b>avocar é exceção</b> (com hierarquia e temporária); nunca se delega <b>CE-NO-RA</b>.",
        ["poder-dever","delegação = regra","avocação = exceção","CE-NO-RA"]],
      "1.5": ["<b>Finalidade</b> é o interesse público geral e o <b>fim específico</b> da lei — fugir dele é <b>desvio</b>; <b>forma</b> é como o ato aparece, e a falta de <b>motivação obrigatória</b> é vício de forma.",
        ["finalidade geral e específica","impessoalidade","forma vinculada","informalismo moderado"]],
      "1.6": ["<b>Motivo</b> é o fato + o direito que levam ao ato; <b>motivação</b> é escrevê-lo (art. 50); quem motiva fica preso aos <b>motivos determinantes</b>; <b>objeto</b> é o efeito imediato.",
        ["motivo ≠ motivação","art. 50 da Lei 9.784","motivos determinantes","motivação aliunde"]],
      "1.7": ["<b>Excesso</b> (competência) + <b>desvio</b> (finalidade) = abuso de poder; <b>função de fato</b> vale para terceiro de boa-fé; <b>usurpação</b> gera ato inexistente; motivo, objeto e finalidade viciados <b>não se salvam</b>.",
        ["excesso × desvio","abuso de poder","função de fato","usurpação = inexistente"]],
      "1.8": ["<b>Mérito</b> = conveniência e oportunidade, só no ato discricionário; o Judiciário controla a <b>legalidade</b> de todos, mas não troca o mérito. Complexo = <b>um ato</b>, vários órgãos; composto = <b>dois atos</b>.",
        ["mérito","controle de legalidade","complexo × composto","perfeito · eficaz · exaurido"]],
      "1.9": ["Cinco espécies: <b>normativos</b>, <b>ordinatórios</b>, <b>negociais</b>, <b>enunciativos</b> (CAPA) e <b>punitivos</b>. <b>Licença</b> é vinculada e definitiva; <b>autorização</b> e <b>permissão</b> são discricionárias e precárias.",
        ["CAPA","licença = vinculada","autorização = particular","permissão = coletivo"]],
      "1.10": ["<b>Anula</b>-se o ilegal (<i>ex tunc</i>, Administração ou Judiciário, <b>5 anos</b> se favorável e sem má-fé); <b>revoga</b>-se o inconveniente (<i>ex nunc</i>, só a Administração, respeitando o direito adquirido).",
        ["anulação ex tunc","revogação ex nunc","Súmula 473","art. 54: 5 anos","cassação · caducidade"]],
      "1.11": ["Convalidar exige <b>FoCo</b> — forma não essencial e competência não exclusiva —, sem lesar o <b>interesse público</b> nem <b>terceiros</b>; os efeitos <b>retroagem</b> (<i>ex tunc</i>).",
        ["FoCo","ex tunc","ratificação","conversão no objeto plúrimo"]],
    },

    corpo: () => [
      /* ------------------------------------------------------------ 1.1 */
      bl(`${sec("1.1", "Conceito e fato administrativo")}
        <p>Ato administrativo é a <mark>declaração do Estado, ou de quem o represente, que produz efeitos jurídicos imediatos</mark>, com observância da lei, sob <b>regime jurídico de direito público</b> e sujeita a controle pelo Poder Judiciário. Não é exclusivo do Executivo: o Legislativo e o Judiciário praticam atos administrativos quando exercem função administrativa, e também os particulares que atuam por delegação (concessionárias, por exemplo).</p>
        <p><b>Atos da administração</b> é o gênero, mais amplo: abrange os atos administrativos, os atos de direito privado praticados pelo poder público, os atos políticos, os atos normativos e os atos materiais. Todo ato administrativo é ato da administração; nem todo ato da administração é ato administrativo.</p>`,
        `<p class="espaco"></p>${np("A banca inverte os conceitos: diz que “ato administrativo” é mais amplo que “ato da administração”. É o contrário.")}`),
      bl(caiu({ fonte: "TCE-PE · 2017", enunciado: "A expressão ato administrativo, por incluir não só os atos praticados no exercício da função administrativa, mas também os atos de direito privado praticados pelo poder público, tem sentido mais amplo que a expressão ato da administração.", resposta: false,
        comentario: "Houve inversão. Atos da administração é o gênero (inclui atos de direito privado, políticos, materiais…); ato administrativo é uma das espécies." })),
      bl(`<h3>Fato administrativo</h3>
        <p>O fato administrativo é a <b>atividade material</b> no exercício da função administrativa, que busca efeitos de ordem prática: a apreensão de mercadorias, a execução concreta da desapropriação, a demolição, a pavimentação de uma rua. Também se chamam assim os acontecimentos que independem da vontade humana e produzem efeitos no direito administrativo — a <b>morte de um servidor</b> gera a vacância do cargo, mas não é ato.</p>
        <h3>Silêncio administrativo</h3>
        <p>O silêncio <mark>não é ato administrativo</mark>: é fato, porque não há manifestação de vontade. Só produz efeito (deferimento ou indeferimento tácito) quando a <b>lei</b> assim dispuser. Se a lei nada diz, vencido o prazo — ou um prazo razoável — o particular pode ir ao Judiciário: no <b>ato vinculado</b>, o juiz determina a decisão prevista em lei; no <b>ato discricionário</b>, o juiz fixa prazo para a Administração decidir, motivadamente, sob pena de responsabilidade. O juiz não substitui a Administração no mérito.</p>`,
        `<p class="espaco"></p>${rem("Atos políticos e de governo: fora do conceito estrito de ato administrativo.")}${np("“O silêncio da Administração implica, necessariamente, deferimento” — errado: depende de previsão legal.")}`),
      bl(caiu({ fonte: "Alese · 2018", enunciado: "Constituem exemplos de fatos administrativos a apreensão de mercadorias, a desapropriação de bens privados e a requisição de serviços ou bens privados.", resposta: true,
        comentario: "Fato administrativo = atividade material, a execução concreta de uma decisão (a apreensão em si, a execução da desapropriação, a utilização do bem requisitado). Atenção: a depender do contexto, “desapropriação” pode significar o ato que a decreta." })),

      /* ------------------------------------------------------------ 1.2 */
      bl(`${sec("1.2", "Atributos (PATI)")}
        <p>Atributos são as <b>prerrogativas</b> que distinguem o ato administrativo dos atos privados e decorrem da supremacia do interesse público. São quatro, no mnemônico <b>PATI</b>. Atenção à diferença: só a <mark>presunção de legitimidade acompanha todos os atos</mark>; os demais aparecem apenas nos atos que os comportam.</p>`,
        `${lei("Doutrina: Di Pietro, Bandeira de Mello, Carvalho Filho")}`),
      larg(`<div class="pati">
        <div><span class="ini">P</span><h5>Presunção de legitimidade e veracidade</h5>
          <p>Legitimidade: presume-se que o ato está conforme a lei. Veracidade: presumem-se verdadeiros os fatos alegados pela Administração.</p>
          <p>Relativa (<i>iuris tantum</i>): admite prova em contrário e <b>inverte o ônus da prova</b>.</p>
          <p class="rodape-k todo">ACOMPANHA TODO ATO</p></div>
        <div><span class="ini">A</span><h5>Autoexecutoriedade</h5>
          <p>A Administração executa a própria decisão, <b>sem ordem judicial</b>, até com uso da força.</p>
          <p>Só quando a lei prevê ou em <b>urgência</b>. A cobrança forçada de multa não tem: exige ação judicial.</p>
          <p class="rodape-k alguns">SÓ NOS ATOS QUE A COMPORTAM</p></div>
        <div><span class="ini">T</span><h5>Tipicidade</h5>
          <p>Cada ato corresponde a uma figura definida em lei para produzir aquele resultado: não existe ato administrativo “inominado”.</p>
          <p>Só nos atos <b>unilaterais</b>; não alcança os contratos.</p>
          <p class="rodape-k alguns">SÓ NOS ATOS UNILATERAIS</p></div>
        <div><span class="ini">I</span><h5>Imperatividade</h5>
          <p>O ato se impõe a terceiros <b>independentemente de concordância</b> (poder extroverso).</p>
          <p>Ausente nos atos que concedem direitos (licença, autorização, permissão, admissão) e nos enunciativos (CAPA).</p>
          <p class="rodape-k alguns">SÓ NOS ATOS QUE IMPÕEM OBRIGAÇÃO</p></div>
      </div>`),
      bl(`<h3>Exigibilidade × executoriedade</h3>
        <p>A autoexecutoriedade se divide em dois graus. Pela <b>exigibilidade</b>, a Administração usa <mark>meios indiretos</mark> de coação: nega o licenciamento do veículo enquanto as multas não forem pagas — quem vai ao banco é o particular. Pela <b>executoriedade</b>, usa <mark>meios diretos</mark>: interdita o estabelecimento, demole a obra que ameaça desabar, apreende a mercadoria.</p>`,
        `<p class="espaco"></p>${np("A multa tem imperatividade e exigibilidade, mas não autoexecutoriedade: se não for paga, inscreve-se em dívida ativa e executa-se em juízo.")}`),
      larg(`<table class="tab"><thead><tr><th></th><th>Exigibilidade</th><th>Executoriedade</th></tr></thead><tbody>
        <tr><td>Meio</td><td>Indireto: a Administração pressiona</td><td>Direto: a Administração executa a medida</td></tr>
        <tr><td>Exemplo</td><td>Não licenciar o veículo com multas pendentes</td><td>Interdição, demolição, apreensão</td></tr>
        <tr><td>Quando</td><td>Acompanha os atos imperativos</td><td>Lei expressa ou situação de urgência</td></tr>
      </tbody></table>`),
      bl(caiu({ fonte: "TJ-PA · 2020", enunciado: "A propriedade da administração de, por meios próprios, pôr em execução suas decisões decorre do atributo denominado exigibilidade.", resposta: false,
        comentario: "Pôr em execução por meios próprios (diretos) é a executoriedade. Exigibilidade é coação indireta — ex.: negar o licenciamento até que as multas sejam pagas." })),
      bl(caiu({ fonte: "FGV · TCE-RR · 2025", tipo: "me", enunciado: "Existe atributo do ato administrativo que costuma ser indicado como fundamento para a inversão do ônus da prova, cabendo ao administrado demonstrar a ilegalidade do ato. Esse atributo é a:",
        opcoes: ["presunção de veracidade, pela qual se presumem verdadeiros os fatos alegados pela Administração.", "autoexecutoriedade, condizente com a conformidade do ato com os parâmetros da lei.", "imperatividade, pela qual a Administração executa suas determinações sem o Judiciário.", "vinculação, considerando os parâmetros legais para a definição do mérito.", "supremacia do interesse público, explícita na Constituição."], correta: 0,
        comentario: "A presunção de legitimidade e veracidade é relativa (iuris tantum) e inverte o ônus da prova. Autoexecutoriedade é executar sem ordem judicial; imperatividade é impor obrigações sem concordância; a supremacia é princípio implícito." })),
      bl(pega("Presunção, sempre?", [
        ["A presunção de veracidade importa, necessariamente, inversão do ônus da prova.", "Em regra inverte, mas não é absoluto:", "no processo disciplinar, cabe à Administração provar a infração do servidor (TRT-CE 2017: errado)."],
        ["A tipicidade impede contratos inominados.", "A tipicidade só vale para atos unilaterais;", "contrato inominado é possível se atender ao interesse público."],
      ])),

      /* ------------------------------------------------------------ 1.3 */
      bl(`${sec("1.3", "Elementos (CoFiFoMOb)")}
        <p>Os elementos — ou requisitos de validade — são cinco, previstos na Lei da Ação Popular (Lei 4.717/1965, art. 2º): <b>competência, finalidade, forma, motivo e objeto</b>. Quando a questão fala apenas em “elementos”, está cobrando esses cinco essenciais, presentes em todo ato.</p>
        <p>Três deles são <mark>sempre vinculados</mark> — competência, finalidade e forma. <b>Motivo e objeto</b> podem ser vinculados ou discricionários; no ato discricionário, é neles que mora o <b>mérito</b>.</p>`,
        `${lei("Lei 4.717/1965, art. 2º")}${rem("Vícios de cada elemento: 1.7")}`),
      larg(`<table class="quadro"><thead><tr><th></th>
          <th><span class="ini">Co</span><span class="nm">Competência</span></th>
          <th><span class="ini">Fi</span><span class="nm">Finalidade</span></th>
          <th><span class="ini">Fo</span><span class="nm">Forma</span></th>
          <th><span class="ini">M</span><span class="nm">Motivo</span></th>
          <th><span class="ini">Ob</span><span class="nm">Objeto</span></th></tr></thead>
        <tbody>
          <tr><td class="rot">O QUE É</td><td>Quem pode praticar: o poder legal atribuído ao agente</td><td>O interesse público a atingir (geral e específico)</td><td>Como o ato se exterioriza e o procedimento</td><td>A situação de fato e de direito que leva ao ato</td><td>O efeito jurídico imediato: o conteúdo</td></tr>
          <tr><td class="rot">VÍCIO</td><td>Excesso de poder, função de fato, usurpação</td><td>Desvio de poder (de finalidade)</td><td>Forma omitida ou irregular; falta de motivação obrigatória</td><td>Motivo falso, inexistente ou juridicamente inadequado</td><td>Objeto ilícito, impossível, imoral ou indeterminado</td></tr>
          <tr><td class="rot">CONVALIDA?</td><td><span class="sim">Sim</span>, salvo exclusiva ou em razão da matéria</td><td><span class="nao">Não</span></td><td><span class="sim">Sim</span>, salvo forma essencial</td><td><span class="nao">Não</span></td><td><span class="nao">Não</span> (há conversão no objeto plúrimo)</td></tr>
          <tr class="chave"><td></td><td colspan="3"><span></span>Sempre vinculados</td><td colspan="2"><span></span>No ato discricionário, o mérito está aqui</td></tr>
        </tbody></table>`),
      bl(caiu({ fonte: "FGV · TJ-RR · 2024", tipo: "me", enunciado: "Rafael foi questionado sobre quais elementos do ato administrativo podem ser discricionários. Ele indicou corretamente:",
        opcoes: ["competência e objeto.", "motivo e finalidade.", "forma e competência.", "motivo e objeto.", "finalidade e forma."], correta: 3,
        comentario: "Competência, finalidade e forma são sempre vinculadas. Motivo e objeto podem ser discricionários — e formam o mérito administrativo." })),

      /* ------------------------------------------------------------ 1.4 */
      bl(`${sec("1.4", "Competência, delegação e avocação")}
        <p>Competência é o poder legal conferido a entidades, órgãos e agentes para desempenhar suas atribuições. Decorre de lei e é <b>poder-dever</b>: de exercício obrigatório, <mark>irrenunciável, intransferível, imodificável pela vontade do agente, imprescritível e improrrogável</mark>. É sempre elemento vinculado.</p>
        <p>Irrenunciável não significa imóvel: a lei admite que o exercício seja <b>delegado</b> ou <b>avocado</b>. A Lei 9.784/1999 é federal, mas incorporou a doutrina e serve de parâmetro em qualquer prova.</p>`,
        `<p class="espaco"></p>${lei("Lei 9.784/1999, art. 11")}${np("Competência <b>privativa</b> pode ser delegada; <b>exclusiva</b> não. A distinção nem sempre é seguida pela CF, mas resolve muitas questões.")}`),
      larg(`<div class="duas">
        <div class="caixa"><h4>Delegação <small>Lei 9.784, arts. 12–14</small></h4><ul>
          <li>Transfere a <b>execução</b>; a titularidade fica com o delegante.</li>
          <li>Com ou <b>sem hierarquia</b> (vertical ou horizontal).</li>
          <li>É a <b>regra</b>: só não cabe se houver impedimento legal.</li>
          <li>Colegiado pode delegar ao seu presidente.</li>
          <li>Revogável a qualquer tempo; ato publicado no meio oficial.</li>
          <li>Decisões adotadas por delegação consideram-se editadas pelo <b>delegado</b>.</li></ul></div>
        <div class="caixa"><h4>Avocação <small>Lei 9.784, art. 15</small></h4><ul>
          <li>O superior <b>chama para si</b> competência do subordinado.</li>
          <li>Só <b>com hierarquia</b> (vertical).</li>
          <li>É <b>exceção</b>: caráter excepcional, motivos relevantes devidamente justificados.</li>
          <li>Sempre <b>temporária</b>.</li>
          <li>Não cabe se a competência for exclusiva do subordinado.</li></ul></div>
      </div>`),
      bl(memo("O que não se delega — CE-NO-RA", `<ul>
          <li><b>CE</b> — matérias de <b>competência exclusiva</b> do órgão ou autoridade;</li>
          <li><b>NO</b> — edição de atos de caráter <b>normativo</b>;</li>
          <li><b>RA</b> — decisão de <b>recursos administrativos</b>.</li></ul>`),
        `${lei("Lei 9.784/1999, art. 13")}`),
      bl(caiu({ fonte: "FGV · SEFAZ-AM · 2022", tipo: "me", enunciado: "João, Secretário de Fazenda, quer delegar a José, Auditor Fiscal, a prática de ato de competência <b>privativa</b> de João, que não é ato normativo nem decisão de recurso. A legislação estadual repete a federal. A delegação é:",
        opcoes: ["lícita, diante da inexistência de vedação legal de delegação de competência privativa.", "ilícita, pois apenas atos enunciativos podem ser delegados.", "ilícita, porque a lei veda delegar competência privativa.", "ilícita, pois só cabe delegação a órgão hierarquicamente subordinado.", "lícita, desde que justificada pelo interesse público, ainda que exista vedação legal."], correta: 0,
        comentario: "O art. 13 proíbe delegar competência exclusiva, atos normativos e decisão de recursos. Competência privativa pode ser delegada. A delegação é a regra e pode ocorrer até sem hierarquia." })),

      /* ------------------------------------------------------------ 1.5 */
      bl(`${sec("1.5", "Finalidade e forma")}
        <p><b>Finalidade</b> é o objetivo de interesse público a atingir. Em sentido amplo (finalidade geral) é sempre o interesse público, invariável; em sentido estrito (finalidade específica) é o fim que a lei elegeu para aquele ato. O ato precisa atender às duas ao mesmo tempo. É elemento vinculado e expressão do princípio da <b>impessoalidade</b>.</p>
        <p>Exemplo clássico: a remoção de ofício serve para ajustar a lotação de servidores. Usá-la para <mark>punir</mark> um servidor atende, quando muito, a um interesse geral, mas foge da finalidade específica: é <b>desvio de finalidade</b>, vício insanável.</p>`,
        `<p class="espaco"></p>${rem("Desvio de poder = vício de finalidade (1.7)")}`),
      bl(`<p><b>Forma</b> é o revestimento exteriorizador do ato — como “enxergamos” o ato: o decreto de nomeação, o edital do concurso, a CNH. Em <b>sentido estrito</b>, é o meio de exteriorização (escrita, verbal, decreto, portaria); em <b>sentido amplo</b>, inclui todas as formalidades do procedimento de formação da vontade: notificação, contraditório, publicidade. Por isso se liga ao devido processo legal.</p>
        <p>No direito público a formalidade é a regra. A forma predominante é a escrita, mas há atos por <b>gestos</b> (guarda de trânsito), <b>palavras</b> (ordem policial) e <b>sinais</b> (semáforos, placas). Para a prova, a forma é elemento vinculado — ainda que a Lei 9.784 adote o informalismo moderado: os atos do processo não dependem de forma determinada senão quando a lei expressamente a exigir.</p>`,
        `<p class="espaco"></p>${lei("Lei 9.784/1999, art. 22")}${np("A ausência de motivação, quando obrigatória, é vício de <b>forma</b> — não de motivo.")}`),

      /* ------------------------------------------------------------ 1.6 */
      bl(`${sec("1.6", "Motivo, motivação e objeto")}
        <p><b>Motivo</b> (ou causa) é a situação de direito e de fato que determina ou autoriza o ato. O <b>pressuposto de direito</b> está na norma (dirigir embriagado é infração — CTB, art. 165); o <b>pressuposto de fato</b> é o que ocorreu no mundo real (o agente flagra o condutor embriagado). Pode ser vinculado, quando a lei descreve a situação de modo completo, ou discricionário, quando a lei deixa margem para valorar.</p>
        <p><b>Motivação</b> é outra coisa: é a <mark>demonstração escrita dos motivos</mark>, o “porquê” colocado no papel. O motivo existe em todo ato; a motivação, não — a exoneração de ocupante de cargo em comissão (livre exoneração) a dispensa.</p>`,
        `<p class="espaco"></p>${np("Motivo ≠ motivação. Motivo é elemento; motivação integra a forma.")}`),
      bl(`<h3>Quando motivar é obrigatório</h3>
        <p>A Lei 9.784 exige motivação, com indicação dos fatos e dos fundamentos jurídicos, quando os atos:</p>
        <ul class="pt">
          <li>neguem, limitem ou afetem direitos ou interesses;</li>
          <li>imponham ou agravem deveres, encargos ou sanções;</li>
          <li>decidam processos de concurso ou seleção pública;</li>
          <li>dispensem ou declarem a inexigibilidade de licitação;</li>
          <li>decidam recursos administrativos;</li>
          <li>decorram de reexame de ofício;</li>
          <li>deixem de aplicar jurisprudência firmada ou discrepem de pareceres e laudos oficiais;</li>
          <li>importem anulação, revogação, suspensão ou convalidação de ato.</li>
        </ul>
        <p>A motivação deve ser <b>explícita, clara e congruente</b>. Pode ser <b>contextual</b> (no próprio ato) ou <b>aliunde</b>, por referência — “concordo com o parecer” —, caso em que o parecer passa a integrar o ato. Em regra é prévia ou concomitante; excepcionalmente admite-se a motivação posterior, que convalida o vício de forma se os motivos já existiam.</p>`,
        `${lei("Lei 9.784/1999, art. 50, I a VIII")}<p class="espaco"></p>${lei("Art. 50, § 1º — motivação por referência")}${lei("Art. 50, § 2º — meio mecânico em decisões de mesma natureza, sem prejudicar direitos")}`),
      bl(caiu({ fonte: "FGV · ENAM · 2025", tipo: "me", enunciado: "I. Os atos deverão ser motivados quando imponham ou agravem deveres, encargos ou sanções. II. A motivação deve ser explícita, clara e congruente, não podendo se basear em fundamentos de pareceres ou decisões anteriores. III. Na solução de vários assuntos da mesma natureza, não pode ser utilizado meio mecânico que reproduza os fundamentos. Está correto o que se afirma em:",
        opcoes: ["I, apenas.", "I e II, apenas.", "I e III, apenas.", "II e III, apenas.", "I, II e III."], correta: 0,
        comentario: "I repete o art. 50, II. II está errado: a motivação pode consistir em concordância com pareceres anteriores (§ 1º). III está errado: o meio mecânico é permitido, desde que não prejudique direito dos interessados (§ 2º)." })),
      bl(`<h3>Teoria dos motivos determinantes</h3>
        <p>Uma vez motivado o ato, <mark>sua validade fica vinculada à veracidade dos motivos indicados</mark>. Motivo falso ou inexistente torna o ato nulo. A teoria vale para atos vinculados e discricionários, e quando a motivação era obrigatória ou não.</p>
        <p>Exemplo: o cargo em comissão é de livre exoneração e dispensa motivação. Mas se a autoridade exonera alegando “excesso de despesa com pessoal” e no dia seguinte nomeia outro para a mesma função, o motivo declarado é falso — e a exoneração pode ser anulada.</p>`,
        `<p class="espaco"></p>${np("Quem motiva sem precisar fica preso ao que disse.")}`),
      bl(caiu({ fonte: "TRE-GO · 2015", enunciado: "Caso o servidor seja removido de ofício por motivação fundamentada em situação de fato, a validade do ato de remoção fica condicionada à veracidade dessa situação, por força da teoria dos motivos determinantes.", resposta: true,
        comentario: "Motivado o ato, sua validade depende da veracidade dos motivos. Se o alegado aumento de trabalho na outra unidade não existir, a remoção pode ser invalidada." })),
      bl(`<h3>Objeto</h3>
        <p>Objeto (ou conteúdo) é o <b>efeito jurídico imediato</b> que o ato produz: na demissão, o desligamento; na licença, a permissão para construir. Deve ser <b>lícito, possível (de fato e de direito), moral e determinado</b>. É vinculado quando a lei fixa exatamente o conteúdo; discricionário quando a lei permite escolher — a suspensão “de até 90 dias” é o exemplo.</p>`,
        ``),

      /* ------------------------------------------------------------ 1.7 */
      bl(`${sec("1.7", "Vícios dos elementos")}
        <h3>Competência</h3>
        <p>O <b>excesso de poder</b> é o vício clássico: o agente competente vai além dos limites da sua competência. Junto com o desvio de poder (vício de finalidade), forma o gênero <b>abuso de poder</b>. A <b>função de fato</b> ocorre quando o agente tem investidura irregular (posse sem requisito, por exemplo): pela teoria da aparência, seus atos são válidos perante terceiros de boa-fé. Já a <b>usurpação de função</b> é praticada por quem não tem vínculo algum com a Administração — o “auditor” falso que lavra auto de infração. O ato é <mark>inexistente</mark> e configura crime.</p>
        <p>Há ainda a <b>incapacidade</b>: o agente é competente, mas está impedido ou é suspeito (interesse na matéria, amizade ou inimizade com os envolvidos).</p>`,
        `<p class="espaco"></p>${lei("Lei 9.784/1999, arts. 18 a 21 — impedimento e suspeição")}${rem("Usurpação de função: CP, art. 328")}`),
      larg(`<table class="tab"><thead><tr><th>Vício</th><th>O que acontece</th><th>Consequência</th></tr></thead><tbody>
        <tr><td>Excesso de poder</td><td>Agente competente ultrapassa os limites da competência</td><td>Em regra sanável (convalida), salvo competência exclusiva</td></tr>
        <tr><td>Desvio de poder</td><td>Age dentro da competência, mas para fim diverso</td><td>Insanável: vício de finalidade</td></tr>
        <tr><td>Função de fato</td><td>Investidura irregular, aparência de legalidade</td><td>Atos válidos perante terceiros de boa-fé</td></tr>
        <tr><td>Usurpação de função</td><td>Pessoa sem qualquer vínculo se passa por agente</td><td>Ato inexistente; crime</td></tr>
      </tbody></table>`),
      bl(caiu({ fonte: "FGV · Prefeitura de Niterói · 2024", tipo: "me", enunciado: "I. João atua fora dos limites de sua competência. II. Maria atua nos limites da competência, mas visando finalidade diversa da prevista, afastando-se do interesse público. Assinale a correta.",
        opcoes: ["João não agiu com abuso de poder; Maria agiu, na modalidade excesso de poder.", "Maria não agiu com abuso; João agiu, na modalidade desvio de poder.", "Nenhum praticou abuso, pois não são agentes políticos.", "Ambos agiram com abuso de poder: João por excesso de poder e Maria por desvio de poder.", "Ambos agiram com abuso: João por desvio de finalidade e Maria por excesso de poder."], correta: 3,
        comentario: "Abuso de poder é gênero. Excesso: fora dos limites da competência (João). Desvio: dentro da competência, com finalidade diversa (Maria)." })),
      bl(`<h3>Finalidade, forma, motivo e objeto</h3>
        <ul class="pt">
          <li><b>Finalidade</b> — desvio de poder ou de finalidade. Insanável.</li>
          <li><b>Forma</b> — omissão ou inobservância de formalidade. Em regra sanável, salvo forma essencial.</li>
          <li><b>Motivo</b> — motivo <b>inexistente</b>, <b>falso</b> ou <b>juridicamente inadequado</b> (o fato ocorreu, mas não autoriza aquele ato: multar quem dirige sem camisa). Insanável.</li>
          <li><b>Objeto</b> — conteúdo ilícito, impossível, imoral ou indeterminado. Ex.: conceder licença por doença em pessoa da família a servidor que já faleceu — o objeto é impossível. Insanável, admitida a conversão quando o objeto é plúrimo.</li>
        </ul>`,
        `<p class="espaco"></p>${np("Licença a servidor falecido: o vício é de <b>objeto</b>, não de motivo — o familiar pode mesmo estar doente.")}`),
      bl(caiu({ fonte: "PRF · 2019", enunciado: "Tanto a inexistência da matéria de fato quanto a sua inadequação jurídica podem configurar o vício de motivo de um ato administrativo.", resposta: true,
        comentario: "Há vício de motivo quando o fato não existiu e também quando existiu, mas não é o pressuposto legal daquele ato (inadequação jurídica)." })),

      /* ------------------------------------------------------------ 1.8 */
      bl(`${sec("1.8", "Mérito e classificações")}
        <p><b>Mérito</b> é a margem de liberdade que a lei dá ao agente para <mark>valorar os motivos e escolher o objeto</mark>, segundo conveniência e oportunidade. Só existe no ato discricionário. O Judiciário controla a legalidade de todos os atos — vinculados e discricionários, inclusive quanto à razoabilidade e à proporcionalidade —, mas <b>não substitui</b> o juízo legítimo de conveniência e oportunidade da Administração.</p>`,
        `<p class="espaco"></p>${np("“O Judiciário não controla ato discricionário” — errado. Controla a legalidade; só não invade o mérito.")}`),
      larg(`<table class="tab"><thead><tr><th>Critério</th><th>Classificação</th><th>Ponto de prova</th></tr></thead><tbody>
        <tr><td>Liberdade</td><td><b>Vinculado</b> × <b>discricionário</b></td><td>No vinculado, a lei define todos os elementos e uma única conduta</td></tr>
        <tr><td>Formação</td><td><b>Simples</b> · <b>complexo</b> · <b>composto</b></td><td>Simples: um órgão, unitário <i>ou colegiado</i>. Complexo: um só ato, vontade de dois ou mais órgãos. Composto: dois atos, principal e acessório (prévio ou posterior)</td></tr>
        <tr><td>Destinatários</td><td><b>Geral</b> × <b>individual</b></td><td>Geral: abstrato, destinatários indeterminados</td></tr>
        <tr><td>Alcance</td><td><b>Interno</b> × <b>externo</b></td><td>Interno: só dentro da Administração</td></tr>
        <tr><td>Efeitos</td><td>Constitutivo · modificativo · extintivo · <b>declaratório</b></td><td>Declaratório só reconhece situação preexistente (certidão), não cria nem extingue</td></tr>
        <tr><td>Validade</td><td>Válido · nulo · anulável · inexistente</td><td>Anulável = vício sanável. Inexistente: usurpação, ordem para cometer crime</td></tr>
        <tr><td>Exequibilidade</td><td>Perfeito · eficaz · pendente · exaurido</td><td>Perfeito: ciclo de formação concluído. Exaurido (consumado): já produziu todos os efeitos</td></tr>
      </tbody></table>`),
      bl(caiu({ fonte: "DPE-PE · 2018", enunciado: "Decisão proferida por órgão colegiado é exemplo de ato administrativo complexo.", resposta: false,
        comentario: "A decisão de um colegiado é ato simples: um único órgão manifestou a vontade. Complexo é o ato único que depende da vontade de dois ou mais órgãos (ex.: instrução interministerial)." })),

      /* ------------------------------------------------------------ 1.9 */
      bl(`${sec("1.9", "Espécies")}
        <p>As espécies agrupam os atos pelo seu conteúdo. A banca adora pedir que se encaixe um exemplo na espécie certa — vale decorar a tabela.</p>`,
        ``),
      larg(`<table class="tab"><thead><tr><th>Espécie</th><th>O que faz</th><th>Exemplos</th></tr></thead><tbody>
        <tr><td>Normativos</td><td>Comandos gerais e abstratos para a fiel execução da lei</td><td>Decretos, regulamentos, regimentos, resoluções, deliberações, instruções normativas</td></tr>
        <tr><td>Ordinatórios</td><td>Disciplinam o funcionamento interno e a conduta dos agentes; fundados no <b>poder hierárquico</b></td><td>Instruções, circulares, avisos, portarias, ordens de serviço, ofícios, despachos</td></tr>
        <tr><td>Negociais</td><td>A vontade da Administração coincide com o pedido do particular</td><td>Licença, autorização, permissão, aprovação, admissão, homologação, visto, dispensa, renúncia</td></tr>
        <tr><td>Enunciativos</td><td>Declaram um fato, emitem opinião; por si sós, não produzem efeitos</td><td><b>CAPA</b>: certidões, atestados, pareceres, apostilas</td></tr>
        <tr><td>Punitivos</td><td>Aplicam sanções a servidores ou particulares</td><td>Multa, interdição de atividade, destruição de coisas, demissão</td></tr>
      </tbody></table>`),
      bl(`<h3>Licença, autorização e permissão</h3>
        <p>A <b>licença</b> é <mark>vinculada e definitiva</mark>: preenchidos os requisitos legais, o particular tem direito subjetivo a ela (licença para construir, para dirigir). A <b>autorização</b> é <mark>discricionária e precária</mark>, no interesse predominante do particular (porte de arma, uso de bem público para um evento). A <b>permissão</b> também é discricionária e precária, mas atende a um interesse <b>coletivo</b> (banca de jornal em praça pública). A <b>admissão</b> é vinculada e reconhece o direito a um serviço público — a matrícula em escola pública.</p>`,
        `<p class="espaco"></p>${np("Parecer obrigatório não vincula a autoridade: ela tem de pedir, mas pode decidir diferente. Vinculante é outra figura.")}${rem("Na Lei 8.112, “licença” tem outro sentido (afastamento do servidor).")}`),
      bl(caiu({ fonte: "FGV · DPE-RO · 2025", tipo: "me", enunciado: "Ao expedir uma certidão de quitação eleitoral para um cidadão aprovado em concurso, o administrador pratica ato administrativo do tipo:",
        opcoes: ["normativo.", "ordinatório.", "enunciativo.", "negocial.", "punitivo."], correta: 2,
        comentario: "Certidão é o exemplo clássico de ato enunciativo (CAPA): declara um fato preexistente sem, por si só, produzir efeitos jurídicos." })),
      bl(caiu({ fonte: "FGV · Prefeitura de Macaé · 2024", tipo: "me", enunciado: "O Município, a pedido de João, autorizou o uso privativo de bem público — o fechamento temporário de uma rua para festa junina aberta à população. Editou ato administrativo:",
        opcoes: ["de controle, de natureza discricionária.", "negocial, de natureza discricionária.", "enunciativo, de natureza vinculada.", "ordinatório, de natureza vinculada.", "normativo, de natureza vinculada."], correta: 1,
        comentario: "Há pedido do particular e manifestação da Administração que coincide com ele, após juízo de conveniência e oportunidade: autorização de uso, ato negocial e discricionário." })),

      /* ------------------------------------------------------------ 1.10 */
      bl(`${sec("1.10", "Extinção: anulação e revogação")}
        <p>O ato pode se extinguir naturalmente (cumpriu seus efeitos), pelo desaparecimento do sujeito (morte do beneficiário), do objeto (a praça da banca de jornal foi destruída) ou por renúncia. Para a prova, interessam as formas de <b>retirada</b>:</p>`,
        ``),
      larg(`<table class="tab"><thead><tr><th>Retirada</th><th>Causa</th><th>Efeitos e notas</th></tr></thead><tbody>
        <tr><td>Anulação</td><td>Ilegalidade (vício)</td><td><i>Ex tunc</i>. Administração (de ofício ou provocada) ou Judiciário (provocado)</td></tr>
        <tr><td>Revogação</td><td>Inconveniência ou inoportunidade</td><td><i>Ex nunc</i>. Só a própria Administração; respeita direitos adquiridos</td></tr>
        <tr><td>Cassação</td><td>O beneficiário descumpre as condições do ato</td><td>Ato vinculado e sancionatório (alvará cassado, CNH cassada)</td></tr>
        <tr><td>Caducidade</td><td>Lei nova incompatível com o ato anterior</td><td>Uma “ilegalidade posterior”</td></tr>
        <tr><td>Contraposição</td><td>Novo ato com efeitos opostos ao anterior</td><td>Também chamada derrubada: a exoneração derruba a nomeação</td></tr>
      </tbody></table>`),
      bl(caiu({ fonte: "FGV · Prefeitura de Macaé · 2024", tipo: "me", enunciado: "A empresa XYZ obteve licença para construir com condições de altura e número de andares. Em fiscalização, constatou-se que a obra descumpria a legislação e as condições fixadas. A licença será objeto de:",
        opcoes: ["revogação, por manifestação de vontade da Administração.", "revogação, por manifestação de vontade do particular.", "anulação, por manifestação de vontade da Administração.", "cassação, por manifestação de vontade da Administração.", "anulação, por manifestação de vontade do particular."], correta: 3,
        comentario: "A licença nasceu válida; o beneficiário é que descumpriu as condições para mantê-la. Isso é cassação, ato vinculado. Não é revogação (licença é vinculada) nem anulação (não houve vício na origem)." })),
      bl(`<h3>Anulação</h3>
        <p>A anulação (ou invalidação) desfaz o ato <b>ilegal</b> — ilegal em sentido amplo, contra todo o ordenamento: Constituição, leis, princípios. Ato imoral também se anula. Como o vício está na origem, os efeitos são <mark>retroativos (<i>ex tunc</i>)</mark>, ressalvados os terceiros de boa-fé e, excepcionalmente, a modulação de efeitos.</p>
        <p>Pode ser feita pela <b>Administração</b>, pela autotutela, de ofício ou por provocação, ou pelo <b>Judiciário</b>, sempre mediante provocação. Em regra é um <b>dever</b>: a Administração se sujeita à legalidade. Deixa de anular quando incide a decadência ou a segurança jurídica, ou quando o vício é sanável e cabe convalidar.</p>`,
        `${juris()}`),
      bl(`<h3>Decadência: o prazo para anular</h3>
        <p>O direito da Administração federal de anular atos <b>de que decorram efeitos favoráveis</b> ao destinatário decai em <mark>cinco anos</mark>, contados da data em que foram praticados, <b>salvo comprovada má-fé</b>. Nos efeitos patrimoniais contínuos, o prazo corre da percepção do primeiro pagamento.</p>
        <p>Não há prazo para anular atos <b>desfavoráveis</b> ao administrado (uma sanção mal aplicada), atos praticados com <b>má-fé</b>, nem situações <b>flagrantemente inconstitucionais</b> — o provimento em cargo efetivo sem concurso, para o STF, pode ser anulado mesmo depois de cinco anos.</p>`,
        `${lei("Lei 9.784/1999, art. 54, caput e § 1º")}<p class="jl"><b>SÚMULA 633 · STJ</b>O prazo da Lei 9.784 aplica-se a estados e municípios que não tenham lei própria.</p>${np("Questão sem lei de referência: use a regra da Lei 9.784 — cinco anos.")}`),
      bl(caiu({ fonte: "TRT-CE · 2017", enunciado: "O direito de a administração anular ato administrativo favorável ao destinatário decai em dez anos, exceto se for comprovada má-fé.", resposta: false,
        comentario: "O prazo é de cinco anos (Lei 9.784, art. 54). Ele se aplica aos demais entes que não tenham lei própria (Súmula 633 do STJ)." })),
      bl(`<h3>Revogação</h3>
        <p>A revogação suprime um ato <b>válido</b> que, por interesse público superveniente, se tornou inconveniente ou inoportuno. Recai sobre ato <b>válido, eficaz e discricionário</b> — é um ato discricionário sobre outro ato discricionário. Como não há ilegalidade, os efeitos são <mark>prospectivos (<i>ex nunc</i>)</mark>: tudo o que foi feito até ali permanece.</p>
        <p>Só a <b>própria Administração</b> que editou o ato revoga — a mesma autoridade ou a superior. O Judiciário não revoga ato do Executivo; revoga apenas os seus próprios atos administrativos, quando exerce função atípica.</p>`,
        `<p class="espaco"></p>${np("Tapa na <b>testa</b>, cabeça para trás: <i>ex tunc</i>, retroage — anulação. Tapa na <b>nuca</b>, cabeça para a frente: <i>ex nunc</i> — revogação.")}`),
      bl(memo("Não se revogam", `<ul>
          <li>atos <b>ilegais</b> (anulam-se ou convalidam-se);</li>
          <li>atos <b>vinculados</b> (não há conveniência a reavaliar; cabe anulação ou cassação);</li>
          <li>atos <b>exauridos</b> ou consumados (a autorização para o fim de semana, na segunda-feira);</li>
          <li>quando já se <b>esgotou a competência</b> sobre o objeto (o recurso já subiu à instância superior);</li>
          <li><b>meros atos administrativos</b>: certidões, atestados, pareceres — não se revoga a realidade;</li>
          <li>atos que integram um <b>procedimento</b> já avançado (preclusão: assinado o contrato, não se revoga a licitação);</li>
          <li>atos que geraram <b>direito adquirido</b> (CF, art. 5º, XXXVI).</li></ul>`),
        `<p class="espaco"></p>${lei("Lei 9.784/1999, art. 56, § 1º — reconsideração em 5 dias")}`),
      bl(caiu({ fonte: "TRT-24 · 2017", enunciado: "Manoel, chefe de repartição, emitiu certidão de dados funcionais ao subordinado Pedro e, dias depois, decidiu revogá-la por conveniência e oportunidade, sem que houvesse vício. A revogação está incorreta, porque a certidão é ato que não comporta tal instituto.", resposta: true,
        comentario: "Certidão é mero ato administrativo: só declara um fato registrado. Não há como “revogar a realidade”. Se a informação fosse falsa, a certidão seria anulada." })),
      bl(caiu({ fonte: "FGV · SEPOG-RO · 2017", tipo: "me", enunciado: "Sobre a anulação: ( ) em tese, implica o desfazimento de todas as relações que dele resultaram; ( ) opera efeitos que não retroagem à sua origem — efeitos ex tunc; ( ) os efeitos ex tunc podem ser flexibilizados. As afirmativas são, respectivamente:",
        opcoes: ["V – V – V.", "F – V – V.", "V – F – V.", "F – F – F.", "F – F – V."], correta: 2,
        comentario: "I: verdadeiro, o vício está na origem. II: falso — ex tunc significa que retroage. III: verdadeiro, excepcionalmente cabe modulação de efeitos; em questões genéricas, porém, a regra é retroagir." })),

      /* ------------------------------------------------------------ 1.11 */
      bl(`${sec("1.11", "Convalidação")}
        <p>O direito brasileiro adota a <b>teoria dualista</b> das nulidades: há atos <b>nulos</b> (vício insanável) e <b>anuláveis</b> (vício sanável). Por isso admite a convalidação — também chamada saneamento ou aperfeiçoamento —, que <mark>não desfaz o ato: corrige o vício e o mantém</mark>, com efeitos <b>retroativos (<i>ex tunc</i>)</b>.</p>
        <p>Exemplo: Ana concedeu férias a João, mas a competente era Maria. Maria convalida, e as duas semanas já gozadas passam a valer desde a origem.</p>`,
        `${lei("Lei 9.784/1999, art. 55")}<p class="espaco"></p>${np("Anulação e convalidação têm o <b>mesmo</b> efeito no tempo: ambas são <i>ex tunc</i>.")}`),
      bl(memo("Para convalidar, tem que ter FoCo", `<p>Três condições: <b>não lesar o interesse público</b>, <b>não prejudicar terceiros</b> e o vício ser <b>sanável</b>. Sanáveis são os vícios de:</p><ul>
          <li><b>Fo</b>rma — desde que não seja essencial (a que garante direitos do administrado: ampla defesa no PAD, edital na concorrência, decreto na desapropriação);</li>
          <li><b>Co</b>mpetência — desde que não seja exclusiva nem em razão da matéria (ato da Saúde editado pela Educação).</li></ul>`)),
      bl(`<p>A convalidação é feita pela <b>Administração</b> — não pelo Judiciário no exercício da jurisdição — e, excepcionalmente, pelo próprio administrado. Alcança atos vinculados e discricionários, porque é controle de legalidade, não de mérito. Em regra é <b>obrigatória</b>: há vício sanável, convalida-se. A exceção é o vício de competência em ato discricionário: a autoridade competente pode escolher, já que poderia ter decidido de outro modo desde a origem.</p>
        <p>Quando o vício é de competência, a convalidação se faz por <b>ratificação</b> da autoridade competente. No objeto plúrimo, admite-se a <b>conversão</b> (ou reforma), aproveitando a parte válida.</p>`,
        `<p class="espaco"></p>${pega("Convalidação ≠ revogação", [["efeitos ex nunc", "efeitos ex tunc"], ["qualquer vício", "só vício sanável (FoCo)"]])}`),
      larg(`<p class="la-k" style="font-family:var(--sans);margin:0 0 10px">DIANTE DE UM ATO: ANULAR, REVOGAR OU CONVALIDAR?</p>
        <div class="fluxo">
          <div class="fx">O ato tem <b>vício</b> de legalidade?</div>
          <div class="seta"><span>não</span></div>
          <div class="fx">Deixou de ser <b>conveniente e oportuno</b>? É discricionário e não exaurido?</div>
          <div class="seta"><span>sim</span></div>
          <div class="fx res"><b class="k">REVOGAÇÃO</b><i>ex nunc</i> · só a Administração · respeita direitos adquiridos</div>

          <div class="seta-b">sim</div><div></div><div></div><div></div><div></div>

          <div class="fx">O vício é de <b>forma</b> não essencial ou de <b>competência</b> não exclusiva — sem lesão ao interesse público nem prejuízo a terceiros?</div>
          <div class="seta"><span>sim</span></div>
          <div class="fx res"><b class="k">CONVALIDAÇÃO</b><i>ex tunc</i> · Administração · ratificação, reforma, conversão</div>
          <div class="seta"><span>não</span></div>
          <div class="fx res preto"><b class="k">ANULAÇÃO</b><i>ex tunc</i> · Administração (autotutela) ou Judiciário (provocado) · decai em 5 anos se favorável e sem má-fé</div>
        </div>
        <div class="fx res bege" style="margin-top:12px;display:block"><b>Nem um nem outro?</b> Se o beneficiário descumpriu as condições, é <b>cassação</b>; se uma lei nova tornou o ato incompatível, <b>caducidade</b>.</div>`),
      bl(caiu({ fonte: "FGV · TJ-AM · 2013", tipo: "me", enunciado: "Tendo em vista a anulação e a convalidação do ato administrativo, assinale a alternativa correta.",
        opcoes: ["a convalidação gera efeito retroativo, ao contrário do que ocorre, em regra, com a anulação.", "tanto a convalidação quanto a anulação produzem efeitos retroativos, em regra.", "tanto a convalidação quanto a anulação, em regra, não produzem efeitos retroativos.", "a anulação, em regra, produz efeito retroativo, ao contrário da convalidação.", "a convalidação pode ser feita pela própria Administração, ao contrário da anulação, que exige intervenção judicial."], correta: 1,
        comentario: "Ambas são ex tunc. E as duas podem ser feitas pela Administração; a anulação também pelo Judiciário, quando provocado." })),
      bl(caiu({ fonte: "FGV · Câmara de Salvador · 2018", enunciado: "O processo de que se vale a Administração para aproveitar atos com vícios superáveis (nos elementos forma ou competência), confirmando-os no todo ou em parte, chama-se convalidação e ocorre desde que não cause prejuízo a terceiros e se observe o interesse público, operando efeitos ex tunc.", resposta: true,
        comentario: "Vícios superáveis = sanáveis (forma e competência), sem prejuízo a terceiros nem lesão ao interesse público, com efeitos retroativos. Item certíssimo." })),
    ].join(""),

    minuto: [
      "<b>PATI</b>: presunção (todo ato, relativa, inverte o ônus), autoexecutoriedade (lei ou urgência; multa não tem), tipicidade (atos unilaterais), imperatividade (só atos que impõem obrigação).",
      "<b>CoFiFoMOb</b>: competência, finalidade e forma sempre vinculadas; motivo e objeto formam o mérito no ato discricionário.",
      "Não se delega (<b>CE-NO-RA</b>): competência exclusiva, atos normativos, recursos. Delegação é regra e dispensa hierarquia; avocação é exceção, temporária e exige hierarquia.",
      "Motivo ≠ motivação. Falta de motivação obrigatória é vício de <b>forma</b>. Motivou, ficou preso aos motivos (motivos determinantes).",
      "Excesso de poder (competência) e desvio de poder (finalidade) = abuso de poder. Usurpação de função gera ato inexistente.",
      "Enunciativos = <b>CAPA</b>. Licença: vinculada e definitiva. Autorização e permissão: discricionárias e precárias.",
      "Anulação: ilegalidade, <i>ex tunc</i>, Administração ou Judiciário, 5 anos se favorável e sem má-fé (art. 54).",
      "Revogação: conveniência, <i>ex nunc</i>, só a Administração; não alcança vinculados, exauridos, CAPA nem direito adquirido.",
      "Convalidação: <b>FoCo</b> (forma não essencial, competência não exclusiva), <i>ex tunc</i>, sem lesão ao interesse público nem a terceiros.",
      "Cassação: o beneficiário descumpriu condições. Caducidade: lei nova. Contraposição: ato oposto.",
    ],
  });

  function juris() {
    return `<p class="jl"><b>SÚMULA 473 · STF</b>A administração pode anular seus próprios atos, quando eivados de vícios que os tornam ilegais, porque deles não se originam direitos; ou revogá-los, por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos e ressalvada, em todos os casos, a apreciação judicial.</p>
      ${lei("Súmula 346 · STF; Lei 9.784/1999, art. 53")}`;
  }
})();
