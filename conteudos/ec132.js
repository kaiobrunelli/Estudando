/* Material: Reforma Tributária — EC 132/2023
   Fonte: Passo Estratégico de Direito Tributário (Receita Federal — Auditor Fiscal), PDF Completo.
   Formato de cada tema: ver LEIA-ME.md */
window.MATERIAIS = window.MATERIAIS || [];
window.MATERIAIS.push({
  id: `ec132`,
  titulo: `Reforma Tributária — EC 132/2023`,
  disciplina: `Direito Tributário`,
  materia: `tributario`,
  fonte: `Passo Estratégico de Direito Tributário — Receita Federal (Auditor Fiscal)`,
  cor: `#b5562c`,
  temas: [

  /* ================================================================ 1 */
  {
    id: `panorama`,
    titulo: `Panorama da Reforma: IVA dual`,
    resumoCurto: `O que entra, o que sai e o que continua.`,
    artigos: `Art. 145 §3º · EC 132 art. 18`,
    resumo: [
      { titulo: `A ideia central`, itens: [
        `A reforma mira a <b>tributação do consumo</b>: troca cinco tributos por um <b>IVA dual</b> + um imposto extrafiscal.`,
        `<b>CBS</b> (Contribuição sobre Bens e Serviços) — <b>federal</b>, substitui <b>PIS e Cofins</b>.`,
        `<b>IBS</b> (Imposto sobre Bens e Serviços) — <b>competência compartilhada</b> entre Estados, DF e Municípios, substitui <b>ICMS e ISS</b>.`,
        `<b>IS</b> (Imposto Seletivo) — <b>federal</b>, sobre bens e serviços <b>prejudiciais à saúde ou ao meio ambiente</b>.`,
      ]},
      { titulo: `O que NÃO muda de dono`, itens: [
        `<b>ITBI</b> continua existindo (art. 156, II) — a reforma <b>não</b> o suprimiu.`,
        `IPTU, IPVA e ITCMD continuam, mas sofreram ajustes (ver temas próprios).`,
      ]},
      { titulo: `Princípios do Sistema Tributário (art. 145, §3º)`, itens: [
        `O STN deve observar: <b>simplicidade, transparência, justiça tributária, cooperação e defesa do meio ambiente</b>.`,
        `Mnemônico: <mark>S-T-J-C-M</mark> → "<b>S</b>istema <b>T</b>ransparente e <b>J</b>usto <b>C</b>oopera com o <b>M</b>eio ambiente".`,
      ]},
      { titulo: `Próximos passos previstos na EC (art. 18)`, itens: [
        `O Executivo deveria enviar, em até <b>90 dias</b> da promulgação, projeto de lei que <b>reforme a tributação da renda</b> (tema forte: tributação de <b>dividendos</b>).`,
      ]},
    ],
    pegadinhas: [
      `"A reforma suprimiu o ITBI" → <b>ERRADO</b>. Suprimiu ISS (e ICMS), não o ITBI.`,
      `"A CBS é nova competência dos Municípios" → <b>ERRADO</b>. A CBS é da <b>União</b>.`,
      `"O IVA dual brasileiro é o modelo padrão dos outros países" → <b>ERRADO</b>. O IVA é difundido, mas o modelo dual brasileiro tem características próprias.`,
    ],
    leiSeca: [
      { ref: `Art. 145, §3º`, texto: `O Sistema Tributário Nacional deve observar os princípios da [[simplicidade]], da [[transparência]], da [[justiça tributária]], da [[cooperação]] e da [[defesa do meio ambiente]].` },
      { ref: `EC 132/2023, art. 18, I`, texto: `O Poder Executivo deverá encaminhar ao Congresso Nacional, em até [[90 (noventa) dias]] após a promulgação desta Emenda, projeto de lei que reforme a tributação da [[renda]].` },
    ],
    flashcards: [
      { f: `IBS substitui quais tributos?`, v: `<b>ICMS</b> (estadual) e <b>ISS</b> (municipal).` },
      { f: `CBS substitui quais tributos?`, v: `<b>PIS</b> e <b>Cofins</b>.` },
      { f: `De quem é a competência da CBS? E do IBS?`, v: `CBS: <b>União</b>. IBS: <b>compartilhada</b> entre Estados, DF e Municípios.` },
      { f: `Quais os 5 princípios do art. 145, §3º?`, v: `Simplicidade, transparência, justiça tributária, cooperação e defesa do meio ambiente.` },
      { f: `A EC 132 extinguiu o ITBI?`, v: `<b>Não.</b> O ITBI permanece de competência municipal (art. 156, II).` },
      { f: `Que projeto o Executivo devia enviar em 90 dias (EC, art. 18, I)?`, v: `Projeto de lei de reforma da <b>tributação da renda</b>.` },
    ],
    questoes: [
      { tipo: `ce`, fonte: `CEBRASPE 2024 — Procurador (Pref. Cachoeiro de Itapemirim)`,
        enunciado: `Com a reforma tributária, foi prevista para os municípios uma nova competência tributária, que corresponde à instituição da contribuição sobre bens e serviços.`,
        resposta: false, comentario: `A CBS é de competência da <b>União</b>. Aos municípios cabe participar do <b>IBS</b> (compartilhado).` },
      { tipo: `me`, fonte: `CEBRASPE 2024 — Procurador do Município (Pref. Cuiabá)`,
        enunciado: `Em relação aos municípios, a EC 132/2023 estabeleceu a supressão:`,
        opcoes: [
          `do ITBI, combinada com o advento do IBS, que incidirá sobre operações com bens imóveis.`,
          `do ITBI e do ISS, combinada com o advento do IBS, que incidirá, inclusive, sobre operações com bens imóveis.`,
          `do ITBI e do ISS, combinada com o advento do IBS, que não incidirá sobre operações com bens imóveis.`,
          `do ISS, combinada com o advento do IBS, que incidirá, inclusive, sobre operações com bens imóveis.`,
          `do ISS, combinada com o advento do IBS, que não incidirá sobre operações com bens imóveis.`,
        ], correta: 3,
        comentario: `O ITBI continua. O ISS é substituído pelo IBS, que incide também sobre operações com bens imóveis (há regime específico — art. 156-A, §6º, II).` },
      { tipo: `me`, fonte: `FGV 2024 — Analista Legislativo (Câmara dos Deputados)`,
        enunciado: `Julgue V/F: (1) O IVA Dual prevê divisão de competências para tributar o consumo e é o modelo padrão de outros países. (2) A reforma não se preocupa com a carga sobre o consumo, que é próxima da média internacional. (3) Tema relevante da reforma da renda é a tributação de dividendos, tratada no Brasil de forma diversa da maioria dos países.`,
        opcoes: [`V – F – V`, `F – F – V`, `F – V – V`, `V – V – F`, `F – V – F`], correta: 1,
        comentario: `(1) Falso: o modelo dual tem características próprias. (2) Falso: a carga brasileira sobre o consumo está acima da média. (3) Verdadeiro: dividendos são isentos no Brasil, diferente da maioria dos países.` },
      { tipo: `ce`, enunciado: `A CBS, de competência da União, substitui o PIS e a Cofins, enquanto o IBS substitui o ICMS e o ISS.`, resposta: true,
        comentario: `Exato: esse é o "IVA dual" — CBS (federal) + IBS (subnacional).` },
      { tipo: `ce`, enunciado: `Entre os princípios expressos do Sistema Tributário Nacional incluídos pela EC 132 está o da neutralidade.`, resposta: false,
        comentario: `O art. 145, §3º lista simplicidade, transparência, justiça tributária, cooperação e defesa do meio ambiente. A <b>neutralidade</b> aparece no art. 156-A, §1º, como princípio que informa o <b>IBS</b>.` },
    ],
    lacunas: [
      { texto: `O IBS substitui o {{ICMS}} e o {{ISS}}; a CBS substitui o {{PIS}} e a {{Cofins}}.` },
      { texto: `O Sistema Tributário Nacional observa os princípios da simplicidade, da transparência, da justiça tributária, da {{cooperação}} e da defesa do {{meio ambiente}}.` },
    ],
    classificar: {
      pergunta: `Com a reforma, o que acontece com cada tributo?`,
      grupos: [`Vira IBS`, `Vira CBS`, `Continua existindo`],
      itens: [
        { t: `ICMS`, g: 0 }, { t: `ISS`, g: 0 }, { t: `PIS`, g: 1 }, { t: `Cofins`, g: 1 },
        { t: `ITBI`, g: 2 }, { t: `IPTU`, g: 2 }, { t: `ITCMD`, g: 2 }, { t: `IPVA`, g: 2 },
      ],
    },
  },

  /* ================================================================ 2 */
  {
    id: `ibs`,
    titulo: `IBS — Imposto sobre Bens e Serviços`,
    resumoCurto: `Competência compartilhada, destino, não cumulatividade, cashback.`,
    artigos: `Art. 156-A`,
    resumo: [
      { titulo: `Quem institui e quem fixa alíquota`, itens: [
        `<b>Instituído por lei complementar</b> (federal), para ter <b>legislação única e uniforme</b> em todo o território nacional.`,
        `<b>Competência compartilhada</b>: Estados, DF e Municípios.`,
        `Cada ente fixa sua <b>alíquota própria por lei específica</b> (lei ordinária do ente). O <b>DF</b> exerce as competências estadual <b>e</b> municipal na fixação.`,
        `<b>Resolução do Senado</b> fixa <b>alíquota de referência</b> para cada esfera — aplicada se o ente não fixar a sua.`,
        `Os entes podem <b>vincular</b> suas alíquotas à de referência (atualização automática) — §10.`,
        `A alíquota do ente é a <b>mesma para todas as operações</b>, salvo exceções constitucionais.`,
      ]},
      { titulo: `Princípio do destino`, itens: [
        `Cobrado pelo <b>somatório</b> das alíquotas do <b>Estado + Município de destino</b> da operação.`,
        `Objetivo: reduzir a <b>guerra fiscal</b>.`,
      ]},
      { titulo: `Incidência`, itens: [
        `Sobre operações com <b>bens materiais ou imateriais, inclusive direitos, ou com serviços</b> ("bens" é bem mais amplo que "mercadorias").`,
        `Sobre a <b>importação</b>, por PF ou PJ, <b>ainda que não seja contribuinte habitual</b>, <b>qualquer que seja a finalidade</b>.`,
        `<b>Não incide</b> sobre <b>exportações</b> — mantidos e aproveitados os créditos.`,
        `<b>Não incide</b> sobre radiodifusão sonora e de sons e imagens de <b>recepção livre e gratuita</b>.`,
        `LC pode definir como sujeito passivo quem <b>concorrer</b> para a operação, ainda que <b>residente no exterior</b> (§3º).`,
      ]},
      { titulo: `Neutralidade e não cumulatividade`, itens: [
        `Informado pelo <b>princípio da neutralidade</b>.`,
        `<b>Não cumulativo amplo</b>: crédito sobre <b>todas</b> as aquisições, exceto <b>exclusivamente</b> as de uso ou consumo pessoal (definidas em LC) e as hipóteses da CF.`,
        `<b>Cálculo "por fora"</b>: não integra sua própria base nem a do <b>IS, Cofins, CBS e PIS</b>.`,
        `<b>Vedados</b> incentivos e benefícios fiscais ou financeiros e regimes diferenciados — salvo os previstos na própria CF.`,
        `Sempre que possível, valor informado <b>de forma específica no documento fiscal</b>.`,
      ]},
      { titulo: `Regimes específicos (§6º, II)`, itens: [
        `<b>Serviços financeiros, operações com bens imóveis, planos de assistência à saúde e concursos de prognósticos</b>.`,
        `Mnemônico: <mark>"FIS-Prog"</mark> → <b>F</b>inanceiros, <b>I</b>móveis, <b>S</b>aúde, <b>Prog</b>nósticos.`,
      ]},
      { titulo: `Cashback (devolução)`, itens: [
        `LC disporá sobre devolução do IBS a <b>pessoas físicas</b> (limites e beneficiários) para <b>reduzir desigualdades de renda</b>.`,
        `<b>Obrigatória</b> no fornecimento de <b>energia elétrica e GLP</b> (gás de cozinha) ao consumidor de <b>baixa renda</b> — pode ser concedida no momento da cobrança.`,
      ]},
    ],
    pegadinhas: [
      `"O IBS é instituído por lei ordinária de cada Estado" → <b>ERRADO</b>. Instituição: <b>LC</b>. Lei do ente só fixa <b>alíquota</b>.`,
      `"O IBS é devido ao Estado de origem" → <b>ERRADO</b>. É devido ao <b>destino</b>.`,
      `"O Senado fixa a alíquota do IBS de cada ente" → <b>ERRADO</b>. O Senado fixa a alíquota de <b>referência</b>, aplicada <b>só se</b> o ente não fixar a sua.`,
      `"A importação por PF que não é contribuinte habitual não sofre IBS" → <b>ERRADO</b>. Incide qualquer que seja a finalidade.`,
      `Cashback do IBS é <b>obrigatório</b> só para <b>energia elétrica e GLP</b> à baixa renda; nos demais casos depende de LC.`,
    ],
    leiSeca: [
      { ref: `Art. 156-A, caput`, texto: `[[Lei complementar]] instituirá imposto sobre bens e serviços de competência [[compartilhada]] entre Estados, Distrito Federal e Municípios.` },
      { ref: `§1º, caput`, texto: `O imposto será informado pelo princípio da [[neutralidade]].` },
      { ref: `§1º, II`, texto: `incidirá também sobre a importação de bens materiais ou imateriais, inclusive direitos, ou de serviços realizada por pessoa física ou jurídica, ainda que [[não seja sujeito passivo habitual]] do imposto, [[qualquer que seja a sua finalidade]];` },
      { ref: `§1º, III`, texto: `[[não incidirá]] sobre as exportações, assegurados ao exportador a [[manutenção e o aproveitamento dos créditos]];` },
      { ref: `§1º, V e VII`, texto: `cada ente federativo fixará sua alíquota própria por [[lei específica]]; (...) será cobrado pelo [[somatório]] das alíquotas do Estado e do Município de [[destino]] da operação;` },
      { ref: `§1º, VIII`, texto: `será não cumulativo, compensando-se o imposto devido com o montante cobrado sobre [[todas]] as operações nas quais seja adquirente (...), excetuadas [[exclusivamente]] as consideradas de [[uso ou consumo pessoal]] especificadas em lei complementar e as hipóteses previstas nesta Constituição;` },
      { ref: `§1º, IX`, texto: `não integrará sua própria base de cálculo nem a dos tributos previstos nos arts. 153, VIII, e 195, I, "b", IV e V, e do PIS ([[IS, Cofins, CBS e PIS]]);` },
      { ref: `§1º, XI`, texto: `não incidirá nas prestações de serviço de comunicação nas modalidades de radiodifusão sonora e de sons e imagens de [[recepção livre e gratuita]];` },
      { ref: `§1º, XII`, texto: `[[resolução do Senado Federal]] fixará [[alíquota de referência]] do imposto para cada esfera federativa, nos termos de lei complementar, que será aplicada se outra não houver sido estabelecida pelo próprio ente federativo;` },
      { ref: `§2º`, texto: `Para fins do disposto no §1º, V, o [[Distrito Federal]] exercerá as competências [[estadual e municipal]] na fixação de suas alíquotas.` },
      { ref: `§13`, texto: `A devolução de que trata o §5º, VIII, será [[obrigatória]] nas operações de fornecimento de [[energia elétrica]] e de [[gás liquefeito de petróleo]] ao consumidor de [[baixa renda]], podendo a lei complementar determinar que seja calculada e concedida no momento da cobrança da operação.` },
    ],
    flashcards: [
      { f: `Por qual norma o IBS é instituído?`, v: `<b>Lei complementar</b> (federal).` },
      { f: `Quem fixa a alíquota do IBS de cada ente, e por qual norma?`, v: `Cada ente, por <b>lei específica</b> (lei ordinária). O DF exerce as competências estadual e municipal.` },
      { f: `Qual o papel do Senado no IBS?`, v: `Fixa, por <b>resolução</b>, a <b>alíquota de referência</b> de cada esfera — aplicada se o ente não fixar a sua.` },
      { f: `Como se chega à alíquota do IBS numa operação?`, v: `<b>Somatório</b> das alíquotas do Estado e do Município de <b>destino</b>.` },
      { f: `Em quais casos o IBS NÃO incide?`, v: `<b>Exportações</b> (com manutenção de créditos) e <b>radiodifusão de recepção livre e gratuita</b>.` },
      { f: `Quais aquisições NÃO geram crédito de IBS?`, v: `<b>Exclusivamente</b> as de <b>uso ou consumo pessoal</b> (definidas em LC) e as hipóteses previstas na CF.` },
      { f: `O IBS integra a base de quais tributos?`, v: `De <b>nenhum</b> destes: sua própria, IS, Cofins, CBS e PIS.` },
      { f: `Quais os 4 regimes específicos do §6º, II?`, v: `Serviços <b>financeiros</b>, operações com bens <b>imóveis</b>, planos de <b>saúde</b> e concursos de <b>prognósticos</b>.` },
      { f: `Quando o cashback do IBS é obrigatório?`, v: `Fornecimento de <b>energia elétrica</b> e <b>GLP</b> ao consumidor de <b>baixa renda</b>.` },
      { f: `Qual princípio informa o IBS (§1º, caput)?`, v: `<b>Neutralidade</b>.` },
    ],
    questoes: [
      { tipo: `ce`, fonte: `CEBRASPE 2024 — Procurador Legislativo (CM Maceió)`,
        enunciado: `A CF, conforme a Reforma Tributária, determina que lei complementar instituirá imposto sobre bens e serviços de competência compartilhada entre estados, DF e municípios, o qual será cobrado pelo somatório das alíquotas do estado e do município destinatários da operação.`,
        resposta: true, comentario: `Art. 156-A, caput e §1º, VII: LC institui; cobrança pelo somatório das alíquotas do <b>destino</b>.` },
      { tipo: `ce`, fonte: `CEBRASPE 2024 — Auditor Fiscal (Pref. Mossoró)`,
        enunciado: `O IBS, cuja competência é compartilhada entre estados, DF e municípios, possui regime específico de tributação para serviços financeiros, operações com bens imóveis, planos de assistência à saúde e concursos de prognósticos.`,
        resposta: true, comentario: `Art. 156-A, §6º, II.` },
      { tipo: `me`, fonte: `VUNESP 2024 — Psicólogo Judiciário (TJ-SP)`,
        enunciado: `Assinale um dos pontos que compõem o texto da reforma aprovado pelo Senado.`,
        opcoes: [
          `Permissão para estados e municípios cobrarem impostos de entidades religiosas, ainda que tenham organizações assistenciais vinculadas.`,
          `Unificação dos tributos sobre mercadorias industrializadas, com arrecadação federal e redistribuição equânime aos municípios.`,
          `Redução da alíquota dos impostos sobre cigarros, bebidas alcoólicas e armas, para aumentar empregos.`,
          `Criação de cashbacks para devolução de impostos pagos por parcela da população no fornecimento de energia elétrica e gás de cozinha.`,
          `Estabelecimento do IVA, aumentando em 60% a taxação sobre grandes fortunas oriundas de herança.`,
        ], correta: 3, comentario: `Art. 156-A, §5º, VIII e §13: cashback obrigatório para energia elétrica e GLP à baixa renda. A imunidade religiosa foi <b>ampliada</b> (A errada).` },
      { tipo: `ce`, enunciado: `A importação de serviços por pessoa física que não seja sujeito passivo habitual do IBS não sofre a incidência do imposto quando destinada a uso pessoal.`, resposta: false,
        comentario: `Incide sobre a importação por PF ou PJ, ainda que não habitual, <b>qualquer que seja a finalidade</b> (§1º, II).` },
      { tipo: `ce`, enunciado: `Na ausência de lei do ente federativo fixando sua alíquota de IBS, aplica-se a alíquota de referência fixada por resolução do Senado Federal.`, resposta: true,
        comentario: `§1º, XII.` },
      { tipo: `ce`, enunciado: `O IBS integra a base de cálculo da CBS, mas não a sua própria.`, resposta: false,
        comentario: `O IBS não integra sua própria base nem a do IS, Cofins, <b>CBS</b> e PIS (§1º, IX).` },
      { tipo: `ce`, enunciado: `Lei complementar pode conceder benefícios fiscais de IBS a setores específicos, livremente, desde que aprovada por maioria absoluta.`, resposta: false,
        comentario: `É vedada a concessão de incentivos e benefícios, salvo as hipóteses previstas na <b>própria Constituição</b> (§1º, X).` },
      { tipo: `me`, enunciado: `Sobre o crédito de IBS, é correto afirmar:`,
        opcoes: [
          `Só gera crédito a aquisição de mercadorias que se integrem fisicamente ao produto.`,
          `Gera crédito a aquisição em todas as operações, excetuadas exclusivamente as de uso ou consumo pessoal definidas em LC e as hipóteses da CF.`,
          `Não há creditamento, pois o IBS é monofásico.`,
          `O crédito depende de autorização do Comitê Gestor em cada operação.`,
        ], correta: 1, comentario: `Não cumulatividade ampla — §1º, VIII.` },
      { tipo: `ce`, enunciado: `O Distrito Federal fixa apenas a parcela estadual da alíquota do IBS, cabendo a parcela municipal à União.`, resposta: false,
        comentario: `O DF exerce as competências <b>estadual e municipal</b> (§2º).` },
    ],
    lacunas: [
      { texto: `O IBS é instituído por {{lei complementar}} e cada ente fixa sua alíquota por {{lei específica|lei ordinaria|lei ordinária}}.` },
      { texto: `A alíquota de referência do IBS é fixada por {{resolução do Senado|resolução do Senado Federal|resolucao do senado}}.` },
      { texto: `O IBS é cobrado pelo {{somatório}} das alíquotas do Estado e do Município de {{destino}}.` },
      { texto: `O cashback é obrigatório nas operações de {{energia elétrica}} e de {{gás liquefeito de petróleo|GLP|gás de cozinha}} ao consumidor de baixa renda.` },
      { texto: `O IBS é informado pelo princípio da {{neutralidade}}.` },
    ],
    classificar: {
      pergunta: `Qual instrumento normativo cuida de cada ponto?`,
      grupos: [`Lei complementar`, `Lei ordinária / específica`, `Resolução do Senado`],
      itens: [
        { t: `Instituir o IBS`, g: 0 }, { t: `Instituir a CBS`, g: 0 }, { t: `Instituir o Imposto Seletivo`, g: 0 },
        { t: `Alíquota própria do IBS de cada ente`, g: 1 }, { t: `Alíquota da CBS`, g: 1 }, { t: `Alíquotas do Imposto Seletivo`, g: 1 },
        { t: `Alíquota de referência do IBS`, g: 2 },
        { t: `Hipóteses de cashback do IBS`, g: 0 }, { t: `Regimes específicos (financeiros, imóveis, saúde, prognósticos)`, g: 0 },
      ],
    },
  },

  /* ================================================================ 3 */
  {
    id: `cbs`,
    titulo: `CBS e regras comuns IBS/CBS`,
    resumoCurto: `Contribuição federal, mesmas regras do IBS, compras governamentais.`,
    artigos: `Art. 195, V e §§15-18 · Art. 149-B · Art. 149-C`,
    resumo: [
      { titulo: `CBS (art. 195, V)`, itens: [
        `Contribuição social <b>da União</b> sobre bens e serviços, <b>instituída por lei complementar</b>.`,
        `<b>Alíquota fixada em lei ordinária</b> (§15).`,
        `Cálculo <b>por fora</b>: não integra sua própria base nem a do <b>IS, IBS, Cofins e PIS</b> (§17).`,
        `<b>Lei</b> estabelecerá o <b>cashback</b> da CBS a pessoas físicas, para reduzir desigualdades (§18).`,
        `Aplicam-se à CBS diversas regras do IBS (art. 156-A) — §16.`,
      ]},
      { titulo: `Mesmas regras para IBS e CBS (art. 149-B)`, itens: [
        `<b>Fatos geradores, bases de cálculo, hipóteses de não incidência e sujeitos passivos</b>;`,
        `<b>Imunidades</b>;`,
        `<b>Regimes específicos, diferenciados ou favorecidos</b>;`,
        `<b>Não cumulatividade e creditamento</b>.`,
        `Mnemônico: <mark>"FIRN"</mark> → <b>F</b>atos/bases/sujeitos, <b>I</b>munidades, <b>R</b>egimes, <b>N</b>ão cumulatividade.`,
      ]},
      { titulo: `Imunidades de IBS e CBS (149-B, parágrafo único)`, itens: [
        `Ambos observam as imunidades de <b>impostos</b> do art. <b>150, VI</b>.`,
        `<b>Não</b> se aplica a ambos a imunidade das <b>contribuições</b> do art. 195, §7º (entidades beneficentes de assistência social).`,
        `Ou seja: a CBS, embora contribuição, segue as imunidades <b>de impostos</b>.`,
      ]},
      { titulo: `Compras governamentais (art. 149-C)`, itens: [
        `IBS e CBS sobre operações contratadas pela <b>administração direta, autarquias e fundações públicas</b> (inclusive importações): arrecadação <b>integralmente destinada ao ente contratante</b>.`,
        `Como: <b>alíquota zero</b> para os demais entes + <b>elevação equivalente</b> da alíquota do ente contratante.`,
        `Alíquotas podem ser <b>reduzidas de modo uniforme</b> (LC); LC pode prever exceções.`,
        `Nas <b>importações</b> desses entes, a imunidade recíproca é implementada assim, garantindo <b>igualdade</b> com as aquisições internas.`,
      ]},
    ],
    pegadinhas: [
      `"A alíquota da CBS deve ser fixada por lei complementar" → <b>ERRADO</b>. Instituição por LC; alíquota por <b>lei ordinária</b>.`,
      `"IBS e CBS observam a imunidade do art. 195, §7º" → <b>ERRADO</b>. Observam as do art. <b>150, VI</b> (impostos), <b>não</b> a do 195, §7º.`,
      `"Na compra governamental, o IBS é repartido entre todos os entes" → <b>ERRADO</b>. Vai <b>integralmente</b> ao ente contratante.`,
    ],
    leiSeca: [
      { ref: `Art. 195, V e §15`, texto: `(contribuição) sobre bens e serviços, nos termos de [[lei complementar]]. §15. A contribuição prevista no inciso V do caput poderá ter sua alíquota fixada em [[lei ordinária]].` },
      { ref: `Art. 195, §17`, texto: `A contribuição prevista no inciso V do caput não integrará sua própria base de cálculo nem a dos tributos previstos nos arts. 153, VIII, 156-A e 195, I, "b", e IV, e do PIS ([[IS, IBS, Cofins e PIS]]).` },
      { ref: `Art. 195, §18`, texto: `[[Lei]] estabelecerá as hipóteses de devolução da contribuição a [[pessoas físicas]], inclusive em relação a limites e beneficiários, com o objetivo de reduzir as [[desigualdades de renda]].` },
      { ref: `Art. 149-B`, texto: `Os tributos previstos nos arts. 156-A e 195, V, observarão as mesmas regras em relação a: I - [[fatos geradores, bases de cálculo, hipóteses de não incidência e sujeitos passivos]]; II - [[imunidades]]; III - [[regimes específicos, diferenciados ou favorecidos]] de tributação; IV - regras de [[não cumulatividade e de creditamento]].` },
      { ref: `Art. 149-B, parágrafo único`, texto: `Os tributos de que trata o caput observarão as imunidades previstas no art. [[150, VI]], não se aplicando a ambos os tributos o disposto no art. [[195, §7º]].` },
      { ref: `Art. 149-C, caput`, texto: `O produto da arrecadação do IBS e da CBS incidentes sobre operações contratadas pela administração pública direta, por autarquias e por fundações públicas, inclusive suas importações, será [[integralmente destinado ao ente federativo contratante]], mediante [[redução a zero]] das alíquotas devidas aos demais entes e equivalente [[elevação da alíquota]] do tributo devido ao ente contratante.` },
    ],
    flashcards: [
      { f: `CBS: instituição e alíquota — por quais normas?`, v: `Instituição por <b>lei complementar</b>; alíquota por <b>lei ordinária</b>.` },
      { f: `A CBS integra a base de quais tributos?`, v: `De <b>nenhum</b> destes: sua própria, IS, IBS, Cofins e PIS.` },
      { f: `Quais regras IBS e CBS devem ter iguais (art. 149-B)?`, v: `Fatos geradores, bases, não incidência e sujeitos passivos; imunidades; regimes específicos; não cumulatividade e creditamento.` },
      { f: `IBS e CBS observam quais imunidades?`, v: `As de <b>impostos</b> (art. 150, VI). <b>Não</b> a do art. 195, §7º.` },
      { f: `Para quem vai o IBS/CBS de uma compra feita por uma autarquia estadual?`, v: `<b>Integralmente ao ente contratante</b> (o Estado), via alíquota zero dos demais + elevação equivalente da dele.` },
      { f: `Quem disciplina o cashback da CBS?`, v: `<b>Lei</b> (§18) — diferente do IBS, em que é <b>lei complementar</b>.` },
    ],
    questoes: [
      { tipo: `ce`, enunciado: `IBS e CBS devem observar as mesmas regras quanto a fatos geradores, bases de cálculo, sujeitos passivos, imunidades, regimes específicos e não cumulatividade.`, resposta: true, comentario: `Art. 149-B.` },
      { tipo: `ce`, enunciado: `Aplica-se ao IBS e à CBS a imunidade das contribuições para a seguridade social prevista no art. 195, §7º.`, resposta: false, comentario: `O parágrafo único do 149-B afasta expressamente o 195, §7º; aplicam-se as imunidades do 150, VI.` },
      { tipo: `ce`, enunciado: `A alíquota da CBS poderá ser fixada em lei ordinária.`, resposta: true, comentario: `Art. 195, §15.` },
      { tipo: `ce`, enunciado: `A CBS integra a base de cálculo do IBS.`, resposta: false, comentario: `§17: não integra a base do IS, IBS, Cofins e PIS, nem a sua própria.` },
      { tipo: `me`, enunciado: `Um Município (administração direta) adquire serviços. Quanto ao IBS e à CBS incidentes, a EC 132 prevê que:`,
        opcoes: [
          `a arrecadação será dividida igualmente entre União, Estado e Município.`,
          `a operação é imune por força da imunidade recíproca.`,
          `o produto será integralmente destinado ao Município, com alíquota zero aos demais entes e elevação equivalente da alíquota municipal.`,
          `o produto será integralmente destinado à União.`,
        ], correta: 2, comentario: `Art. 149-C, caput.` },
    ],
    lacunas: [
      { texto: `A CBS é instituída por {{lei complementar}}, mas sua alíquota pode ser fixada em {{lei ordinária}}.` },
      { texto: `IBS e CBS observam as imunidades do art. {{150, VI|150 VI|150,VI}}, não se aplicando a eles o art. 195, §7º.` },
      { texto: `Nas compras da administração direta, autarquias e fundações, o IBS/CBS vai {{integralmente}} ao ente {{contratante}}.` },
    ],
    classificar: {
      pergunta: `O tributo integra a base de cálculo do outro?`,
      grupos: [`Integra`, `Não integra`],
      itens: [
        { t: `IS na base do IBS`, g: 0 }, { t: `IS na base da CBS`, g: 0 }, { t: `IS na base do ICMS`, g: 0 }, { t: `IS na base do ISS`, g: 0 },
        { t: `IBS na base da CBS`, g: 1 }, { t: `CBS na base do IBS`, g: 1 }, { t: `IBS na base do IS`, g: 1 },
        { t: `CBS na sua própria base`, g: 1 }, { t: `IS na sua própria base`, g: 1 }, { t: `IBS na base do PIS/Cofins`, g: 1 },
      ],
    },
  },

  /* ================================================================ 4 */
  {
    id: `comite`,
    titulo: `Comitê Gestor do IBS`,
    resumoCurto: `Competências administrativas, composição 27+27, quórum.`,
    artigos: `Art. 156-B`,
    resumo: [
      { titulo: `Competências (só administrativas!)`, itens: [
        `Estados, DF e Municípios exercem de forma integrada, <b>exclusivamente por meio do Comitê Gestor</b>:`,
        `I — <b>editar regulamento único</b> e <b>uniformizar</b> a interpretação e aplicação da legislação;`,
        `II — <b>arrecadar</b>, efetuar <b>compensações</b> e <b>distribuir</b> o produto entre os entes;`,
        `III — <b>decidir o contencioso administrativo</b>.`,
        `<b>Não</b> tem competência <b>legislativa</b>.`,
        `Mnemônico: <mark>"RAD"</mark> → <b>R</b>egulamentar, <b>A</b>rrecadar/distribuir, <b>D</b>ecidir contencioso.`,
      ]},
      { titulo: `Natureza e funcionamento`, itens: [
        `<b>Entidade pública sob regime especial</b>, com independência <b>técnica, administrativa, orçamentária e financeira</b>.`,
        `Financiado por <b>percentual do produto da arrecadação</b> destinado a cada ente.`,
        `<b>Controle externo</b>: pelos Estados, DF e Municípios.`,
        `Representação <b>paritária</b> na instância máxima; <b>alternância na presidência</b> entre o conjunto dos Estados+DF e o dos Municípios+DF.`,
        `Presidente deve ter <b>notórios conhecimentos de administração tributária</b>.`,
      ]},
      { titulo: `O que fica com os entes`, itens: [
        `<b>Fiscalização, lançamento, cobrança, representação administrativa e judicial</b>: administrações tributárias e procuradorias dos <b>Estados, DF e Municípios</b> (podem delegar/compartilhar). Ao Comitê cabe <b>coordenar</b>.`,
        `Competências exclusivas das carreiras são exercidas, no Comitê, por <b>servidores dessas carreiras</b>.`,
      ]},
      { titulo: `Composição da instância máxima`, itens: [
        `<b>27</b> membros: cada Estado + DF.`,
        `<b>27</b> membros: conjunto dos Municípios + DF, eleitos assim: <b>14</b> por votos de igual valor para cada Município; <b>13</b> por votos ponderados pela <b>população</b>.`,
      ]},
      { titulo: `Quórum de aprovação (cumulativo)`, itens: [
        `Estados+DF: <b>maioria absoluta</b> (14 de 27) <b>e</b> representantes de mais de <b>50% da população</b> do País;`,
        `<b>e</b> Municípios+DF: <b>maioria absoluta</b> (14 de 27).`,
      ]},
      { titulo: `Integração com a União`, itens: [
        `Comitê, RFB e PGFN <b>compartilharão informações</b> e buscarão <b>harmonizar</b> normas, interpretações, obrigações acessórias e procedimentos de IBS e CBS.`,
        `Podem implementar <b>soluções integradas</b>; LC <b>poderá</b> prever <b>integração do contencioso</b> de IBS e CBS.`,
      ]},
    ],
    pegadinhas: [
      `"O Comitê Gestor fiscaliza e lança o IBS" → <b>ERRADO</b>. Isso é dos entes; o Comitê <b>coordena</b>.`,
      `"O Comitê Gestor tem competência para legislar sobre o IBS" → <b>ERRADO</b>. Só competências <b>administrativas</b>.`,
      `"Controle externo pelo TCU" → <b>ERRADO</b>. Pelos <b>Estados, DF e Municípios</b>.`,
      `"14 eleitos por população e 13 por voto igual" → <b>INVERTIDO</b>. São <b>14 iguais</b> e <b>13 ponderados</b>.`,
      `Para os Estados, além da maioria absoluta, precisa de <b>mais de 50% da população</b>; para os Municípios, só maioria absoluta.`,
    ],
    leiSeca: [
      { ref: `Art. 156-B, caput`, texto: `Os Estados, o Distrito Federal e os Municípios exercerão de forma integrada, [[exclusivamente por meio do Comitê Gestor]] do IBS, (...) as seguintes competências [[administrativas]]: I - editar [[regulamento único]] e uniformizar a interpretação e a aplicação da legislação do imposto; II - [[arrecadar]] o imposto, efetuar as [[compensações]] e [[distribuir]] o produto da arrecadação; III - decidir o [[contencioso administrativo]].` },
      { ref: `§1º`, texto: `O Comitê Gestor, entidade pública sob [[regime especial]], terá independência [[técnica, administrativa, orçamentária e financeira]].` },
      { ref: `§2º, III e IV`, texto: `o Comitê Gestor será financiado por [[percentual do produto da arrecadação]] do imposto destinado a cada ente federativo; o controle externo será exercido pelos [[Estados, pelo Distrito Federal e pelos Municípios]];` },
      { ref: `§3º`, texto: `I - [[27]] membros, representando cada Estado e o DF; II - [[27]] membros, representando o conjunto dos Municípios e do DF: a) [[14]] representantes, com base nos votos de cada Município, com [[valor igual]] para todos; b) [[13]] representantes, com votos ponderados pelas respectivas [[populações]].` },
      { ref: `§4º`, texto: `Deliberações aprovadas se obtiverem, cumulativamente: I - Estados e DF: a) [[maioria absoluta]] de seus representantes; e b) representantes que correspondam a mais de [[50%]] da [[população do País]]; II - Municípios e DF: [[maioria absoluta]] de seus representantes.` },
      { ref: `§5º`, texto: `O Presidente do Comitê Gestor deverá ter [[notórios conhecimentos de administração tributária]].` },
    ],
    flashcards: [
      { f: `Quais as 3 competências do Comitê Gestor (art. 156-B)?`, v: `I) regulamento único e uniformização; II) arrecadar, compensar e distribuir; III) decidir o contencioso administrativo.` },
      { f: `Quem fiscaliza, lança e cobra o IBS?`, v: `As administrações tributárias e procuradorias dos <b>Estados, DF e Municípios</b>. O Comitê coordena.` },
      { f: `Natureza jurídica do Comitê Gestor?`, v: `<b>Entidade pública sob regime especial</b>, com independência técnica, administrativa, orçamentária e financeira.` },
      { f: `Como o Comitê é financiado? Quem faz o controle externo?`, v: `Percentual da arrecadação do IBS de cada ente. Controle externo: <b>Estados, DF e Municípios</b>.` },
      { f: `Composição da instância máxima?`, v: `27 (Estados+DF) + 27 (Municípios+DF: 14 por voto igual + 13 por voto ponderado pela população).` },
      { f: `Quórum para aprovar deliberação?`, v: `Cumulativo: Estados — maioria absoluta <b>e</b> &gt;50% da população; Municípios — maioria absoluta.` },
      { f: `Requisito do Presidente do Comitê?`, v: `<b>Notórios conhecimentos de administração tributária.</b>` },
    ],
    questoes: [
      { tipo: `me`, fonte: `FCC 2024 — Agente Técnico (MPE-AM)`,
        enunciado: `Considere: I. Editar regulamento único e uniformizar a interpretação e aplicação da legislação do imposto. II. Arrecadar o imposto, efetuar compensações e distribuir o produto entre Estados, DF e Municípios. III. Decidir o contencioso administrativo. São competências exercidas por meio do Comitê Gestor do IBS:`,
        opcoes: [`I, apenas.`, `I e II, apenas.`, `I e III, apenas.`, `II e III, apenas.`, `I, II e III.`], correta: 4,
        comentario: `Art. 156-B, I a III — as três.` },
      { tipo: `ce`, enunciado: `Compete ao Comitê Gestor do IBS a fiscalização e o lançamento do imposto.`, resposta: false,
        comentario: `§2º, V: fiscalização, lançamento, cobrança e representação são dos entes; o Comitê coordena.` },
      { tipo: `ce`, enunciado: `O controle externo do Comitê Gestor do IBS será exercido pelo Tribunal de Contas da União.`, resposta: false,
        comentario: `Pelos Estados, DF e Municípios (§2º, IV).` },
      { tipo: `ce`, enunciado: `Dos 27 representantes dos Municípios, 14 são eleitos com votos de valor igual para cada Município e 13 com votos ponderados pela população.`, resposta: true, comentario: `§3º, II.` },
      { tipo: `ce`, enunciado: `Para aprovação de deliberação, basta a maioria absoluta dos representantes dos Estados e a maioria absoluta dos representantes dos Municípios.`, resposta: false,
        comentario: `Do lado dos Estados também é preciso que os votos representem mais de <b>50% da população</b> do País (§4º, I, b).` },
      { tipo: `ce`, enunciado: `O Comitê Gestor é entidade pública sob regime especial e possui independência técnica, administrativa, orçamentária e financeira.`, resposta: true, comentario: `§1º.` },
    ],
    lacunas: [
      { texto: `A instância máxima tem {{27}} membros dos Estados+DF e {{27}} dos Municípios+DF.` },
      { texto: `Dos representantes municipais, {{14}} são eleitos por voto igual e {{13}} por voto ponderado pela população.` },
      { texto: `Do lado dos Estados, a aprovação exige maioria absoluta e representantes de mais de {{50%|50|cinquenta por cento}} da população do País.` },
      { texto: `O Comitê Gestor é entidade pública sob {{regime especial}}.` },
    ],
    classificar: {
      pergunta: `Quem exerce cada atividade relativa ao IBS?`,
      grupos: [`Comitê Gestor`, `Adm. tributárias / procuradorias dos entes`],
      itens: [
        { t: `Editar regulamento único`, g: 0 }, { t: `Uniformizar interpretação`, g: 0 }, { t: `Arrecadar o imposto`, g: 0 },
        { t: `Distribuir o produto da arrecadação`, g: 0 }, { t: `Decidir o contencioso administrativo`, g: 0 }, { t: `Coordenar a fiscalização entre os entes`, g: 0 },
        { t: `Fiscalização`, g: 1 }, { t: `Lançamento`, g: 1 }, { t: `Cobrança`, g: 1 }, { t: `Representação judicial`, g: 1 },
      ],
    },
  },

  /* ================================================================ 5 */
  {
    id: `seletivo`,
    titulo: `Imposto Seletivo (IS)`,
    resumoCurto: `Bens e serviços prejudiciais à saúde ou ao meio ambiente.`,
    artigos: `Art. 153, VIII e §6º`,
    resumo: [
      { titulo: `Competência e fato gerador`, itens: [
        `Competência da <b>União</b> — art. 153, VIII.`,
        `Incide sobre <b>produção, extração, comercialização ou importação</b> de bens e serviços <b>prejudiciais à saúde ou ao meio ambiente</b>.`,
        `<b>Instituído por lei complementar</b>.`,
      ]},
      { titulo: `As 7 regras do §6º`, itens: [
        `I — <b>Não incide</b> sobre <b>exportações</b> nem sobre operações com <b>energia elétrica e telecomunicações</b>.`,
        `II — Incide <b>uma única vez</b> sobre o bem ou serviço (monofásico).`,
        `III — <b>Não</b> integra sua própria base de cálculo.`,
        `IV — <b>Integra</b> a base do <b>ICMS, ISS, IBS e CBS</b>.`,
        `V — <b>Pode</b> ter o <b>mesmo fato gerador e base</b> de outros tributos.`,
        `VI — <b>Alíquotas em lei ordinária</b>: <b>específicas</b> (por unidade de medida) ou <b>ad valorem</b>.`,
        `VII — Na <b>extração</b>, cobrado <b>independentemente da destinação</b>, com alíquota <b>máxima de 1%</b> do valor de mercado.`,
      ]},
    ],
    pegadinhas: [
      `"O IS incide sobre energia elétrica, por ser poluente" → <b>ERRADO</b>. Energia elétrica e telecom estão <b>fora</b>.`,
      `"O IS não integra a base de outros tributos" → <b>ERRADO</b>. Integra a de ICMS, ISS, IBS e CBS (só não a própria).`,
      `"Alíquotas do IS por lei complementar" → <b>ERRADO</b>. Instituição por LC; <b>alíquotas por lei ordinária</b>.`,
      `"Na extração, o IS só incide se o produto for destinado ao mercado interno" → <b>ERRADO</b>. Independe da destinação (teto de 1%).`,
      `Ao contrário da regra geral, o IS <b>pode</b> ter o mesmo fato gerador e base de outros tributos.`,
    ],
    leiSeca: [
      { ref: `Art. 153, VIII`, texto: `(Compete à União instituir impostos sobre) produção, extração, comercialização ou importação de bens e serviços [[prejudiciais à saúde ou ao meio ambiente]], nos termos de [[lei complementar]].` },
      { ref: `§6º, I e II`, texto: `I - não incidirá sobre as [[exportações]] nem sobre as operações com [[energia elétrica]] e com [[telecomunicações]]; II - incidirá [[uma única vez]] sobre o bem ou serviço;` },
      { ref: `§6º, III a V`, texto: `III - [[não integrará]] sua própria base de cálculo; IV - [[integrará]] a base de cálculo dos tributos previstos nos arts. 155, II, 156, III, 156-A e 195, V ([[ICMS, ISS, IBS e CBS]]); V - [[poderá]] ter o mesmo fato gerador e base de cálculo de outros tributos;` },
      { ref: `§6º, VI e VII`, texto: `VI - terá suas alíquotas fixadas em [[lei ordinária]], podendo ser [[específicas]], por unidade de medida adotada, ou [[ad valorem]]; VII - na extração, o imposto será cobrado [[independentemente da destinação]], caso em que a alíquota máxima corresponderá a [[1%]] do valor de mercado do produto.` },
    ],
    flashcards: [
      { f: `Sobre o que incide o IS?`, v: `Produção, extração, comercialização ou importação de bens e serviços <b>prejudiciais à saúde ou ao meio ambiente</b>.` },
      { f: `Onde o IS NÃO incide?`, v: `<b>Exportações</b>, operações com <b>energia elétrica</b> e com <b>telecomunicações</b>.` },
      { f: `Quantas vezes o IS incide sobre o bem?`, v: `<b>Uma única vez.</b>` },
      { f: `O IS integra a base de quais tributos?`, v: `<b>ICMS, ISS, IBS e CBS</b> — mas não a sua própria.` },
      { f: `Como são fixadas as alíquotas do IS?`, v: `<b>Lei ordinária</b>; podem ser <b>específicas</b> (por unidade) ou <b>ad valorem</b>.` },
      { f: `Regra do IS na extração?`, v: `Cobrado <b>independentemente da destinação</b>; alíquota <b>máxima de 1%</b> do valor de mercado.` },
    ],
    questoes: [
      { tipo: `ce`, enunciado: `O Imposto Seletivo incidirá sobre operações com energia elétrica, dado seu impacto ambiental.`, resposta: false, comentario: `§6º, I: não incide sobre energia elétrica e telecomunicações.` },
      { tipo: `ce`, enunciado: `O Imposto Seletivo integrará a base de cálculo do IBS e da CBS.`, resposta: true, comentario: `§6º, IV: integra a base de ICMS, ISS, IBS e CBS.` },
      { tipo: `ce`, enunciado: `Embora instituído por lei complementar, o Imposto Seletivo terá alíquotas fixadas em lei ordinária, específicas ou ad valorem.`, resposta: true, comentario: `§6º, VI.` },
      { tipo: `ce`, enunciado: `É vedado ao Imposto Seletivo ter o mesmo fato gerador ou base de cálculo de outros tributos.`, resposta: false, comentario: `§6º, V: <b>poderá</b> ter.` },
      { tipo: `ce`, enunciado: `Na extração, o Imposto Seletivo será cobrado independentemente da destinação, com alíquota máxima de 1% do valor de mercado do produto.`, resposta: true, comentario: `§6º, VII.` },
      { tipo: `me`, enunciado: `Sobre o Imposto Seletivo, assinale a correta:`,
        opcoes: [
          `É de competência compartilhada entre União e Estados.`,
          `Incide em todas as etapas da cadeia, com direito a crédito.`,
          `Não incide sobre exportações.`,
          `Integra sua própria base de cálculo.`,
        ], correta: 2, comentario: `Federal, monofásico, não integra a própria base; não incide sobre exportações.` },
    ],
    lacunas: [
      { texto: `O IS não incide sobre exportações nem sobre operações com {{energia elétrica}} e com {{telecomunicações}}.` },
      { texto: `O IS incide {{uma única vez}} sobre o bem ou serviço.` },
      { texto: `Na extração, a alíquota máxima do IS é de {{1%|1|um por cento}} do valor de mercado.` },
      { texto: `As alíquotas do IS podem ser {{específicas}} (por unidade de medida) ou {{ad valorem}}.` },
    ],
    classificar: {
      pergunta: `Há incidência?`,
      grupos: [`Incide`, `Não incide`],
      itens: [
        { t: `IS na exportação de cigarros`, g: 1 }, { t: `IS sobre energia elétrica`, g: 1 }, { t: `IS sobre telecomunicações`, g: 1 },
        { t: `IS na extração de minério exportado`, g: 0 }, { t: `IS na importação de bebida alcoólica`, g: 0 },
        { t: `IBS na importação de serviço por PF não habitual`, g: 0 }, { t: `IBS na exportação`, g: 1 },
        { t: `IBS na TV aberta (recepção livre e gratuita)`, g: 1 }, { t: `IBS em operação com bem imóvel`, g: 0 },
      ],
    },
  },

  /* ================================================================ 6 */
  {
    id: `itcmd`,
    titulo: `ITCMD`,
    resumoCurto: `Qual Estado cobra, progressividade, não incidência.`,
    artigos: `Art. 155, I e §1º · EC 132 art. 16`,
    resumo: [
      { titulo: `Regra geral (art. 155, §1º)`, itens: [
        `Incide sobre transmissão <b>causa mortis e doação</b> de quaisquer bens e direitos (transmissões <b>não onerosas</b>).`,
        `<b>Imóveis</b>: Estado da <b>situação do bem</b> (doação e causa mortis).`,
        `<b>Móveis, títulos e créditos — causa mortis</b>: Estado onde era <b>domiciliado o de cujus</b> <mark>(novidade da EC 132; antes era onde se processava o inventário)</mark>.`,
        `<b>Móveis — doação</b>: Estado do <b>domicílio do doador</b>.`,
      ]},
      { titulo: `Casos com exterior (EC 132, art. 16 — até vir a LC)`, itens: [
        `LC deve regular quando o <b>doador</b> mora no exterior ou o <b>de cujus</b> tinha bens, morava ou teve inventário no exterior. Enquanto não vem:`,
        `<b>Imóvel</b>: Estado da situação do bem.`,
        `<b>Doador no exterior</b>: Estado do <b>donatário</b>; se o donatário também estiver no exterior → Estado <b>onde está o bem</b>.`,
        `<b>Bens do de cujus</b> (ainda que no exterior): Estado do <b>domicílio do de cujus</b>; se ele morava no exterior → Estado do <b>sucessor ou legatário</b>.`,
      ]},
      { titulo: `Progressividade e não incidência`, itens: [
        `<b>Será progressivo</b> (obrigatório) em razão do valor do <b>quinhão, legado ou doação</b>.`,
        `<b>Não incide</b> sobre transmissões e doações <b>para</b> instituições sem fins lucrativos de relevância pública e social (inclusive assistenciais/beneficentes de entidades religiosas e institutos científicos e tecnológicos) — e por elas realizadas para seus objetivos sociais — conforme condições de LC.`,
      ]},
    ],
    pegadinhas: [
      `"Causa mortis de bem móvel: ITCMD ao Estado onde se processar o inventário" → <b>ERRADO</b> (regra antiga). Agora: <b>domicílio do de cujus</b>.`,
      `"O ITCMD poderá ser progressivo" → cuidado: a CF diz que <b>SERÁ</b> progressivo.`,
      `Doador no exterior → olha o <b>donatário</b>. Donatário também no exterior → olha o <b>bem</b>.`,
      `De cujus no exterior → olha o <b>sucessor/legatário</b>.`,
    ],
    leiSeca: [
      { ref: `Art. 155, §1º, II`, texto: `relativamente a bens móveis, títulos e créditos, compete ao Estado onde era [[domiciliado o de cujus]], ou tiver domicílio o [[doador]], ou ao Distrito Federal;` },
      { ref: `Art. 155, §1º, VI`, texto: `[[será progressivo]] em razão do valor do [[quinhão, do legado ou da doação]];` },
      { ref: `Art. 155, §1º, VII`, texto: `[[não incidirá]] sobre as transmissões e as doações para as instituições [[sem fins lucrativos]] com finalidade de [[relevância pública e social]], inclusive as organizações assistenciais e beneficentes de entidades religiosas e institutos científicos e tecnológicos, e por elas realizadas na consecução dos seus objetivos sociais, observadas as condições estabelecidas em [[lei complementar]].` },
      { ref: `EC 132, art. 16`, texto: `Até que lei complementar regule o art. 155, §1º, III, o imposto competirá: I - bens imóveis: ao Estado da [[situação do bem]]; II - doador no exterior: a) ao Estado onde tiver domicílio o [[donatário]]; b) se o donatário também residir no exterior, ao Estado em que se encontrar o [[bem]]; III - bens do de cujus, ainda que situados no exterior, ao Estado onde [[era domiciliado]], ou, se domiciliado no exterior, onde tiver domicílio o [[sucessor ou legatário]].` },
    ],
    flashcards: [
      { f: `ITCMD de imóvel: qual Estado?`, v: `Estado da <b>situação do bem</b> — na doação e na causa mortis.` },
      { f: `ITCMD causa mortis de bem móvel: qual Estado (pós-EC 132)?`, v: `Estado onde era <b>domiciliado o de cujus</b>.` },
      { f: `ITCMD doação de bem móvel: qual Estado?`, v: `Estado do <b>domicílio do doador</b>.` },
      { f: `Doador mora no exterior (art. 16 EC): qual Estado?`, v: `Do <b>donatário</b>. Se o donatário também está no exterior → Estado onde está o <b>bem</b>.` },
      { f: `De cujus morava no exterior (art. 16 EC): qual Estado?`, v: `Do domicílio do <b>sucessor ou legatário</b>.` },
      { f: `O ITCMD é progressivo?`, v: `<b>Sim, obrigatoriamente</b> ("será"), pelo valor do quinhão, legado ou doação.` },
      { f: `Hipótese de não incidência do ITCMD criada pela EC 132?`, v: `Transmissões/doações para (e por) instituições sem fins lucrativos de relevância pública e social, nos termos de LC.` },
    ],
    questoes: [
      { tipo: `ce`, enunciado: `Após a EC 132/2023, o ITCMD relativo a bens móveis transmitidos causa mortis compete ao Estado onde se processar o inventário.`, resposta: false, comentario: `Compete ao Estado onde era <b>domiciliado o de cujus</b> (art. 155, §1º, II).` },
      { tipo: `ce`, enunciado: `O ITCMD será progressivo em razão do valor do quinhão, do legado ou da doação.`, resposta: true, comentario: `Art. 155, §1º, VI.` },
      { tipo: `ce`, enunciado: `Se o doador residir no exterior e o donatário no Brasil, o ITCMD sobre bem móvel caberá ao Estado de domicílio do donatário, até que sobrevenha a lei complementar.`, resposta: true, comentario: `EC 132, art. 16, II, a.` },
      { tipo: `ce`, enunciado: `Falecido domiciliado no exterior: o ITCMD sobre seus bens móveis caberá ao Estado onde tiver domicílio o sucessor ou legatário.`, resposta: true, comentario: `EC 132, art. 16, III.` },
      { tipo: `me`, enunciado: `Doação de quotas de empresa (bem móvel) por doador residente no exterior a donatário também residente no exterior. Pelo art. 16 da EC 132, o ITCMD compete:`,
        opcoes: [`ao Estado de domicílio do doador.`, `à União.`, `ao Estado em que se encontrar o bem.`, `não há incidência.`], correta: 2,
        comentario: `Art. 16, II, b: donatário no exterior → Estado em que se encontrar o bem.` },
      { tipo: `ce`, enunciado: `O ITCMD não incidirá sobre doações a instituições sem fins lucrativos com finalidade de relevância pública e social, observadas condições estabelecidas em lei complementar.`, resposta: true, comentario: `Art. 155, §1º, VII.` },
    ],
    lacunas: [
      { texto: `Causa mortis de bem móvel: ITCMD ao Estado onde era domiciliado o {{de cujus|falecido}}.` },
      { texto: `Doação de bem móvel: ITCMD ao Estado de domicílio do {{doador}}.` },
      { texto: `O ITCMD {{será}} progressivo em razão do valor do quinhão, do legado ou da doação.` },
    ],
    classificar: {
      pergunta: `Qual Estado cobra o ITCMD?`,
      grupos: [`Situação do bem`, `Domicílio do de cujus`, `Domicílio do doador`, `Domicílio do donatário`, `Sucessor / legatário`],
      itens: [
        { t: `Herança de apartamento em SP, falecido morava no RJ`, g: 0 },
        { t: `Doação de casa em MG por doador do PR`, g: 0 },
        { t: `Herança de ações, falecido morava na BA`, g: 1 },
        { t: `Doação de joias por doadora de GO a sobrinha de SC`, g: 2 },
        { t: `Doação de dinheiro por doador residente em Portugal a donatário do CE`, g: 3 },
        { t: `Herança de aplicações; falecido morava nos EUA; herdeiro mora em PE`, g: 4 },
      ],
    },
  },

  /* ================================================================ 7 */
  {
    id: `ipva-iptu`,
    titulo: `IPVA e IPTU`,
    resumoCurto: `IPVA sobre aquáticos e aéreos; IPTU atualizado pelo Executivo.`,
    artigos: `Art. 155, §6º · Art. 156, §1º, III`,
    resumo: [
      { titulo: `IPVA — nova abrangência`, itens: [
        `Incide sobre veículos automotores <b>terrestres, aquáticos e aéreos</b> (antes o STF entendia que só terrestres).`,
        `<b>Exceções</b> (não incide):`,
        `a) <b>aeronaves agrícolas</b> e de operador certificado para prestar <b>serviços aéreos a terceiros</b>;`,
        `b) <b>embarcações</b> de PJ com outorga de <b>transporte aquaviário</b>, ou de PF/PJ que pratique <b>pesca</b> industrial, artesanal, científica ou de subsistência;`,
        `c) <b>plataformas</b> que se locomovem na água por meios próprios (inclusive exploração econômica em águas territoriais e ZEE) e embarcações com essa finalidade;`,
        `d) <b>tratores e máquinas agrícolas</b>.`,
        `Mnemônico das exceções: <mark>"Agro, Pesca, Plataforma e Táxi-aéreo"</mark>.`,
      ]},
      { titulo: `IPVA — alíquotas diferenciadas`, itens: [
        `Pode ter alíquotas diferenciadas em função do <b>tipo, valor, utilização e impacto ambiental</b>.`,
        `Mnemônico: <mark>"TVUI"</mark> → <b>T</b>ipo, <b>V</b>alor, <b>U</b>tilização, <b>I</b>mpacto ambiental.`,
      ]},
      { titulo: `IPTU`, itens: [
        `Pode ter a <b>base de cálculo atualizada pelo Poder Executivo</b>, conforme <b>critérios estabelecidos em lei municipal</b>.`,
      ]},
    ],
    pegadinhas: [
      `"IPVA não incide sobre lanchas e jatinhos particulares" → <b>ERRADO</b> após a EC 132: incide sobre aquáticos e aéreos (salvo as exceções).`,
      `"IPTU: o Executivo atualiza a base livremente, por decreto" → <b>incompleto/errado</b>: atualiza conforme <b>critérios da lei municipal</b>.`,
      `"Alíquota do IPVA diferenciada pela origem do veículo" → <b>não</b> está na lista (tipo, valor, utilização, impacto ambiental).`,
    ],
    leiSeca: [
      { ref: `Art. 155, §6º, II`, texto: `(o IPVA) poderá ter alíquotas diferenciadas em função do [[tipo]], do [[valor]], da [[utilização]] e do [[impacto ambiental]];` },
      { ref: `Art. 155, §6º, III`, texto: `incidirá sobre a propriedade de veículos automotores [[terrestres, aquáticos e aéreos]], excetuados: a) [[aeronaves agrícolas]] e de operador certificado para prestar serviços aéreos a terceiros; b) embarcações de PJ que detenha outorga para prestar serviços de [[transporte aquaviário]] ou de PF ou PJ que pratique [[pesca]] industrial, artesanal, científica ou de subsistência; c) [[plataformas]] suscetíveis de se locomoverem na água por meios próprios (...); d) [[tratores e máquinas agrícolas]].` },
      { ref: `Art. 156, §1º, III`, texto: `(o IPTU poderá) ter sua base de cálculo atualizada pelo [[Poder Executivo]], conforme critérios estabelecidos em [[lei municipal]].` },
    ],
    flashcards: [
      { f: `Sobre quais veículos o IPVA incide após a EC 132?`, v: `<b>Terrestres, aquáticos e aéreos</b> (com exceções).` },
      { f: `Quais as 4 exceções do IPVA?`, v: `Aeronaves agrícolas/de serviço a terceiros; embarcações de transporte aquaviário ou pesca; plataformas que se locomovem na água; tratores e máquinas agrícolas.` },
      { f: `Em função de quê o IPVA pode ter alíquotas diferenciadas?`, v: `<b>Tipo, valor, utilização e impacto ambiental.</b>` },
      { f: `Quem pode atualizar a base de cálculo do IPTU?`, v: `O <b>Poder Executivo</b>, conforme critérios da <b>lei municipal</b>.` },
    ],
    questoes: [
      { tipo: `ce`, enunciado: `Com a EC 132/2023, o IPVA passou a incidir sobre veículos automotores aquáticos e aéreos, ressalvadas exceções como aeronaves agrícolas e tratores.`, resposta: true, comentario: `Art. 155, §6º, III.` },
      { tipo: `ce`, enunciado: `O IPVA poderá ter alíquotas diferenciadas em função do tipo, do valor, da utilização e do impacto ambiental do veículo.`, resposta: true, comentario: `Art. 155, §6º, II.` },
      { tipo: `ce`, enunciado: `A lancha de lazer de uma pessoa física está fora da incidência do IPVA.`, resposta: false, comentario: `Aquáticos passaram a ser tributados; a exceção é para transporte aquaviário outorgado e pesca.` },
      { tipo: `ce`, enunciado: `O IPTU poderá ter sua base de cálculo atualizada pelo Poder Executivo, conforme critérios estabelecidos em lei municipal.`, resposta: true, comentario: `Art. 156, §1º, III.` },
      { tipo: `me`, enunciado: `Está fora da incidência do IPVA, segundo a EC 132:`,
        opcoes: [`jet ski de pessoa física`, `helicóptero executivo de empresa`, `barco de pesca artesanal`, `motocicleta de entregador`], correta: 2,
        comentario: `Embarcações de quem pratica pesca (inclusive artesanal) são excetuadas.` },
    ],
    lacunas: [
      { texto: `O IPVA incide sobre veículos terrestres, {{aquáticos}} e {{aéreos}}.` },
      { texto: `A base de cálculo do IPTU pode ser atualizada pelo {{Poder Executivo|executivo|prefeito}}, conforme critérios da lei {{municipal}}.` },
    ],
    classificar: {
      pergunta: `Incide IPVA?`,
      grupos: [`Incide`, `Excetuado`],
      itens: [
        { t: `Lancha de lazer de pessoa física`, g: 0 }, { t: `Jatinho executivo de empresa`, g: 0 }, { t: `Jet ski particular`, g: 0 }, { t: `Carro de passeio`, g: 0 },
        { t: `Avião agrícola`, g: 1 }, { t: `Trator`, g: 1 }, { t: `Barco de pesca artesanal`, g: 1 },
        { t: `Plataforma de petróleo que se locomove na água`, g: 1 }, { t: `Balsa de PJ com outorga de transporte aquaviário`, g: 1 },
      ],
    },
  },

  /* ================================================================ 8 */
  {
    id: `imunidades`,
    titulo: `Imunidades recíproca e religiosa`,
    resumoCurto: `Correios na recíproca; entidades religiosas e suas assistenciais.`,
    artigos: `Art. 150, VI, "a" e "b" · §2º`,
    resumo: [
      { titulo: `Imunidade recíproca (150, VI, "a" e §2º)`, itens: [
        `Vedado instituir impostos sobre <b>patrimônio, renda ou serviços</b> uns dos outros.`,
        `Extensiva às <b>autarquias</b>, às <b>fundações instituídas e mantidas pelo Poder Público</b> e — novidade — à <b>empresa pública prestadora de serviço postal</b> (Correios).`,
        `Limite: patrimônio, renda e serviços <b>vinculados às finalidades essenciais</b> ou delas decorrentes.`,
      ]},
      { titulo: `Imunidade religiosa (150, VI, "b")`, itens: [
        `Antes: "templos de qualquer culto". Agora: <b>entidades religiosas e templos de qualquer culto, inclusive suas organizações assistenciais e beneficentes</b> — houve <b>ampliação</b>.`,
        `Alcança <b>impostos</b> — não taxas nem contribuições em geral.`,
        `<b>Atenção</b>: IBS e CBS seguem as imunidades do art. 150, VI (art. 149-B, parágrafo único) — então a CBS, embora contribuição, respeita essa imunidade.`,
      ]},
    ],
    pegadinhas: [
      `"A reforma restringiu a imunidade religiosa" → <b>ERRADO</b>. <b>Ampliou</b>: entidades religiosas + organizações assistenciais e beneficentes.`,
      `"A imunidade religiosa alcança taxas" → <b>ERRADO</b>. Só impostos.`,
      `"Toda empresa pública tem imunidade recíproca" → <b>ERRADO</b>. O texto expresso fala só da <b>prestadora de serviço postal</b>.`,
    ],
    leiSeca: [
      { ref: `Art. 150, VI, "b"`, texto: `(é vedado instituir impostos sobre) [[entidades religiosas]] e templos de qualquer culto, inclusive suas [[organizações assistenciais e beneficentes]];` },
      { ref: `Art. 150, §2º`, texto: `A vedação do inciso VI, "a", é extensiva às [[autarquias]] e às [[fundações instituídas e mantidas pelo poder público]] e à [[empresa pública prestadora de serviço postal]], no que se refere ao patrimônio, à renda e aos serviços [[vinculados a suas finalidades essenciais]] ou às delas decorrentes.` },
    ],
    flashcards: [
      { f: `A imunidade recíproca se estende a quem (§2º)?`, v: `Autarquias, fundações instituídas e mantidas pelo Poder Público e <b>empresa pública prestadora de serviço postal</b>.` },
      { f: `Quem a imunidade religiosa alcança após a EC 132?`, v: `<b>Entidades religiosas e templos</b> de qualquer culto, <b>inclusive suas organizações assistenciais e beneficentes</b>.` },
      { f: `A imunidade religiosa alcança taxas e contribuições?`, v: `Não — só <b>impostos</b>. Mas IBS e CBS seguem as imunidades do art. 150, VI.` },
    ],
    questoes: [
      { tipo: `ce`, enunciado: `A imunidade recíproca é extensiva à empresa pública prestadora de serviço postal, quanto ao patrimônio, renda e serviços vinculados a suas finalidades essenciais.`, resposta: true, comentario: `Art. 150, §2º.` },
      { tipo: `ce`, enunciado: `A EC 132/2023 restringiu a imunidade religiosa aos templos, excluindo as organizações assistenciais.`, resposta: false, comentario: `Ampliou: entidades religiosas e templos, inclusive suas organizações assistenciais e beneficentes.` },
      { tipo: `ce`, enunciado: `A imunidade religiosa impede a cobrança de taxa de coleta de lixo do templo.`, resposta: false, comentario: `Imunidade de <b>impostos</b>; não alcança taxas.` },
      { tipo: `ce`, enunciado: `Por força do art. 149-B, a CBS observa as imunidades previstas no art. 150, VI.`, resposta: true, comentario: `Parágrafo único do art. 149-B.` },
    ],
    lacunas: [
      { texto: `A imunidade recíproca estende-se à empresa pública prestadora de serviço {{postal}}.` },
      { texto: `A imunidade religiosa alcança entidades religiosas e templos, inclusive suas organizações {{assistenciais}} e {{beneficentes}}.` },
    ],
    classificar: {
      pergunta: `Está protegido pela imunidade?`,
      grupos: [`Imune`, `Não imune`],
      itens: [
        { t: `IPTU do templo`, g: 0 }, { t: `IPTU de imóvel da creche mantida pela igreja`, g: 0 }, { t: `IPTU de imóvel dos Correios usado no serviço postal`, g: 0 },
        { t: `IPVA de veículo de autarquia vinculado à finalidade`, g: 0 }, { t: `CBS sobre operação de entidade religiosa (149-B)`, g: 0 },
        { t: `Taxa de coleta de lixo do templo`, g: 1 }, { t: `Contribuição de melhoria sobre o templo`, g: 1 },
      ],
    },
  },

  /* ================================================================ 9 */
  {
    id: `simples-cosip-cide`,
    titulo: `Simples Nacional, COSIP e CIDE-Combustíveis`,
    resumoCurto: `IBS/CBS no Simples, créditos; nova COSIP; nova destinação da CIDE.`,
    artigos: `Art. 146, §§1º-3º · Art. 149-A · CIDE-Combustíveis`,
    resumo: [
      { titulo: `Simples Nacional (art. 146)`, itens: [
        `Regime único de arrecadação: <b>opcional</b>; condições de enquadramento podem <b>variar por Estado</b>; recolhimento <b>unificado e centralizado</b>, distribuição <b>imediata</b> (vedada retenção); arrecadação/fiscalização/cobrança compartilháveis, com <b>cadastro nacional único</b>.`,
        `O optante <b>pode</b> apurar e recolher <b>IBS e CBS fora do Simples</b> (pelo regime normal) — aí essas parcelas não são cobradas pelo regime único.`,
        `Se recolher IBS/CBS <b>pelo Simples</b>, enquanto durar a opção:`,
        `→ o <b>optante não</b> se apropria de créditos de IBS/CBS;`,
        `→ o <b>adquirente não optante</b> <b>pode</b> se creditar, no montante <b>equivalente ao cobrado</b> no regime único.`,
      ]},
      { titulo: `COSIP (art. 149-A)`, itens: [
        `Somente <b>Municípios e DF</b> podem instituir.`,
        `Custeia, expande e melhora a <b>iluminação pública</b> <b>e</b> — novidade — <b>sistemas de monitoramento para segurança e preservação de logradouros públicos</b>.`,
        `Observa legalidade e anterioridade (art. 150, I e III).`,
      ]},
      { titulo: `CIDE-Combustíveis — destinação`, itens: [
        `Subsídios a preços ou transporte de álcool combustível, gás natural e derivados de petróleo;`,
        `Projetos ambientais ligados à indústria do petróleo e do gás;`,
        `Programas de infraestrutura de transportes;`,
        `<b>Novidade</b>: subsídios a <b>tarifas de transporte público coletivo de passageiros</b>.`,
      ]},
    ],
    pegadinhas: [
      `"O optante pelo Simples que recolhe IBS/CBS pelo regime único pode tomar créditos" → <b>ERRADO</b>. Quem se credita é o <b>adquirente não optante</b>.`,
      `"O adquirente se credita pela alíquota cheia do IBS/CBS" → <b>ERRADO</b>. Credita o montante <b>equivalente ao cobrado</b> no regime único.`,
      `"Estados podem instituir COSIP" → <b>ERRADO</b>. Só Municípios e DF.`,
      `COSIP agora custeia também <b>monitoramento de segurança</b> de logradouros.`,
    ],
    leiSeca: [
      { ref: `Art. 146, §2º`, texto: `É [[facultado]] ao optante pelo regime único apurar e recolher os tributos previstos nos arts. 156-A e 195, V (IBS e CBS), nos termos estabelecidos nesses artigos, hipótese em que as parcelas a eles relativas [[não serão cobradas pelo regime único]].` },
      { ref: `Art. 146, §3º`, texto: `Na hipótese de o recolhimento do IBS e da CBS ser realizado por meio do regime único, enquanto perdurar a opção: I - [[não será permitida]] a apropriação de créditos pelo contribuinte optante; II - [[será permitida]] a apropriação de créditos pelo [[adquirente não optante]] (...), em montante [[equivalente ao cobrado]] por meio do regime único.` },
      { ref: `Art. 149-A`, texto: `Os [[Municípios e o Distrito Federal]] poderão instituir contribuição (...) para o custeio, a expansão e a melhoria do serviço de [[iluminação pública]] e de sistemas de [[monitoramento para segurança e preservação de logradouros públicos]], observado o disposto no art. 150, I e III.` },
    ],
    flashcards: [
      { f: `O optante do Simples pode recolher IBS/CBS fora do regime único?`, v: `<b>Sim</b>, é facultado — e essas parcelas deixam de ser cobradas pelo Simples.` },
      { f: `IBS/CBS recolhidos pelo Simples: quem pode tomar crédito?`, v: `<b>Não</b> o optante. <b>Sim</b> o adquirente não optante, no valor equivalente ao cobrado no regime único.` },
      { f: `Quem pode instituir COSIP e o que ela custeia agora?`, v: `<b>Municípios e DF</b>. Iluminação pública <b>e</b> sistemas de monitoramento para segurança de logradouros.` },
      { f: `Nova destinação da CIDE-Combustíveis trazida pela EC 132?`, v: `Subsídios a <b>tarifas de transporte público coletivo de passageiros</b>.` },
      { f: `Características do regime único (art. 146, §1º)?`, v: `Opcional; enquadramento diferenciado por Estado; recolhimento unificado e centralizado com distribuição imediata; arrecadação/fiscalização compartilháveis com cadastro nacional único.` },
    ],
    questoes: [
      { tipo: `ce`, enunciado: `É facultado ao optante pelo Simples Nacional apurar e recolher o IBS e a CBS pelo regime regular, caso em que tais parcelas não serão cobradas pelo regime único.`, resposta: true, comentario: `Art. 146, §2º.` },
      { tipo: `ce`, enunciado: `Recolhidos IBS e CBS por meio do Simples Nacional, o optante poderá apropriar-se dos créditos desses tributos.`, resposta: false, comentario: `§3º, I: não será permitida ao optante.` },
      { tipo: `ce`, enunciado: `O adquirente não optante de bens do optante que recolhe IBS/CBS pelo Simples pode apropriar crédito em montante equivalente ao cobrado no regime único.`, resposta: true, comentario: `§3º, II.` },
      { tipo: `ce`, enunciado: `Estados e DF podem instituir contribuição para custeio de iluminação pública e de sistemas de monitoramento de logradouros públicos.`, resposta: false, comentario: `Só <b>Municípios e DF</b> (art. 149-A).` },
      { tipo: `ce`, enunciado: `A EC 132 incluiu, entre as destinações da CIDE-Combustíveis, o pagamento de subsídios a tarifas de transporte público coletivo de passageiros.`, resposta: true, comentario: `Novidade apontada no material.` },
    ],
    lacunas: [
      { texto: `A COSIP só pode ser instituída pelos {{Municípios}} e pelo {{Distrito Federal|DF}}.` },
      { texto: `Pelo Simples, o adquirente {{não optante}} se credita em montante equivalente ao cobrado no regime único.` },
    ],
  },

  /* ================================================================ 10 */
  {
    id: `fndr`,
    titulo: `Fundo Nacional de Desenvolvimento Regional`,
    resumoCurto: `Recursos da União aos Estados/DF; pesos 30/70; TCU calcula.`,
    artigos: `Art. 159-A`,
    resumo: [
      { titulo: `Objetivo e destinação`, itens: [
        `Reduzir as <b>desigualdades regionais e sociais</b> (art. 3º, III), com entrega de recursos <b>da União aos Estados e ao DF</b> para:`,
        `I — estudos, projetos e obras de <b>infraestrutura</b>;`,
        `II — <b>fomento a atividades produtivas</b> com alto potencial de emprego e renda (inclui subvenções);`,
        `III — <b>desenvolvimento científico e tecnológico e inovação</b>.`,
      ]},
      { titulo: `Regras`, itens: [
        `<b>Vedada</b> retenção ou restrição ao recebimento.`,
        `Prioridade a projetos de <b>sustentabilidade ambiental e redução de emissões de carbono</b>.`,
        `A <b>decisão</b> sobre a aplicação cabe aos <b>Estados e DF</b>.`,
        `Rateio: <b>população (30%)</b> + coeficiente do <b>FPE</b> (art. 159, I, "a") <b>(70%)</b>.`,
        `O <b>TCU</b> regulamenta e calcula os coeficientes.`,
      ]},
    ],
    pegadinhas: [
      `"FNDR entrega recursos aos Municípios" → <b>ERRADO</b>. Aos <b>Estados e DF</b>.`,
      `"Pesos: 70% população e 30% FPE" → <b>INVERTIDO</b>. <b>30% população, 70% FPE</b>.`,
      `"Cabe à União decidir a aplicação" → <b>ERRADO</b>. Cabe aos Estados e DF.`,
    ],
    leiSeca: [
      { ref: `Art. 159-A, §4º`, texto: `Os recursos serão entregues aos Estados e ao DF de acordo com coeficientes individuais de participação: I - [[população]] do Estado ou do DF, com peso de [[30%]]; II - coeficiente individual de participação nos recursos do art. 159, I, "a" ([[FPE]]), com peso de [[70%]].` },
      { ref: `Art. 159-A, §5º`, texto: `O [[Tribunal de Contas da União]] será o órgão responsável por regulamentar e calcular os coeficientes individuais de participação.` },
    ],
    flashcards: [
      { f: `O FNDR entrega recursos de quem para quem?`, v: `Da <b>União</b> para os <b>Estados e DF</b>.` },
      { f: `Pesos dos coeficientes do FNDR?`, v: `<b>30% população</b> + <b>70% coeficiente do FPE</b>.` },
      { f: `Quem calcula os coeficientes do FNDR?`, v: `O <b>TCU</b>.` },
      { f: `Que projetos o FNDR prioriza?`, v: `Sustentabilidade ambiental e redução de emissões de carbono.` },
    ],
    questoes: [
      { tipo: `ce`, enunciado: `O FNDR entrega recursos da União aos Municípios, distribuídos conforme o FPM.`, resposta: false, comentario: `Aos <b>Estados e DF</b>, com peso de 70% do coeficiente do <b>FPE</b> e 30% da população.` },
      { tipo: `ce`, enunciado: `Cabe ao Tribunal de Contas da União regulamentar e calcular os coeficientes individuais de participação do FNDR.`, resposta: true, comentario: `Art. 159-A, §5º.` },
      { tipo: `ce`, enunciado: `Os Estados e o DF decidem a aplicação dos recursos do FNDR, priorizando projetos de sustentabilidade ambiental e redução de carbono.`, resposta: true, comentario: `§§2º e 3º.` },
    ],
    lacunas: [
      { texto: `No FNDR, a população pesa {{30%|30}} e o coeficiente do FPE pesa {{70%|70}}.` },
      { texto: `Os coeficientes do FNDR são calculados pelo {{TCU|Tribunal de Contas da União}}.` },
    ],
  },

  ],
});
