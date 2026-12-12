/* LTC · Tópico 01 — IBS e CBS: incidência, não incidência, imunidades e fato gerador (LC 214/2025, arts. 1º a 10).
   Fonte: Estratégia Concursos, LTC Aula 01 (PDF simplificado) — teoria, exemplos e questões comentadas.
   bl(texto, lateral) = um bloco com a coluna de texto e a coluna lateral. */
(function () {
  const bl = (tx, la = "") => `<div class="bl"><div class="tx">${tx}</div><aside class="la">${la}</aside></div>`;
  const larg = (html) => `<div class="largo">${html}</div>`;
  const sec = (n, t) => `<h2 id="s${n.replace(".", "-")}"><span class="n">${n}</span>${t}</h2>`;
  const lei = (t) => `<p class="lref">${t}</p>`;
  const np = (t) => `<p class="np"><b>NA PROVA</b>${t}</p>`;
  const rem = (t) => `<p class="rem">${t}</p>`;
  const art = (html) => `<div class="juris">${html}</div>`;
  const { caiu, pega, memo } = EST;
  const INED = "Inédita · Estratégia · LTC Aula 01";

  EST.topico({
    materia: "ltc",
    id: "ibs-cbs-incidencia",
    numero: "01",
    edital: { fora: true, nota: "A Reforma Tributária (IBS, CBS, LC 214/2025) não consta no edital SEF-MG 2022, que é anterior a ela. O ICMS de Minas cai em Legislação Tributária de MG e Direito Tributário II." },
    titulo: "IBS e CBS: incidência e fato gerador",
    subtitulo: "LC 214/2025, arts. 1º a 10 — conceitos, incidência, não incidência, imunidades e momento do fato gerador",
    lead: "O que a LC 214/2025 manda tributar, o que deixa de fora e em que instante nasce a obrigação: a base de todo o resto do IBS e da CBS.",
    secoes: [
      ["1.1", "Instituição e neutralidade"],
      ["1.2", "Conceitos do art. 3º"],
      ["1.3", "Incidência: operações onerosas"],
      ["1.4", "Incidência sem onerosidade"],
      ["1.5", "Não incidência"],
      ["1.6", "Vários fornecimentos e benefícios"],
      ["1.7", "Imunidades"],
      ["1.8", "Momento do fato gerador"],
    ],
    base: ["LC 214/2025, arts. 1º a 10 (com a LC 227/2026)", "CF, arts. 149-B, 150, VI, 156-A e 195, V", "ADCT, art. 124, parágrafo único", "CTN, art. 14"],
    // "Para fixar": frase-resumo + palavras-chave no fim de cada seção
    fixas: {
      "1.1": ["A <b>LC 214/2025</b> instituiu o <b>IBS</b> (Estados, DF e Municípios, compartilhado) e a <b>CBS</b> (União) por lei complementar única, guiados pela <b>neutralidade</b> — que admite exceções.",
        ["LC 214/2025","IBS compartilhado","CBS da União","neutralidade"]],
      "1.2": ["<b>Bem</b> inclui direitos; <b>serviço</b> é tudo o que não for bem; <b>fornecer</b> inclui só disponibilizar; e o IBS vai para o local do <b>destinatário</b>, não de quem paga.",
        ["serviço residual","fornecimento","fornecedor · adquirente · destinatário","energia = bem material"]],
      "1.3": ["Incide sobre operação <b>onerosa</b> (lista exemplificativa), inclusive com <b>ativo não circulante</b> e atividade <b>não habitual</b>; validade do negócio e <b>lucro</b> são irrelevantes.",
        ["onerosidade","lista exemplificativa","ativo não circulante","lucro irrelevante"]],
      "1.4": ["Sem onerosidade, incide quando a empresa <b>tomou crédito</b> e dá o bem de graça: sócios, empregados, <b>brindes</b>, partes relacionadas — pelo <b>valor de mercado</b>. Bonificação incondicional na nota não entra (salvo <b>ad rem</b>).",
        ["crédito exige débito","brinde sempre","bonificação ≠ brinde","valor de mercado","parte relacionada"]],
      "1.5": ["Não incide sobre <b>trabalho</b> do empregado e do administrador, <b>transferência</b> entre estabelecimentos (com NF-e), participações, <b>reorganizações</b>, dividendos e <b>doação</b> sem contraprestação.",
        ["empregado","transferência com NF-e","reorganização","doação: tributa ou estorna"]],
      "1.6": ["Vários fornecimentos numa operação: <b>especifique</b> cada um, salvo <b>mesmo tratamento</b> ou fornecimento <b>principal + acessório</b>; benefícios seguem a ordem <b>zero → suspensão → isenção → diferimento → redução</b>.",
        ["especificar","principal e acessório","ordem dos benefícios","não soma reduções"]],
      "1.7": ["Imunidade protege o <b>fornecimento</b>, nunca a <b>aquisição</b>; ente público só nas <b>finalidades essenciais</b> e sem tarifa; a <b>CBS</b> aproveita as imunidades dos impostos.",
        ["exportação","templos · partidos · livros","finalidade essencial","aquisição não é imune"]],
      "1.8": ["Fato gerador no <b>fornecimento</b> (serviço: <b>término</b>); transporte iniciado no País: <b>início</b>; carga do exterior: término; compra pública: <b>pagamento</b>; antecipação acerta no fornecimento.",
        ["fornecimento","serviço = término","passageiro = início","compra pública = pagamento","antecipação"]],
    },

    corpo: () => [
      /* ------------------------------------------------------------ 1.1 */
      bl(`${sec("1.1", "Instituição e neutralidade")}
        ${art(`<p><b>Art. 1º</b> Ficam instituídos: I — o <b>Imposto sobre Bens e Serviços (IBS)</b>, de competência compartilhada entre Estados, Municípios e Distrito Federal (CF, art. 156-A); e II — a <b>Contribuição Social sobre Bens e Serviços (CBS)</b>, de competência da União (CF, art. 195, V).</p>`)}
        <p>A Constituição não cria tributos: ela distribui competências. A EC 132/2023 deu a competência e exigiu, no ADCT (art. 124, parágrafo único), que IBS e CBS fossem instituídos por <mark>lei complementar nacional única</mark>. A LC 214/2025 cumpriu o comando e criou, de uma vez, o IBS, a CBS e o Imposto Seletivo.</p>
        <p>É a grande diferença em relação ao ICMS, que cada Estado instituía por lei própria. O IBS nasce uniforme em todo o país: Estados, DF e Municípios <b>não legislam sobre ele</b>, salvo para fixar as próprias <b>alíquotas</b>.</p>`,
        `<p class="espaco"></p>${np("IBS substitui ICMS e ISS; CBS substitui PIS e Cofins. IPTU, ITR, ITCD e ITBI continuam existindo.")}`),
      bl(`${art(`<p><b>Art. 2º</b> O IBS e a CBS são informados pelo <b>princípio da neutralidade</b>, segundo o qual esses tributos devem evitar distorcer as decisões de consumo e de organização da atividade econômica, observadas as exceções previstas na Constituição Federal e nesta Lei Complementar.</p>`)}
        <p>Neutralidade quer dizer: o tributo não deve ser o motivo de o consumidor escolher um produto em vez de outro, nem de a empresa se organizar desta ou daquela forma. Mas ela <mark>não é absoluta</mark> — a própria lei ressalva as exceções da CF e da LC (regimes diferenciados, reduções de alíquota, Imposto Seletivo).</p>`,
        `${lei("LC 214/2025, art. 2º")}`),
      bl(caiu({ fonte: INED, tipo: "me", enunciado: "Com base na LC 214/25, assinale a alternativa correta sobre os tributos instituídos pela legislação:",
        opcoes: ["O IBS e a CBS são de competência exclusiva da União.", "O IBS substituiu o ICMS e o ISS e é de competência compartilhada entre Estados, Municípios e DF, enquanto a CBS é de competência da União.", "O IBS e a CBS foram instituídos para substituir IPTU e ITR.", "O IBS e a CBS são de competência estadual e municipal, respectivamente.", "A CBS é um imposto estadual e o IBS é federal, ambos regulados pelo CTN."], correta: 1,
        comentario: "Art. 1º: IBS de competência compartilhada (Estados, DF e Municípios), CBS da União. IPTU e ITR continuam existindo. A CBS é contribuição federal." })),

      /* ------------------------------------------------------------ 1.2 */
      bl(`${sec("1.2", "Conceitos do art. 3º")}
        <p>O art. 3º é o dicionário da lei. A base é ampla: <b>bem</b> é tudo o que envolva bens móveis ou imóveis, materiais ou imateriais, <b>inclusive direitos</b> (licença de software, direito autoral); <b>serviço</b> é, por exclusão, <mark>tudo o que não for bem</mark> — conceito residual autorizado pela CF (art. 156-A, § 8º).</p>
        <p>Acabou a velha divisão do ICMS/ISS entre “operação” (mercadoria) e “prestação” (serviço): agora tudo é <b>fornecimento</b> — entregar ou <b>disponibilizar</b> o bem material; instituir, ceder, licenciar ou disponibilizar o bem imaterial; prestar ou disponibilizar o serviço. A mera disponibilização já é fornecimento, ainda que o destinatário não use.</p>`,
        `${lei("LC 214/2025, art. 3º, I e II")}<p class="espaco"></p>${np("Energias com valor econômico (não só a elétrica) equiparam-se a bens <b>materiais</b> — § 1º.")}${rem("LC 227/2026 incluiu o § 3º: locação, arrendamento e cessão temporária são operações com bens.")}`),
      larg(`<table class="tab"><thead><tr><th>Figura</th><th>Quem é</th><th>Ponto de prova</th></tr></thead><tbody>
        <tr><td>Fornecedor</td><td>PF ou PJ, residente no País ou no exterior, que realiza o fornecimento</td><td>Inclui entes <b>sem personalidade</b>: sociedade em comum, SCP, consórcio, condomínio, fundo de investimento. Ser fornecedor ≠ ser contribuinte</td></tr>
        <tr><td>Adquirente</td><td>Quem está obrigado a pagar ou a dar a contraprestação</td><td>Se um terceiro paga por conta e ordem, o adquirente continua sendo aquele por conta de quem se paga</td></tr>
        <tr><td>Destinatário</td><td>A quem o bem ou serviço é fornecido</td><td>Pode ou não ser o adquirente. Define, em regra, <b>para qual Estado e Município vai o IBS</b></td></tr>
      </tbody></table>`),
      bl(`<h3>Exemplo: o notebook de presente</h3>
        <p>Dimulé, de Curitiba, compra um notebook da COMPUTEC, de São Paulo, e pede que seja entregue à mãe, Ana, em Niterói. <b>Fornecedor</b>: COMPUTEC (a transportadora fornece só o serviço de transporte). <b>Adquirente</b>: Dimulé, que paga. <b>Destinatária</b>: Ana, que recebe. O IBS vai para <mark>Niterói e o Rio de Janeiro</mark>, onde o bem foi entregue — não para onde mora quem pagou.</p>
        <p>Se Dimulé compra para si, é adquirente e destinatário: IBS para Curitiba e Paraná. Se a irmã Cristiane reserva o notebook e Dimulé apenas faz o PIX por ela, a adquirente continua sendo <b>Cristiane</b>.</p>`,
        `<p class="espaco"></p>${np("Para a CBS a distinção quase não importa: ela vai inteira para a União.")}${rem("Condomínio edilício, consórcio e SCP são fornecedores, mas não contribuintes (art. 26), salvo importação ou opção.")}`),

      /* ------------------------------------------------------------ 1.3 */
      bl(`${sec("1.3", "Incidência: operações onerosas")}
        ${art(`<p><b>Art. 4º</b> O IBS e a CBS incidem sobre <b>operações onerosas</b> com bens ou com serviços. <b>§ 1º</b> As operações não onerosas serão tributadas nas hipóteses <b>expressamente previstas</b> nesta Lei Complementar.</p>`)}
        <p>Onerosa é a operação com <b>contraprestação</b>, financeira ou não: pagar um bem prestando um serviço é permuta, e as duas pontas são fato gerador. O § 2º dá uma lista <mark>exemplificativa</mark> de operações onerosas:</p>
        <ul class="pt">
          <li>compra e venda, troca ou permuta, dação em pagamento e demais alienações;</li>
          <li>locação; licenciamento, concessão, cessão;</li>
          <li>mútuo oneroso; doação <b>com</b> contraprestação em benefício do doador;</li>
          <li>instituição onerosa de direitos reais; arrendamento, inclusive mercantil;</li>
          <li>prestação de serviços.</li>
        </ul>
        <p>Locação e arrendamento mercantil, que escapavam do ICMS e do ISS, agora são alcançados.</p>`,
        `${lei("LC 214/2025, art. 4º, caput, §§ 1º e 2º")}<p class="espaco"></p>${np("“O IBS só incide sobre operações onerosas” — errado: as não onerosas são tributadas quando a lei prevê (brindes, art. 5º).")}`),
      bl(`<p>O § 4º amplia ainda mais: incide sobre <b>qualquer</b> operação do contribuinte, inclusive com <mark>ativo não circulante</mark> e em <mark>atividade não habitual</mark>. A fábrica de roupas que vende uma máquina de costura antiga paga IBS/CBS; a loja de celulares que revende um lote ocasional de videogames também.</p>
        <p>Mas a pessoa física contribuinte “não é contribuinte o tempo todo” (§ 6º, incluído pela LC 227/2026): o designer que vende o equipamento de trabalho age como contribuinte; quando vende o <b>carro de uso pessoal</b>, segue as regras de não contribuinte.</p>`,
        `${lei("Art. 4º, §§ 4º e 6º")}`),
      bl(memo("O que é irrelevante para a incidência (art. 4º, § 3º)", `<ul>
          <li>o <b>título jurídico</b> pelo qual o fornecedor tem a posse do bem;</li>
          <li>a espécie, a forma, a <b>validade jurídica</b> e os efeitos do negócio — o contrato verbal inválido de 100 notebooks é tributado;</li>
          <li>a obtenção de <b>lucro</b> — vender a preço de custo é tributado;</li>
          <li>o cumprimento de <b>exigências legais</b>, regulamentares ou administrativas.</li></ul>
        <p>E o § 5º: a incidência do IBS/CBS <b>não altera a base de cálculo do ITCD nem do ITBI</b>.</p>`),
        `<p class="espaco"></p>${np("A realidade econômica prevalece sobre a forma jurídica.")}`),
      bl(caiu({ fonte: "CEBRASPE · SEFAZ-RN · 2026", tipo: "me", enunciado: "No que se refere à hipótese de incidência do IBS e da CBS, considerada a LC 214/2025, assinale a opção correta.",
        opcoes: ["O cumprimento de exigências legais, regulamentares ou administrativas pelos fornecedores é requisito essencial para a incidência.", "O IBS e a CBS não incidem sobre operações não onerosas, pois a onerosidade é pressuposto fundamental.", "Não incide IBS nem CBS sobre fornecimento de serviços por pessoas físicas em decorrência de sua atuação como administradores ou membros de conselhos de administração e fiscal de empresas contribuintes.", "No fornecimento de diferentes bens e serviços numa mesma operação, é obrigatória a especificação de cada fornecimento, ainda que todos tenham o mesmo tratamento tributário.", "A incidência do IBS e da CBS sobre compra e venda de imóveis impacta a base de cálculo do ITBI."], correta: 2,
        comentario: "C repete o art. 6º, I, b. A: o cumprimento de exigências é irrelevante (art. 4º, § 3º, IV). B: não onerosas são tributadas quando a lei prevê (§ 1º). D: mesmo tratamento dispensa a especificação (art. 7º, I). E: não altera o ITBI (art. 4º, § 5º)." })),

      /* ------------------------------------------------------------ 1.4 */
      bl(`${sec("1.4", "Incidência sem onerosidade")}
        <p>O art. 5º fecha as portas por onde o crédito poderia escapar. A lógica é uma só: <mark>se a empresa tomou crédito na entrada, a saída precisa ser tributada</mark> — crédito sem débito correspondente é vedado pela própria CF. Incide IBS/CBS sobre:</p>
        <ul class="pt">
          <li><b>fornecimento gratuito ou abaixo do valor de mercado</b> de bens adquiridos com crédito ou produzidos pelo contribuinte, para o próprio contribuinte pessoa física, sócios, acionistas, administradores, conselheiros, <b>empregados</b> e seus parentes até o <b>3º grau</b>;</li>
          <li><b>brindes e bonificações</b>;</li>
          <li>transmissão a sócio ou acionista <b>fora do regime regular</b>, por devolução de capital ou dividendos <i>in natura</i>, de bens que deram crédito;</li>
          <li>demais fornecimentos gratuitos ou abaixo do mercado a <b>parte relacionada</b>.</li>
        </ul>
        <p>Nesses casos a base é o <b>valor de mercado</b>, não o preço simbólico.</p>`,
        `${lei("LC 214/2025, art. 5º, I a IV e § 9º")}<p class="espaco"></p>${rem("A LC 227/2026 detalhou o inciso I, antes aberto.")}${np("Parte relacionada: uma parte sob influência da outra a ponto de fixar condições diferentes das de mercado (§ 2º).")}`),
      bl(pega("Nem todo benefício a empregado é tributado", [
        "Bens e serviços usados <b>preponderantemente na atividade econômica</b> ficam fora (§ 8º): uniformes, EPIs, alimentação no estabelecimento durante a jornada, saúde e creche no local, plano de saúde e auxílio-alimentação de acordo ou convenção coletiva.",
        "Uso <b>temporário</b> (o carro da empresa com o administrador): o regulamento pode criar critérios simplificados e opcionais (§ 10).",
      ])),
      bl(`<h3>Brinde × bonificação</h3>
        <p><b>Brinde</b> é o bem dado de graça a cliente ou parceiro como estratégia comercial — o relógio na compra do perfume. É <mark>sempre tributado</mark>: o custo entra no preço dos produtos. <b>Bonificação</b> é quantidade extra do próprio produto vendido — compre 10 camisetas, leve 12. Ela <b>não</b> é tributada se constar do documento fiscal e não depender de evento posterior: equivale a um <b>desconto incondicional</b>. A exceção da exceção: bem sujeito a <b>alíquota ad rem</b> (por unidade, como R$ 1 por litro) — aí a bonificação é tributada mesmo assim.</p>`,
        `${lei("Art. 5º, II e § 1º")}<p class="espaco"></p>${rem("No ICMS, o desconto incondicional saía da base, mas a bonificação ficava — incoerência que a LC 214 corrigiu.")}`),
      bl(caiu({ fonte: INED, tipo: "me", enunciado: "A Alfa S.A., fabricante de cosméticos, distribui brindes promocionais em eventos e campanhas. Considerando a LC 214/25:",
        opcoes: ["Não incidem IBS e CBS, pois não há contraprestação financeira.", "A distribuição de brindes está sujeita ao IBS e à CBS, ainda que não haja contraprestação direta.", "Os brindes só são tributados se houver bonificação associada à venda de outro produto.", "O brinde só é tributado se destinado a pessoa jurídica.", "IBS e CBS incidem apenas sobre bens vendidos, não alcançando operações gratuitas."], correta: 1,
        comentario: "O art. 5º, II tributa expressamente brindes e bonificações, sem exigir contraprestação nem distinguir o destinatário." })),

      /* ------------------------------------------------------------ 1.5 */
      bl(`${sec("1.5", "Não incidência")}
        <p>O art. 6º lista o que <b>não é fato gerador</b>. Para a prova, vale guardar os grupos:</p>`,
        `${lei("LC 214/2025, art. 6º, I a XII")}`),
      larg(`<table class="tab"><thead><tr><th>Não incide sobre</th><th>Detalhe</th></tr></thead><tbody>
        <tr><td>Trabalho de pessoa física</td><td>Serviço do <b>empregado</b>; atuação como <b>administrador</b> ou membro de conselho de administração, fiscal e comitês</td></tr>
        <tr><td>Transferência entre estabelecimentos</td><td>Do <b>mesmo contribuinte</b>, mas com emissão obrigatória de documento fiscal eletrônico</td></tr>
        <tr><td>Participações societárias</td><td>Baixa, liquidação e alienação de participação</td></tr>
        <tr><td>Reorganizações</td><td>Fusão, cisão, incorporação, integralização e devolução de capital</td></tr>
        <tr><td>Rendimentos financeiros</td><td>Salvo no regime específico de serviços financeiros</td></tr>
        <tr><td>Dividendos e JCP</td><td>Também juros pagos por cooperativas e resultado de avaliação de participações</td></tr>
        <tr><td>Títulos e valores mobiliários</td><td>Salvo regime de serviços financeiros</td></tr>
        <tr><td>Doações</td><td><b>Sem</b> contraprestação em benefício do doador</td></tr>
        <tr><td>Recursos públicos a OSCs</td><td>Termos de fomento, colaboração, convênios, contratos de gestão etc., para entidades sem fins lucrativos</td></tr>
        <tr><td>Cooperativas</td><td>Destinação aos fundos obrigatórios; repasses e sobras aos associados</td></tr>
        <tr><td>Contribuições associativas</td><td>Estatutárias, <b>não contraprestacionais</b>, de associações sem fins econômicos que cumpram o art. 14 do CTN (LC 227/2026)</td></tr>
      </tbody></table>`),
      bl(`<p>Duas travas evitam abuso. Primeiro, as ressalvas do <b>art. 5º, III</b>: dividendos <i>in natura</i> e devolução de capital com bens que deram crédito são tributados. Segundo, o <b>§ 1º</b>: incide IBS/CBS sobre o <mark>conjunto de atos</mark> envolvendo participações, reorganizações, rendimentos e títulos que, <b>na essência</b>, seja operação onerosa com bem ou serviço.</p>
        <p>Na <b>doação</b> de bem que deu crédito, o contribuinte escolhe (§ 2º): ou tributa a doação pelo <b>valor de mercado</b>, ou <b>anula os créditos</b>. A ModaL doa 200 camisetas que deram crédito; se não estornar, paga sobre 200 × R$ 50 = R$ 10.000.</p>`,
        `<p class="espaco"></p>${lei("Art. 6º, §§ 1º e 2º")}${np("Doação <b>com</b> contraprestação ao doador (o carro dado ao influenciador em troca de publicidade) é operação onerosa — art. 4º, § 2º, V.")}`),
      bl(caiu({ fonte: INED, enunciado: "A transferência de bens entre estabelecimentos do mesmo contribuinte não sofre incidência de IBS e CBS, ficando dispensada, por isso, a emissão de documento fiscal.", resposta: false,
        comentario: "A não incidência existe (art. 6º, II), mas a lei exige expressamente a emissão de documento fiscal eletrônico para controle da movimentação." })),

      /* ------------------------------------------------------------ 1.6 */
      bl(`${sec("1.6", "Vários fornecimentos e benefícios")}
        <p>Quando uma mesma operação reúne bens e serviços diferentes, a regra é <mark>especificar cada fornecimento e seu valor</mark> (art. 7º). Duas exceções dispensam a separação:</p>
        <ul class="pt">
          <li>todos têm o <b>mesmo tratamento tributário</b> — e há tratamento distinto se mudar qualquer um destes: incidência, regime, isenção, momento do fato gerador, local, alíquota, sujeição passiva ou não cumulatividade;</li>
          <li>há um fornecimento <b>principal</b> e os demais são <b>acessórios</b> (condição ou meio para o principal): vale o tratamento do principal para tudo.</li>
        </ul>
        <p>O kit vinho + queijo com regimes diferentes exige separação. A refeição com entrega em casa não: a entrega é acessória. Cobrança unificada fora dessas regras faz cada fornecimento ser tratado como independente, com base de cálculo <b>arbitrada</b> (art. 13).</p>`,
        `${lei("LC 214/2025, art. 7º, I e II, §§ 1º a 3º")}`),
      bl(memo("Ordem quando cabe mais de um benefício (art. 7º-A)", `<ul>
          <li><b>1.</b> redução a <b>zero</b> de alíquota;</li>
          <li><b>2.</b> suspensão com conversão em alíquota zero;</li>
          <li><b>3.</b> isenção;</li>
          <li><b>4.</b> diferimento;</li>
          <li><b>5.</b> demais reduções de alíquota.</li></ul>
        <p>Duas reduções na mesma operação só se <b>somam</b> com previsão expressa; senão, vale a <b>maior</b> — entre 30% e 50%, aplica-se 50%.</p>`),
        `${lei("Art. 7º-A, incluído pela LC 227/2026")}`),

      /* ------------------------------------------------------------ 1.7 */
      bl(`${sec("1.7", "Imunidades")}
        <p>As imunidades vêm da Constituição; a LC as repete. São imunes as <b>exportações</b> de bens e serviços (art. 8º) e os fornecimentos (art. 9º):</p>
        <ul class="pt">
          <li>da <b>União, Estados, DF e Municípios</b> — extensiva a autarquias, fundações públicas e à empresa pública de <b>serviço postal</b>;</li>
          <li>de <b>entidades religiosas e templos</b>, inclusive suas organizações assistenciais e beneficentes;</li>
          <li>de <b>partidos políticos</b> (e suas fundações), <b>sindicatos de trabalhadores</b> e instituições de <b>educação e assistência social</b> sem fins lucrativos — cumprindo o art. 14 do CTN;</li>
          <li>de <b>livros, jornais, periódicos</b> e do papel para sua impressão;</li>
          <li>de <b>fonogramas e videofonogramas</b> musicais produzidos no Brasil, com autores ou intérpretes brasileiros — salvo a replicação industrial de mídias ópticas;</li>
          <li>de <b>rádio e TV</b> de recepção livre e gratuita;</li>
          <li>de <b>ouro</b> como ativo financeiro ou instrumento cambial.</li>
        </ul>
        <p>A CBS é contribuição, mas aproveita todas essas imunidades de impostos (CF, art. 149-B, § 1º).</p>`,
        `${lei("LC 214/2025, arts. 8º e 9º")}${lei("CF, art. 150, VI, “a” a “e”; art. 156-A, § 1º, III e XI; art. 153, § 5º")}`),
      bl(pega("Limites da imunidade", [
        ["A imunidade dos entes públicos alcança toda e qualquer operação.", "Só as ligadas às finalidades essenciais;", "não vale para atividade econômica em regime privado nem quando há preço ou tarifa paga pelo usuário."],
        ["O promitente comprador de imóvel público aproveita a imunidade.", "Não aproveita:", "continua obrigado ao tributo (§ 1º, III)."],
        ["A igreja compra material de construção sem IBS/CBS.", "A imunidade não alcança as aquisições", "das entidades dos incisos I a III (§ 4º). Ela protege o polo de quem fornece; na compra, quem paga é o fornecedor."],
      ])),
      bl(caiu({ fonte: INED, enunciado: "As imunidades da União, dos Estados, do DF, dos Municípios, das entidades religiosas e das instituições de educação sem fins lucrativos estendem-se às suas aquisições de bens e serviços.", resposta: false,
        comentario: "O art. 9º, § 4º afasta expressamente a imunidade nas aquisições dessas entidades. Ela vale para os fornecimentos que elas realizam." })),

      /* ------------------------------------------------------------ 1.8 */
      bl(`${sec("1.8", "Momento do fato gerador")}
        ${art(`<p><b>Art. 10.</b> Considera-se ocorrido o fato gerador do IBS e da CBS no <b>momento do fornecimento</b> nas operações com bens ou com serviços, ainda que de execução continuada ou fracionada.</p>`)}
        <p>Na regra, bens: entrega ou disponibilização; serviços: <b>término</b> do fornecimento. O § 1º e os parágrafos seguintes trazem os momentos especiais que a banca cobra:</p>`,
        `${lei("LC 214/2025, art. 10")}`),
      larg(`<table class="tab"><thead><tr><th>Situação</th><th>Momento do fato gerador</th></tr></thead><tbody>
        <tr><td>Regra geral</td><td>Fornecimento (serviço: no <b>término</b>)</td></tr>
        <tr><td>Transporte iniciado no País</td><td><b>Início</b> do transporte (cargas e passageiros)</td></tr>
        <tr><td>Transporte de carga iniciado no exterior</td><td><b>Término</b> do transporte</td></tr>
        <tr><td>Bem desacobertado de documento fiscal idôneo</td><td>Quando o <b>bem</b> for encontrado — não vale para serviço</td></tr>
        <tr><td>Licitação de bem apreendido ou abandonado; leilão judicial</td><td><b>Aquisição</b> do bem</td></tr>
        <tr><td>Compras da administração direta, autarquias e fundações (art. 473)</td><td><b>Pagamento</b> — salvo compra presencial <b>e</b> com dispensa de licitação, que volta ao fornecimento</td></tr>
        <tr><td>Execução continuada ou fracionada (água, gás canalizado)</td><td>O que vier <b>primeiro</b>: exigibilidade da parcela ou pagamento</td></tr>
        <tr><td>Pagamento antes do fornecimento</td><td>Antecipações em cada parcela; acerto <b>definitivo</b> no fornecimento</td></tr>
      </tbody></table>`),
      bl(`<h3>Pagamento antecipado</h3>
        <p>Em cada parcela paga antes do fornecimento, recolhe-se uma <b>antecipação</b>: base = valor da parcela; alíquota = a vigente na data do documento fiscal ou do pagamento, <b>o que vier primeiro</b>. Na entrega, recalcula-se sobre o <mark>valor total</mark>, com a alíquota <mark>vigente no fornecimento</mark>. Antecipou de menos: débito da diferença. Antecipou de mais: regras de pagamento indevido. Não houve fornecimento (distrato): regras de cancelamento.</p>
        <p>Exemplo: venda de R$ 5.000.000 em equipamentos; IBS de 9% nas parcelas e de 12% na entrega. Entrada de 30% (R$ 135.000 de IBS) e cinco parcelas de 10% (R$ 225.000): R$ 360.000 antecipados. Na entrega, 12% × R$ 5.000.000 = R$ 600.000. Saldo: <b>R$ 240.000</b>.</p>`,
        `${lei("Art. 10, §§ 4º a 7º")}<p class="espaco"></p>${np("O § 7º (LC 227/2026) deixa o regulamento lançar a antecipação no período do fornecimento se ele ocorrer em até <b>5 dias</b> do pagamento.")}`),
      bl(caiu({ fonte: "FCC · SEFAZ-SP · 2026", tipo: "me", enunciado: "Conforme a LC 214/2025, considera-se ocorrido o fato gerador do IBS:",
        opcoes: ["no momento em que o serviço for encontrado desacobertado de documentação fiscal.", "no momento em que se realizar o pagamento, nas aquisições pela administração pública direta, autarquias e fundações, exceto se efetuadas de forma presencial e dispensadas de licitação.", "na data de pagamento da primeira parcela, quando o pagamento parcelado for anterior ao fornecimento, com base de cálculo igual ao valor total.", "no término do fornecimento, ainda que de execução continuada ou fracionada.", "no término do transporte, na prestação de serviço de transporte rodoviário de cargas."], correta: 1,
        comentario: "B: art. 10, § 2º c/c art. 473, § 2º. A: é o bem, não o serviço. C: a antecipação ocorre em cada parcela, com base no valor da parcela. D: continuada/fracionada segue o § 3º. E: transporte iniciado no País — início." })),
      bl(caiu({ fonte: "CEBRASPE · SEFAZ-RN · 2026", tipo: "me", enunciado: "I. Na prestação de serviços, o fato gerador ocorre, em regra, no início do fornecimento. II. Nas compras governamentais, o fato gerador ocorre no pagamento dos bens e serviços adquiridos pela administração direta, autarquias e fundações. III. Havendo pagamento antes do fornecimento, as alíquotas da data da emissão do documento fiscal são definitivas, ainda que outras vigorem no fornecimento.",
        opcoes: ["Apenas o item I está certo.", "Apenas o item II está certo.", "Apenas os itens I e III estão certos.", "Apenas os itens II e III estão certos.", "Todos os itens estão certos."], correta: 1,
        comentario: "I: serviço — término. II: certo (§ 2º). III: na antecipação a alíquota é provisória; o definitivo usa a alíquota vigente no fornecimento (§ 4º, II)." })),
      bl(caiu({ fonte: "FCC · SEFAZ-CE · 2026", tipo: "me", enunciado: "Considera-se ocorrido o fato gerador do IBS no momento:",
        opcoes: ["do efetivo pagamento, na venda a prazo ou na operação de execução continuada ou fracionada.", "do término do transporte, no transporte de pessoas intermunicipal ou interestadual.", "em que o serviço for encontrado sem documento fiscal e sem comprovante de pagamento do imposto.", "em que se realiza o pagamento, na aquisição de bens e serviços pela administração pública direta realizada por meio de licitação.", "do pagamento, no pagamento antecipado sem cláusula de arrependimento e anterior ao fornecimento."], correta: 3,
        comentario: "D: compra governamental com licitação — pagamento. A: venda a prazo segue o fornecimento. B: transporte iniciado no País — início. C: só bens. E: pagamento antecipado gera antecipações; o definitivo é no fornecimento." })),
      bl(caiu({ fonte: INED, tipo: "me", enunciado: "A transportadora Rápido Sul fez um transporte de carga iniciado na Argentina e finalizado no Brasil. O fato gerador do IBS e da CBS ocorre:",
        opcoes: ["quando o transporte é contratado.", "no início do transporte, quando a carga é recebida no exterior.", "no término do transporte, pois a operação foi iniciada no exterior.", "nunca: não incidem sobre transporte internacional de carga.", "na entrega do conhecimento de transporte ao destinatário."], correta: 2,
        comentario: "Transporte de carga iniciado no exterior: término do transporte (art. 10, § 1º, II)." })),
    ].join(""),

    minuto: [
      "LC 214/2025 instituiu <b>IBS</b> (Estados, DF e Municípios — compartilhado) e <b>CBS</b> (União), por lei complementar nacional única (ADCT, art. 124).",
      "<b>Neutralidade</b> (art. 2º): não distorcer consumo nem organização econômica — com exceções.",
      "Serviço é residual: tudo o que não for bem. Energia = bem <b>material</b>. Fornecimento inclui a mera <b>disponibilização</b>.",
      "IBS vai para o local do <b>destinatário</b>, não do adquirente. Fornecedor ≠ contribuinte.",
      "Incide sobre operação <b>onerosa</b> (lista exemplificativa); não onerosa só quando a lei prevê. Ativo não circulante e atividade não habitual também.",
      "Irrelevantes: título da posse, validade do negócio, <b>lucro</b>, cumprimento de exigências. ITCD e ITBI não mudam.",
      "Brinde: sempre tributado. Bonificação no documento e incondicional: não — salvo alíquota <b>ad rem</b>.",
      "Não incide: empregado e administrador, transferência entre estabelecimentos (com NF-e), participações, reorganizações, dividendos, doação sem contraprestação.",
      "Imunidade protege o <b>fornecimento</b>, nunca a aquisição. Entes públicos: só finalidades essenciais, sem tarifa.",
      "Fato gerador: fornecimento; serviço no término; transporte no início (carga do exterior: término); compra pública: pagamento; antecipação: acerto no fornecimento.",
    ],
  });
})();
