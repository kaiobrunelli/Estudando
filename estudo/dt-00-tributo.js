/* Direito Tributário · Tópico 00 — Tributo: conceito, natureza jurídica e espécies.
   Fonte: Estratégia Concursos, Direito Tributário Aula 00 (Receita Federal, PDF simplificado) — teoria, jurisprudência e questões comentadas.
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

  EST.topico({
    materia: "tributario",
    id: "tributo-conceito-especies",
    numero: "00",
    edital: { disc: "trib1", itens: "CTN 1 e CF 2 · Tributo: conceito e espécies" },
    titulo: "Tributo: conceito e espécies",
    subtitulo: "CTN, arts. 3º a 5º, 16, 77 a 82 · CF, arts. 145, 148, 149, 149-A e 195 — o que é tributo, como se descobre a espécie e as cinco espécies",
    lead: "Antes de qualquer imposto, a prova quer saber se você reconhece um tributo, separa taxa de preço público e sabe quem pode instituir cada uma das cinco espécies.",
    secoes: [
      ["0.1", "Direito Tributário e receitas públicas"],
      ["0.2", "Conceito de tributo (CTN, art. 3º)"],
      ["0.3", "Natureza jurídica e as cinco espécies"],
      ["0.4", "Impostos"],
      ["0.5", "Taxas"],
      ["0.6", "Taxa × preço público"],
      ["0.7", "Contribuição de melhoria"],
      ["0.8", "Empréstimo compulsório"],
      ["0.9", "Contribuições especiais"],
      ["0.10", "Classificações da doutrina"],
    ],
    base: ["CTN, arts. 3º, 4º, 5º, 15, 16, 77 a 82 e 162", "CF, arts. 145, 146, III, a, 148, 149, 149-A, 154, I, 177, § 4º, e 195", "Súmulas Vinculantes 19, 29, 40 e 41", "Súmulas STF 545, 595, 665 e 667"],
    // "Para fixar": frase-resumo + palavras-chave no fim de cada seção
    fixas: {
      "0.1": ["Tributo é receita <b>derivada</b>: sai do patrimônio do particular, por <b>lei</b> e com <b>poder de império</b>; o Direito Tributário cuida de criar, fiscalizar e arrecadar — não do <b>destino</b> do dinheiro.",
        ["direito público","receita derivada","poder de império","indisponibilidade"]],
      "0.2": ["Tributo (art. 3º) = <b>P</b>ecuniário, <b>C</b>ompulsório, <b>não S</b>anção, instituído em <b>L</b>ei e cobrado de forma <b>vinculada</b>; dação só em <b>imóveis</b>; tributa-se a renda do ilícito (<i>non olet</i>).",
        ["PCSL + vinculada","status de LC","dação em imóveis","pecunia non olet"]],
      "0.3": ["A espécie se define pelo <b>fato gerador</b>, não pelo nome nem pelo destino (art. 4º) — salvo nos tributos <b>finalísticos</b>; o STF adota a teoria <b>pentapartida</b>.",
        ["fato gerador","nome irrelevante","pentapartida","finalísticos"]],
      "0.4": ["<b>Imposto</b>: o fato é do <b>contribuinte</b>, sem contraprestação, receita <b>não vinculada</b>; a CF reparte as competências e pede <b>capacidade contributiva</b> sempre que possível.",
        ["art. 16 do CTN","não vinculado","competência privativa","residual e guerra","capacidade contributiva"]],
      "0.5": ["<b>Taxa</b>: fato do <b>Estado</b> — <b>poder de polícia</b> ou serviço <b>específico e divisível</b>, de uso efetivo ou <b>potencial</b>; sem base de imposto (pode usar um <b>elemento</b> dela — SV 29).",
        ["referibilidade","específico e divisível","potencial","SV 41 × SV 19","SV 29"]],
      "0.6": ["<b>Taxa</b> = lei, compulsória, direito público, receita derivada; <b>tarifa</b> = contrato, facultativa, direito privado, receita originária.",
        ["lei × contrato","compulsória × facultativa","Súmula 545","água e esgoto = tarifa"]],
      "0.7": ["<b>Contribuição de melhoria</b>: o fato gerador é a <b>valorização</b> do imóvel, não a obra; limite <b>total</b> = custo da obra, limite <b>individual</b> = valorização — limites do <b>CTN</b>, não da CF.",
        ["valorização","limite total e individual","art. 82","cobrança após a obra"]],
      "0.8": ["<b>Empréstimo compulsório</b>: só a <b>União</b>, só por <b>lei complementar</b>, para calamidade, guerra ou investimento urgente; receita <b>vinculada</b> e devolução em <b>dinheiro</b>.",
        ["União","lei complementar","3 hipóteses","absorção de poder aquisitivo: não"]],
      "0.9": ["<b>Contribuições especiais</b>: União (sociais, <b>CIDE</b>, corporativas); todos os entes (<b>RPPS</b> dos servidores); Municípios e DF (<b>COSIP</b>); não incidem na <b>exportação</b>.",
        ["finalísticas","seguridade · gerais · residuais","CIDE extrafiscal","COSIP","OAB e sindical não são tributo"]],
      "0.10": ["Classifique por <b>fato gerador</b> (vinculado ou não), <b>destino</b> (vinculada ou não), <b>finalidade</b> (fiscal, extrafiscal, parafiscal), <b>encargo</b> (direto ou indireto) e <b>alíquota</b> (proporcional, progressiva, regressiva).",
        ["vinculado","extrafiscal","parafiscal","indireto","progressivo"]],
    },

    corpo: () => [
      /* ------------------------------------------------------------ 0.1 */
      bl(`${sec("0.1", "Direito Tributário e receitas públicas")}
        <p>O Direito se divide, só para fins didáticos, em <b>público</b> e <b>privado</b>. No privado, as partes estão em pé de igualdade — inclusive o Estado quando aluga um imóvel de um particular. No público, uma das partes é pessoa jurídica de direito público e age com <b>poder de império</b>: a capacidade de impor o interesse coletivo ao particular, queira ele ou não.</p>
        <p>O Direito Tributário é ramo do <mark>direito público</mark> e cuida da <b>criação, fiscalização e arrecadação</b> dos tributos. O que se faz com o dinheiro depois de arrecadado é assunto do Direito Financeiro. Ele é também um ramo <b>autônomo</b>, porque tem princípios próprios (como o não confisco).</p>
        <p>Dois princípios do regime público aparecem o tempo todo: <b>supremacia do interesse público</b> (o Estado cobra mesmo contra a vontade do contribuinte) e <b>indisponibilidade do interesse público</b> (o servidor não pode perdoar o IPVA de alguém por achar justo; só uma <b>lei específica</b> pode conceder remissão — CF, art. 150, § 6º).</p>`,
        `${lei("CF, art. 150, § 6º")}<p class="espaco"></p>${np("O destino da arrecadação não define a natureza do tributo (CTN, art. 4º, II) — por isso ele não é objeto do Direito Tributário.")}`),
      larg(`<table class="tab"><thead><tr><th>Receita pública</th><th>De onde vem</th><th>Regime</th><th>Fonte</th><th>Exemplos</th></tr></thead><tbody>
        <tr><td>Originária</td><td>Exploração do <b>patrimônio do próprio Estado</b></td><td>Predominantemente privado, sem poder de império</td><td>Contrato</td><td>Aluguéis, preços públicos, tarifas, multas contratuais</td></tr>
        <tr><td>Derivada</td><td><b>Patrimônio do particular</b>, por coação</td><td>Direito público, com poder de império</td><td>Lei</td><td><b>Tributos</b>, multas pecuniárias, reparações de guerra</td></tr>
      </tbody></table>`),
      bl(caiu({ fonte: "Pref. Guaratinguetá · Auditor · 2022", tipo: "me", enunciado: "Os tributos são exemplo de receita pública",
        opcoes: ["originária.", "patrimonial.", "exclusiva.", "derivada.", "de capital."], correta: 3,
        comentario: "Tributo sai do patrimônio do particular, é exigido com base na lei e no poder de império: receita <b>derivada</b>." })),

      /* ------------------------------------------------------------ 0.2 */
      bl(`${sec("0.2", "Conceito de tributo (CTN, art. 3º)")}
        ${art(`<p><b>Art. 3º</b> Tributo é toda prestação <b>pecuniária compulsória</b>, em moeda ou cujo valor nela se possa exprimir, que <b>não constitua sanção de ato ilícito</b>, <b>instituída em lei</b> e cobrada mediante <b>atividade administrativa plenamente vinculada</b>.</p>`)}
        <p>É a CF que pede uma lei complementar para definir tributo e suas espécies (art. 146, III, a). O CTN, de 1966, é lei ordinária na forma, mas foi recebido pela CF/88 com <mark>status de lei complementar</mark>, porque trata de assuntos que hoje são reservados a ela. Só outra lei complementar altera o CTN.</p>`,
        `${lei("CTN, art. 3º · CF, art. 146, III, a")}<p class="espaco"></p>${rem("Lei complementar exige maioria absoluta; lei ordinária, maioria simples.")}`),
      larg(`<div class="pati">
        <div><span class="ini">P</span><h5>Pecuniária</h5><p>Paga em dinheiro ou em algo que se exprima em dinheiro. Não existe tributo <i>in natura</i> (em bens) nem <i>in labore</i> (em trabalho).</p></div>
        <div><span class="ini">C</span><h5>Compulsória</h5><p>Não há escolha: nasce da lei, não da vontade. É requisito de <b>existência</b> do tributo.</p></div>
        <div><span class="ini">S</span><h5>Não é sanção</h5><p>Tributo arrecada; multa pune. A multa também é receita derivada, mas não é tributo.</p></div>
        <div><span class="ini">L</span><h5>Instituída em lei</h5><p>Lei ordinária, complementar ou medida provisória. Requisito de <b>validade</b>: tributo criado por decreto é tributo, mas inválido.</p></div>
      </div>
      <p class="rodape-k" style="margin-top:12px;font:700 .7rem var(--sans);letter-spacing:.14em;color:var(--cinza)">+ COBRADA POR ATIVIDADE ADMINISTRATIVA PLENAMENTE VINCULADA — O AGENTE NÃO ESCOLHE SE COBRA</p>`),
      bl(`<h3>Pagar com bens: a dação em pagamento</h3>
        <p><b>Dação em pagamento</b> é quitar a dívida entregando algo que não é dinheiro. O CTN só prevê a dação em <mark>bens imóveis</mark>, na forma da lei de cada ente (art. 156, XI, incluído pela LC 104/2001). Isso não contraria o art. 3º, porque o imóvel tem valor expresso em moeda. Na União, a Lei 13.259/2016 regulamentou essa dação.</p>
        <p>E bens <b>móveis</b>? Na ADI 1.917 (2007), o STF derrubou lei do DF que aceitava material de escritório como pagamento: seria comprar sem <b>licitação</b>. Já na ADI 2.405 (2019), o STF disse que o Estado pode criar regras próprias de quitação dos seus créditos, sem reserva de lei complementar federal. Leia o enunciado com cuidado para ver qual julgado ele está usando.</p>`,
        `${lei("CTN, arts. 141, 156, XI, e 162")}<p class="espaco"></p>${np("“O contribuinte pode pagar o ITCD com um terreno, se a lei estadual prever” — certo. “Com latinhas de refrigerante” — errado.")}`),
      bl(`<h3>Renda de atividade ilícita: <i>pecunia non olet</i></h3>
        <p>Tributo não é sanção, mas isso não impede tributar o <b>resultado</b> de um ato ilícito. O traficante que enriquece deve imposto de renda: o fato gerador é <b>auferir renda</b>, não traficar. O art. 118 do CTN manda interpretar o fato gerador <mark>abstraindo a validade jurídica</mark> dos atos praticados. O STF (HC 77.530) apoiou isso na isonomia: quem ganha a vida no crime não pode ser premiado com a não tributação.</p>
        <p>O que não se admite é o ilícito ser o <b>próprio</b> fato gerador: não existe “imposto sobre o tráfico”. O ilícito pode estar na periferia da norma, nunca no núcleo (STJ, REsp 984.607).</p>`,
        `${lei("CTN, arts. 43 e 118")}<p class="espaco"></p>${np("<i>Pecunia non olet</i> = “dinheiro não tem cheiro”.")}`),
      bl(caiu({ fonte: "Pref. Campinas · Procurador · 2016", tipo: "ce", enunciado: "Tributo é toda prestação pecuniária compulsória, em moeda ou cujo valor nela se possa exprimir, que constitua sanção de ato ilícito, instituída em lei e cobrada mediante atividade administrativa discricionária.", resposta: false,
        comentario: "Dois erros: tributo <b>não</b> é sanção de ato ilícito, e a cobrança é <b>plenamente vinculada</b>, não discricionária." })),
      bl(caiu({ fonte: "SEGEP-MA · Técnico da Receita Estadual · 2016", tipo: "me", enunciado: "De acordo com a definição do Código Tributário Nacional, tributo é toda prestação",
        opcoes: ["compulsória, em moeda ou em quaisquer bens e direitos, que constitua ou não sanção de ato ilícito, instituída pela legislação tributária e cobrada por atividade administrativa ou judicial vinculada.",
          "pecuniária compulsória, em moeda ou em quaisquer bens e direitos, que constitua ou não sanção de ato ilícito, instituída em lei e cobrada por atividade administrativa ou judicial vinculada.",
          "compulsória, preferencialmente em moeda ou cujo valor nela se possa exprimir, que não constitua sanção de ato ilícito, instituída pela legislação tributária e cobrada por atividade administrativa vinculada.",
          "pecuniária compulsória, em moeda ou cujo valor nela se possa exprimir, que não constitua sanção de ato ilícito, instituída em lei e cobrada mediante atividade administrativa plenamente vinculada.",
          "compulsória, em moeda ou cujo valor nela se possa exprimir, que constitua ou não sanção de ato ilícito, instituída pela legislação tributária e cobrada por atividade administrativa ou judicial vinculada."], correta: 3,
        comentario: "D é a letra do art. 3º. As outras trocam “lei” por “legislação tributária” (que inclui atos infralegais), aceitam sanção, “quaisquer bens” ou cobrança judicial." })),

      /* ------------------------------------------------------------ 0.3 */
      bl(`${sec("0.3", "Natureza jurídica e as cinco espécies")}
        ${art(`<p><b>Art. 4º</b> A natureza jurídica específica do tributo é determinada pelo <b>fato gerador</b> da respectiva obrigação, sendo irrelevantes para qualificá-la: I — a <b>denominação</b> e demais características formais adotadas pela lei; II — a <b>destinação legal</b> do produto da sua arrecadação.</p>
          <p><b>Art. 5º</b> Os tributos são impostos, taxas e contribuições de melhoria.</p>`)}
        <p><b>Fato gerador</b> é a situação que, quando acontece no mundo real, faz nascer a obrigação de pagar. O nome que a lei dá ao tributo não importa: uma “taxa” cujo fato gerador é ter um imóvel é, na verdade, um imposto disfarçado.</p>
        <p>O CTN adotou a teoria <b>tripartida</b> (três espécies). Depois da CF/88, o STF passou a adotar a <mark>teoria pentapartida</mark> (RE 146.733): impostos, taxas, contribuições de melhoria, <b>empréstimos compulsórios</b> e <b>contribuições especiais</b>. O art. 145 da CF lista só três porque ali estão os tributos que <b>todos</b> os entes podem criar.</p>`,
        `${lei("CTN, arts. 4º e 5º · CF, arts. 145, 148 e 149")}<p class="espaco"></p>${np("Se a questão pedir “segundo o CTN”, são três espécies; “segundo o STF/CF”, cinco.")}`),
      bl(`<p>Empréstimos compulsórios e contribuições especiais são <b>tributos finalísticos</b>: o destino do dinheiro faz parte da sua identidade. Por isso o art. 4º, II, do CTN foi <mark>parcialmente não recepcionado</mark> — não se aplica a essas duas espécies. Outro critério de identificação é a <b>base de cálculo</b>: confrontá-la com o fato gerador revela a espécie (CF, art. 145, § 2º).</p>`,
        `${rem("Contribuição de melhoria ≠ contribuições especiais: são espécies diferentes.")}`),
      bl(pega("Três “vinculados” que não são a mesma coisa", [
        "<b>Tributo vinculado</b>: o fato gerador é uma atividade do Estado voltada ao contribuinte (taxas e contribuição de melhoria). Imposto é <b>não vinculado</b>.",
        "<b>Arrecadação vinculada</b>: o dinheiro tem destino obrigatório (empréstimo compulsório — CF, art. 148, parágrafo único).",
        "<b>Cobrança vinculada</b>: o agente não escolhe se cobra. Vale para <b>todo</b> tributo, porque está no conceito do art. 3º.",
      ])),
      bl(caiu({ fonte: "SEFAZ-RJ · Auditor · 2025", tipo: "me", enunciado: "Segundo o entendimento majoritário do Supremo Tribunal Federal, o sistema vigente de classificação de tributos quanto à sua espécie segue a teoria",
        opcoes: ["dicotômica.", "tricotômica.", "bipartite.", "tripartite.", "pentapartite."], correta: 4,
        comentario: "STF: impostos, taxas, contribuições de melhoria, empréstimos compulsórios e contribuições especiais. A tripartida é a do art. 5º do CTN." })),
      bl(caiu({ fonte: "PGE-CE · Técnico · 2025", tipo: "me", enunciado: "A natureza jurídica específica do tributo é determinada",
        opcoes: ["pela denominação estabelecida na Constituição.", "pela destinação do produto da sua arrecadação.", "pelas características formais fixadas em lei tributária.", "pelo fato gerador da respectiva obrigação.", "pelos sujeitos ativo e passivo da obrigação."], correta: 3,
        comentario: "Art. 4º do CTN: o fato gerador define a espécie; nome, forma e destino são irrelevantes." })),

      /* ------------------------------------------------------------ 0.4 */
      bl(`${sec("0.4", "Impostos")}
        ${art(`<p><b>CTN, art. 16.</b> Imposto é o tributo cuja obrigação tem por fato gerador uma situação <b>independente de qualquer atividade estatal específica</b>, relativa ao contribuinte.</p>`)}
        <p>Quem pratica o fato gerador do imposto é o <b>contribuinte</b>: ganhar renda (IR), ser dono de imóvel urbano (IPTU), vender mercadoria (ICMS). O Estado não deve nada em troca — por isso o imposto é <b>não contraprestacional</b> e financia os serviços gerais (<i>uti universi</i>), como segurança pública. Em regra, a receita de impostos <mark>não pode ser vinculada</mark> a um destino (CF, art. 167, IV).</p>
        <p>Como o imposto não depende de nada do Estado, a CF lista quais cada ente pode criar (competência <b>privativa</b>). A União tem ainda dois coringas: a competência <b>residual</b> (novos impostos, por lei complementar) e os <b>impostos extraordinários de guerra</b>, que podem até invadir a competência dos outros entes. Para os impostos discriminados na CF, fato gerador, base de cálculo e contribuintes precisam estar em <b>lei complementar</b> (art. 146, III, a) — alíquota não.</p>`,
        `${lei("CTN, art. 16 · CF, arts. 146, III, a, 153 a 156-A e 167, IV")}<p class="espaco"></p>${np("A CF não cria tributo: só dá competência. O IGF está na CF e nunca foi instituído.")}`),
      larg(`<table class="tab"><thead><tr><th>Ente</th><th>Impostos</th></tr></thead><tbody>
        <tr><td>União</td><td>II, IE, IR, IPI, IOF, ITR, IGF, <b>IS</b> (Imposto Seletivo, EC 132/2023), extraordinários de guerra e residuais</td></tr>
        <tr><td>Estados e DF</td><td>ICMS, IPVA, ITCMD</td></tr>
        <tr><td>Municípios e DF</td><td>ISS, IPTU, ITBI</td></tr>
        <tr><td>Estados, DF e Municípios (compartilhado)</td><td><b>IBS</b> — Imposto sobre Bens e Serviços (CF, art. 156-A, EC 132/2023)</td></tr>
      </tbody></table>`),
      bl(`<h3>Capacidade contributiva</h3>
        <p>“Sempre que possível, os impostos terão <b>caráter pessoal</b> e serão graduados segundo a <b>capacidade econômica</b> do contribuinte” (CF, art. 145, § 1º). João e Pedro ganham R$ 5.000; João é solteiro, Pedro sustenta dois filhos. Tributá-los igual seria injusto — daí as deduções do IR. A CF fala só de impostos, mas o STF admite aplicar o princípio também às <b>taxas</b>.</p>`,
        `${lei("CF, art. 145, § 1º")}<p class="espaco"></p>${rem("O DF acumula impostos estaduais e municipais: competência cumulativa.")}`),
      bl(caiu({ fonte: "Questão inédita · 2024", tipo: "ce", enunciado: "O Sistema Tributário Nacional não prevê imposto de competência compartilhada entre dois ou mais entes federativos.", resposta: false,
        comentario: "O IBS (CF, art. 156-A, EC 132/2023) é de competência compartilhada entre Estados, DF e Municípios." })),
      bl(caiu({ fonte: "TEM · Contador · 2014", tipo: "ce", enunciado: "O imposto encontra justificativa para sua pretensão de validade na necessidade de que o poder público desenvolva, em relação ao contribuinte, atividade de caráter específico.", resposta: false,
        comentario: "É o contrário: o fato gerador do imposto independe de qualquer atividade estatal específica (CTN, art. 16)." })),

      /* ------------------------------------------------------------ 0.5 */
      bl(`${sec("0.5", "Taxas")}
        ${art(`<p><b>CTN, art. 77.</b> As taxas cobradas pela União, pelos Estados, pelo Distrito Federal ou pelos Municípios, no âmbito de suas respectivas atribuições, têm como fato gerador o <b>exercício regular do poder de polícia</b>, ou a <b>utilização, efetiva ou potencial, de serviço público específico e divisível</b>, prestado ao contribuinte ou posto à sua disposição.</p>`)}
        <p>Na taxa, quem age é o <b>Estado</b>: o fato gerador é um fato do Estado dirigido ao contribuinte (<b>referibilidade</b>). Por isso a taxa é tributo <b>vinculado</b> e <b>contraprestacional</b>. A espécie é de competência <b>comum</b> (todos os entes), mas cada taxa só pode ser criada pelo ente a quem a CF atribuiu aquele serviço ou aquela fiscalização (art. 80).</p>`,
        `${lei("CTN, arts. 77 a 80 · CF, art. 145, II")}`),
      bl(`<h3>Taxa de serviço</h3>
        <ul class="pt">
          <li><b>Específico</b>: pode ser destacado em unidades autônomas — o usuário sabe exatamente que serviço recebe.</li>
          <li><b>Divisível</b>: pode ser usado separadamente por cada usuário.</li>
          <li><b>Utilização efetiva</b>: o contribuinte usou. <b>Potencial</b>: o serviço é de uso <b>compulsório</b> e foi posto à disposição, em efetivo funcionamento, mas ele não usou.</li>
        </ul>
        <p>O Sr. João viaja um mês e o caminhão continua passando na porta para recolher o lixo: ele paga a taxa. O que pode ser potencial é a <mark>utilização</mark>; a <mark>disponibilização</mark> do serviço tem de ser real.</p>
        <p>Serviço geral (<i>uti universi</i>), que não dá para dividir entre usuários identificáveis, <b>não</b> pode ser custeado por taxa — fica para os impostos.</p>`,
        `${lei("CTN, art. 79")}<p class="espaco"></p>${np("“A taxa pressupõe utilização <b>efetiva</b> do serviço” — errado: efetiva <b>ou potencial</b>.")}`),
      larg(`<div class="duas">
        <div class="caixa"><h4>Não pode ser taxa <small>serviço geral</small></h4><ul>
          <li>Iluminação pública — <b>SV 41</b> (custeada pela COSIP, art. 149-A)</li>
          <li>Segurança pública (ADI 1.942)</li>
          <li>Limpeza de logradouros: varrição, lavagem, capina (RE 576.321)</li>
          <li>Emissão ou remessa de carnê/guia de outros tributos</li>
          <li>Conservação de estradas com base igual à do ITR — <b>Súmula 595</b></li></ul></div>
        <div class="caixa"><h4>Pode ser taxa <small>específico e divisível</small></h4><ul>
          <li>Coleta domiciliar de lixo — <b>SV 19</b> (se dissociada de outros serviços)</li>
          <li>Custas judiciais, taxa judiciária e emolumentos de cartório</li>
          <li>Perícia e diligência pedidas pelo contribuinte no processo administrativo fiscal</li>
          <li>Prevenção e combate a incêndio, busca e salvamento instituída por Estado — <b>RE 1.417.155 (2025), Tema 1.282</b></li></ul></div>
      </div>`),
      bl(pega("Taxa de incêndio mudou", [
        ["“Taxa de incêndio é sempre inconstitucional” (era a leitura da ADI 2.908, de 2020)", "Em 2025 o STF admitiu a taxa estadual de prevenção e combate a incêndio, busca e salvamento (RE 1.417.155, repercussão geral, Tema 1.282)."],
      ])),
      bl(`<h3>Taxa de polícia</h3>
        <p><b>Poder de polícia</b> é a atividade da administração que limita ou disciplina direitos e liberdades em nome do interesse público — segurança, higiene, ordem, mercado (CTN, art. 78). Exemplos: taxa de alvará ou de localização e funcionamento, TCFA do IBAMA, taxa de fiscalização da CVM (<b>Súmula 665</b>: constitucional), taxa de fiscalização de anúncios.</p>
        <p>O exercício tem de ser <b>regular</b>: por órgão competente, nos limites da lei e sem abuso (art. 78, parágrafo único). Mas não é preciso provar a visita do fiscal: basta a <mark>existência de órgão e estrutura</mark> de fiscalização em funcionamento (RE 588.322). E a taxa não pode exceder de forma desproporcional o custo da fiscalização (ADI 7.400, taxa estadual sobre mineração).</p>`,
        `${lei("CTN, art. 78")}<p class="espaco"></p>${np("“Taxa de polícia exige a efetiva visita da fiscalização ao estabelecimento” — errado.")}`),
      bl(`<h3>Base de cálculo da taxa</h3>
        <p>A taxa deve guardar <b>razoável equivalência</b> com o custo da atividade estatal; se não guardar, vira confisco ou imposto disfarçado. Daí as regras:</p>
        <ul class="pt">
          <li>Taxa <b>não pode ter base de cálculo própria de imposto</b> (CF, art. 145, § 2º; CTN, art. 77, parágrafo único).</li>
          <li>Mas pode usar <b>um ou mais elementos</b> da base de um imposto, desde que não haja identidade integral — <b>SV 29</b> (taxa de lixo pela área construída, que é só um elemento da base do IPTU).</li>
          <li>Não pode ser calculada em função do <b>capital das empresas</b>; o capital pode servir só como referência para um valor fixo em tabela (caso da CVM).</li>
          <li>Taxa judiciária sem limite sobre o valor da causa viola o acesso à Justiça — <b>Súmula 667</b>. Taxa de licença pelo número de empregados é inconstitucional (RE 614.246).</li>
        </ul>`,
        `${lei("CF, art. 145, § 2º · CTN, art. 77, parágrafo único")}`),
      bl(caiu({ fonte: "SEFAZ-ES · 2022", tipo: "me", enunciado: "O Município X instituiu, por lei ordinária, uma taxa de iluminação pública para o serviço coletivo e geral de iluminação das vias e, por outra lei ordinária, uma taxa de coleta domiciliar de lixo pela retirada do lixo de cada imóvel. Assinale a afirmativa correta.",
        opcoes: ["Ambos os serviços podem ser remunerados mediante taxa.", "A iluminação das vias públicas exige lei complementar para instituir sua taxa.", "O serviço de iluminação de vias públicas não pode ser remunerado mediante taxa.", "O serviço de retirada de lixo de cada imóvel não pode ser remunerado mediante taxa.", "Nenhum dos serviços pode ser remunerado mediante taxa."], correta: 2,
        comentario: "SV 41: iluminação pública não pode ser taxa. SV 19: a coleta domiciliar de lixo pode." })),
      bl(caiu({ fonte: "SEFAZ-AL · Auditor Fiscal · 2020", tipo: "ce", enunciado: "O conceito de taxa pressupõe a utilização efetiva de serviços públicos específicos e divisíveis, ou o exercício do regular poder de polícia.", resposta: false,
        comentario: "A utilização pode ser efetiva <b>ou potencial</b> (CTN, art. 77)." })),

      /* ------------------------------------------------------------ 0.6 */
      bl(`${sec("0.6", "Taxa × preço público")}
        <p><b>Preço público</b> (ou tarifa) é o valor cobrado por um serviço com base em <b>contrato</b>, como a conta de água paga a uma concessionária. Tudo nasce do regime jurídico: a taxa é tributo, de direito público; a tarifa é de direito privado.</p>`,
        `${lei("Súmula STF 545 · Súmulas STJ 407 e 412")}`),
      larg(`<table class="tab"><thead><tr><th></th><th>Taxa</th><th>Preço público (tarifa)</th></tr></thead><tbody>
        <tr><td>Natureza</td><td>Tributo</td><td>Não tributária</td></tr>
        <tr><td>Origem</td><td>Lei</td><td>Contrato administrativo</td></tr>
        <tr><td>Vontade</td><td>Compulsória</td><td>Facultativa (pode rescindir)</td></tr>
        <tr><td>Regime</td><td>Direito público</td><td>Direito privado</td></tr>
        <tr><td>Quem cobra</td><td>Só pessoa jurídica de direito público</td><td>Pessoa de direito público ou privado</td></tr>
        <tr><td>Receita</td><td>Derivada</td><td>Originária</td></tr>
      </tbody></table>`),
      bl(pega("Súmula 545 ao pé da letra", [
        "Ela diz que as taxas têm cobrança “condicionada a prévia autorização orçamentária” — é o princípio da <b>anualidade</b>, que não existe mais na CF/88. Mesmo assim, bancas já deram como <b>certa</b> a transcrição literal da súmula (Pref. Porto Alegre, 2025).",
        "Água e esgoto por concessionária = <b>tarifa</b>: prescrição da repetição pelo Código Civil, não pelo CTN (Súmula STJ 412).",
      ])),

      /* ------------------------------------------------------------ 0.7 */
      bl(`${sec("0.7", "Contribuição de melhoria")}
        ${art(`<p><b>CTN, art. 81.</b> A contribuição de melhoria [...] é instituída para fazer face ao custo de <b>obras públicas de que decorra valorização imobiliária</b>, tendo como <b>limite total a despesa realizada</b> e como <b>limite individual o acréscimo de valor</b> que da obra resultar para cada imóvel beneficiado.</p>`)}
        <p>O bairro do Sr. João ganha asfalto, iluminação e um parque; a casa passa de R$ 50 mil para R$ 200 mil com dinheiro de todos. A contribuição de melhoria evita esse enriquecimento às custas da coletividade. O fato gerador é a <mark>valorização imobiliária</mark>, não a obra (DL 195/1967, art. 1º): obra que não valoriza não autoriza a cobrança.</p>
        <p>É de competência <b>comum</b> e tributo <b>vinculado</b>. A CF é <b>omissa</b> quanto aos limites — eles estão no CTN. Só pode ser cobrada depois da obra pronta, ou de parte dela que já tenha valorizado os imóveis.</p>`,
        `${lei("CF, art. 145, III · CTN, arts. 81 e 82 · DL 195/1967")}<p class="espaco"></p>${np("No exemplo, o limite individual do Sr. João seria R$ 150 mil (a valorização).")}`),
      bl(memo("Requisitos mínimos da lei (CTN, art. 82)", `<ul>
          <li>Publicação prévia de: <b>memorial descritivo</b> do projeto; <b>orçamento</b> do custo da obra; <b>determinação</b> da parcela do custo financiada pela contribuição; <b>delimitação da zona</b> beneficiada; <b>fator de absorção</b> do benefício da valorização.</li>
          <li>Prazo de <b>no mínimo 30 dias</b> para impugnação desses elementos.</li>
          <li>Regulamentação do processo administrativo de julgamento da impugnação.</li></ul>
        <p>No lançamento, cada contribuinte é notificado do valor, da forma e dos prazos de pagamento e dos elementos do cálculo.</p>`),
        `<p class="espaco"></p>${np("Pegadinhas de banca: “memorial <b>executivo</b>”, “<b>estimativa</b> da parcela”, “convênio entre entes” — nenhum está no art. 82.")}`),
      bl(caiu({ fonte: "RFB · Analista Tributário · 2023", tipo: "me", enunciado: "A União fez obras de pavimentação em Fernando de Noronha e criou contribuição de melhoria cobrada dos proprietários de imóveis valorizados. São requisitos que o CTN exige na lei instituidora, à exceção de:",
        opcoes: ["Memorial descritivo do projeto.", "Delimitação da zona beneficiada.", "Convênio entre a União e o ente federado em cujo território a obra será realizada.", "Orçamento do custo da obra.", "Determinação do fator de absorção do benefício da valorização."], correta: 2,
        comentario: "Convênio entre entes não consta do art. 82 do CTN nem da CF. As demais estão no art. 82, I." })),

      /* ------------------------------------------------------------ 0.8 */
      bl(`${sec("0.8", "Empréstimo compulsório")}
        ${art(`<p><b>CF, art. 148.</b> A União, mediante <b>lei complementar</b>, poderá instituir empréstimos compulsórios: I — para atender a <b>despesas extraordinárias</b>, decorrentes de <b>calamidade pública</b>, de <b>guerra externa</b> ou sua iminência; II — no caso de <b>investimento público de caráter urgente e de relevante interesse nacional</b>, observado o art. 150, III, “b”. <b>Parágrafo único.</b> A aplicação dos recursos será vinculada à despesa que fundamentou sua instituição.</p>`)}
        <p>Já se discutiu se era tributo, por ter de ser devolvido (a antiga Súmula 418 do STF dizia que não). Hoje é pacífico: é <b>tributo</b> e <b>espécie autônoma</b> — o art. 3º do CTN não exige que a receita seja definitiva.</p>`,
        `${lei("CF, art. 148 · CTN, art. 15")}<p class="espaco"></p>${np("Só a <b>União</b>, só por <b>lei complementar</b>: nunca lei ordinária, nunca medida provisória (CF, art. 62, § 1º, III).")}`),
      bl(pega("O que caiu fora", [
        ["“Conjuntura que exija absorção temporária de poder aquisitivo” (CTN, art. 15, III)", "não foi recepcionada pela CF/88"],
        "Arrecadação vinculada <b>não</b> torna o empréstimo um tributo vinculado: o fato gerador é escolhido pelo legislador.",
        "A lei deve fixar prazo e condições de resgate, e a devolução é em <b>moeda</b> (RE 175.385).",
      ])),
      bl(caiu({ fonte: "SEFAZ-AL · Auditor Fiscal · 2020", tipo: "ce", enunciado: "Os empréstimos compulsórios podem ser instituídos pela União, entre outros casos, na hipótese de existência de conjuntura que exija absorção temporária de poder aquisitivo.", resposta: false,
        comentario: "O art. 15, III, do CTN não foi recepcionado pela CF/88." })),
      bl(caiu({ fonte: "Pref. São Luís · Auditor Fiscal · 2018", tipo: "me", enunciado: "De acordo com a CF, é vedado aos Municípios, para atender a despesas extraordinárias decorrentes de calamidade pública, instituir",
        opcoes: ["empréstimos compulsórios, exceto por lei complementar.", "empréstimos compulsórios, mas podem instituir impostos extraordinários com autorização do Senado.", "empréstimos compulsórios, exceto se a União delegar a competência.", "empréstimos compulsórios ou impostos extraordinários.", "impostos extraordinários, mas podem instituir empréstimos compulsórios por lei complementar."], correta: 3,
        comentario: "Os dois são da União, e competência tributária é indelegável." })),

      /* ------------------------------------------------------------ 0.9 */
      bl(`${sec("0.9", "Contribuições especiais")}
        ${art(`<p><b>CF, art. 149.</b> Compete <b>exclusivamente à União</b> instituir contribuições <b>sociais</b>, de <b>intervenção no domínio econômico</b> e de <b>interesse das categorias profissionais ou econômicas</b>, como instrumento de sua atuação nas respectivas áreas [...].</p>`)}
        <p>São tributos <b>finalísticos</b>: a finalidade e o destino do dinheiro definem a espécie, não só o fato gerador. Já foram chamadas de <b>parafiscais</b> (cobradas ou recebidas por outra pessoa que não o ente que as criou), mas hoje nem todas são — a Cofins vai para a seguridade da própria União.</p>`,
        `${lei("CF, arts. 149, 149-A, 177, § 4º, e 195")}`),
      larg(`<table class="tab"><thead><tr><th>Contribuição</th><th>Quem institui</th><th>Exemplos</th></tr></thead><tbody>
        <tr><td>Sociais</td><td>União (exceção: cada ente cobra a do <b>regime próprio</b> dos seus servidores)</td><td>Cofins, CSLL, PIS, contribuições previdenciárias, salário-educação, Sistema S, CBS</td></tr>
        <tr><td>CIDE</td><td>Só a União</td><td>CIDE-Combustíveis, AFRMM, Sebrae, Incra, CIDE-Royalties</td></tr>
        <tr><td>Corporativas</td><td>Só a União</td><td>Anuidades dos conselhos profissionais (CREA, CRC, CRM)</td></tr>
        <tr><td>COSIP</td><td>Só <b>Municípios e DF</b></td><td>Iluminação pública e monitoramento de logradouros (art. 149-A)</td></tr>
      </tbody></table>`),
      bl(`<p>Regras comuns às sociais e às CIDEs (art. 149, §§ 2º a 4º): <mark>não incidem sobre receitas de exportação</mark>, <b>incidem</b> sobre importação, podem ter alíquota <b>ad valorem</b> (percentual sobre o valor) ou <b>específica</b> (valor fixo por unidade, como R$ 1 por maço) e a lei pode prever incidência <b>monofásica</b> (uma só vez na cadeia).</p>
        <h3>Contribuições sociais</h3>
        <p>O STF as divide em três grupos. <b>Seguridade social</b> (saúde, previdência e assistência — art. 195): folha de salários, receita ou faturamento (Cofins), lucro (CSLL), trabalhador, concursos de prognósticos, importação (PIS/Cofins-Importação) e a CBS. <b>Outras</b> (residuais — art. 195, § 4º): exigem <b>lei complementar</b>, não cumulatividade e fato gerador/base diferentes das contribuições já existentes. <b>Gerais</b>: área social fora da seguridade, como salário-educação e Sistema S.</p>
        <p>Contribuição com base já prevista na CF pode ser criada por <b>lei ordinária</b>; a Cofins nasceu de lei complementar, mas ela é materialmente ordinária (RE 148.754). Todas se sujeitam às normas gerais do CTN.</p>`,
        `${lei("CF, arts. 149, §§ 2º a 4º, 154, I, 195 e 240")}<p class="espaco"></p>${np("Residual: o imposto residual não pode repetir outro <b>imposto</b>; a contribuição residual não pode repetir outra <b>contribuição</b> — mas pode usar base de imposto.")}`),
      bl(`<h3>Regime próprio dos servidores (art. 149, §§ 1º a 1º-C)</h3>
        <ul class="pt">
          <li>União, Estados, DF e Municípios instituem contribuição dos seus servidores ativos, aposentados e pensionistas, com alíquotas que podem ser <b>progressivas</b>.</li>
          <li>Aposentados e pensionistas: em regra, sobre o que <b>exceder o teto do RGPS</b>; havendo <b>déficit atuarial</b>, sobre o que exceder o <b>salário-mínimo</b>.</li>
          <li>Se ainda faltar, só na União: contribuição <b>extraordinária</b>, por prazo determinado.</li>
          <li>Estados, DF e Municípios não podem ter alíquota menor que a da União, salvo se não houver déficit (EC 103/2019).</li>
        </ul>
        <h3>CIDE e COSIP</h3>
        <p>A <b>CIDE</b> é <b>extrafiscal</b>: serve para intervir na economia, direcionando recursos a um setor. A CIDE-Combustíveis é a única com fato gerador e destino previstos na própria CF (art. 177, § 4º): alíquota diferenciada por produto ou uso, reduzida e restabelecida por ato do Executivo sem anterioridade anual, e receita para subsídios a combustíveis, projetos ambientais do setor, infraestrutura de transportes e, desde a EC 132/2023, subsídio a <b>tarifas de transporte coletivo</b>.</p>
        <p>A <b>COSIP</b> nasceu (EC 39/2002) porque iluminação pública não podia ser taxa. Pode vir na conta de energia, e a EC 132/2023 ampliou o custeio para <b>monitoramento de segurança</b> de logradouros e exigiu legalidade, irretroatividade e as duas anterioridades.</p>`,
        `${lei("CF, arts. 149, §§ 1º a 1º-C, 149-A e 177, § 4º")}`),
      bl(pega("Contribuições que não são tributo", [
        ["Anuidade da OAB é tributo", "não tem natureza tributária (RE 1.182.189, Tema 1.054, 2023)"],
        ["Contribuição <b>confederativa</b> é cobrada de todos", "só dos filiados ao sindicato — SV 40; não é tributo"],
        ["Contribuição <b>sindical</b> continua compulsória", "desde a Lei 13.467/2017 depende de autorização prévia e expressa; perdeu a compulsoriedade e a natureza tributária (STF, 2018)"],
      ])),
      bl(caiu({ fonte: "SEFAZ-AM · 2022", tipo: "me", enunciado: "Assinale a opção que indica contribuições sociais destinadas ao custeio da Seguridade Social.",
        opcoes: ["CSLL, contribuição sobre a receita de concursos de prognósticos e contribuição do trabalhador e demais segurados da previdência.", "Cofins, CIDEs e Cofins-Importação.", "CSLL, contribuições de melhoria e Cofins.", "Contribuição da empresa sobre a folha, contribuição de iluminação pública e Cofins-Importação.", "CIDEs, CSLL e Cofins."], correta: 0,
        comentario: "A: art. 195, I, c, III e II. CIDE, contribuição de melhoria e COSIP não financiam a seguridade." })),
      bl(caiu({ fonte: "Proc. TCE-RJ · 2023", tipo: "ce", enunciado: "Para o custeio do regime de previdência social, o estado do Rio de Janeiro pode cobrar contribuição de aposentados e pensionistas sobre o valor dos proventos de aposentadoria e de pensões que supere o salário-mínimo.", resposta: true,
        comentario: "Art. 149, § 1º-A: havendo déficit atuarial, a contribuição pode incidir sobre o que superar o salário-mínimo." })),

      /* ------------------------------------------------------------ 0.10 */
      bl(`${sec("0.10", "Classificações da doutrina")}
        <ul class="pt">
          <li><b>Quanto ao fato gerador</b>: <b>vinculados</b> (taxa, contribuição de melhoria — também chamados retributivos, bilaterais, contraprestacionais, sinalagmáticos) × <b>não vinculados</b> (impostos). Empréstimo compulsório e contribuições: depende do caso.</li>
          <li><b>Quanto ao destino da arrecadação</b>: vinculada (contribuições, empréstimo compulsório, CIDE-Combustíveis, taxas judiciárias) × não vinculada (impostos, em regra). Lei não pode destinar taxa a pessoa jurídica de <b>direito privado</b>.</li>
          <li><b>Quanto à finalidade</b>: <b>fiscal</b> (arrecadar), <b>extrafiscal</b> (intervir na economia — subir o II para frear importação) e <b>parafiscal</b> (a lei nomeia outra pessoa para cobrar e lhe dá o dinheiro, como os conselhos profissionais).</li>
          <li><b>Quanto à transferência do encargo</b>: <b>indiretos</b> (o contribuinte de direito repassa o ônus ao contribuinte de fato, como ICMS e IPI) × <b>diretos</b> (IPVA). A classificação é <b>jurídica</b>, não econômica (STJ, REsp 118.488).</li>
          <li><b>Quanto à alíquota</b>: <b>proporcional</b> (alíquota fixa), <b>progressivo</b> (sobe com a base — IR), <b>regressivo</b> (desce com a base) e <b>fixo</b> (valor sem base de cálculo).</li>
        </ul>
        <p>Atenção: um tributo proporcional pode ter <mark>efeito regressivo</mark> sobre a renda. O mesmo computador com R$ 500 de ICMS pesa 5% na renda de quem ganha R$ 10 mil e 10% na de quem ganha R$ 5 mil.</p>`,
        `<p class="espaco"></p>${np("Para o CESPE, parafiscalidade é a destinação da arrecadação a ente diverso do que instituiu o tributo.")}`),
      bl(caiu({ fonte: "Pref. São Paulo · Auditor Fiscal · 2012", tipo: "me", enunciado: "Um Município instituiu IPTU com alíquotas em faixas de valor, de 0,25% a 1,5%, que aumentam conforme aumenta a base de cálculo. Quanto às alíquotas, esse IPTU é",
        opcoes: ["fixo.", "proporcional.", "progressivo.", "regressivo.", "seletivo."], correta: 2,
        comentario: "A alíquota sobe junto com a base de cálculo: progressivo." })),
    ].join(""),

    minuto: [
      "Tributo = receita <b>derivada</b>, de direito público. Direito Tributário não estuda o destino do dinheiro.",
      "Art. 3º do CTN: pecuniária, compulsória, <b>não é sanção</b>, instituída em <b>lei</b>, cobrança <b>plenamente vinculada</b>.",
      "Dação em pagamento: só <b>imóveis</b>, na forma da lei do ente. Móveis: ADI 1.917 (licitação) × ADI 2.405 (autonomia do Estado).",
      "<i>Pecunia non olet</i>: tributa-se a renda do ilícito, nunca o ilícito como fato gerador (art. 118).",
      "Espécie se define pelo <b>fato gerador</b> (art. 4º) — exceto empréstimo compulsório e contribuições, que são finalísticos. STF: teoria <b>pentapartida</b>.",
      "Imposto: fato do contribuinte, não vinculado, receita sem destino. Capacidade contributiva também vale para taxas.",
      "Taxa: polícia ou serviço <b>específico e divisível</b>, utilização efetiva <b>ou potencial</b>. Iluminação (SV 41), segurança e limpeza de rua: não. Lixo domiciliar (SV 19) e incêndio estadual (2025): sim.",
      "Taxa não tem base de imposto, mas pode usar <b>elemento</b> dela (SV 29); nem capital da empresa.",
      "Taxa = lei, compulsória, derivada; tarifa = contrato, facultativa, originária.",
      "Contribuição de melhoria: FG = <b>valorização</b>; limites total (custo) e individual (valorização) estão no CTN, não na CF.",
      "Empréstimo compulsório: só União, só <b>LC</b>; calamidade, guerra, investimento urgente. Absorção de poder aquisitivo não foi recepcionada.",
      "Contribuições: União (sociais, CIDE, corporativas); todos (RPPS dos servidores); Municípios e DF (COSIP). Não incidem na exportação.",
    ],
  });
})();
