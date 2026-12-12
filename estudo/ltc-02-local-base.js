/* LTC · Tópico 02 — Local da operação, base de cálculo, alíquotas e sujeição passiva (LC 214/2025, arts. 11 a 26).
   Fonte: Estratégia Concursos, LTC Aula 02 (PDF simplificado) — teoria, exemplos e questões comentadas.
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
    materia: "ltc",
    id: "local-base-aliquota-sujeito",
    numero: "02",
    edital: { fora: true, nota: "A Reforma Tributária (IBS, CBS, LC 214/2025) não consta no edital SEF-MG 2022, que é anterior a ela. O ICMS de Minas cai em Legislação Tributária de MG e Direito Tributário II." },
    titulo: "Local, base de cálculo, alíquotas e sujeitos",
    subtitulo: "LC 214/2025, arts. 11 a 26 — onde, sobre quanto, a que taxa e quem paga o IBS e a CBS",
    lead: "Para onde vai o IBS, sobre que valor ele incide, quem fixa a alíquota e quem responde pelo pagamento — o princípio do destino aplicado operação por operação.",
    secoes: [
      ["2.1", "Local: bens móveis materiais"],
      ["2.2", "Local: imóveis e regra residual"],
      ["2.3", "Local: serviços e operações especiais"],
      ["2.4", "Base de cálculo: o que entra e o que sai"],
      ["2.5", "Valor de mercado e arbitramento"],
      ["2.6", "Outras regras da base"],
      ["2.7", "Alíquotas"],
      ["2.8", "Contribuintes"],
      ["2.9", "Responsáveis"],
    ],
    base: ["LC 214/2025, arts. 11 a 26 (com a LC 227/2026)", "CF, art. 156-A, § 1º", "ADCT, art. 15 (Fernando de Noronha)", "LC 123/2006, art. 18-A (MEI)"],
    // "Para fixar": frase-resumo + palavras-chave no fim de cada seção
    fixas: {
      "2.1": ["Bem móvel: IBS onde ocorre a <b>entrega</b> (à distância, o destino indicado); <b>veículo</b> vai para o domicílio do destinatário; leilão e bem sem nota, onde o <b>bem está</b>.",
        ["destino","entrega","veículo = domicílio","domicílio principal"]],
      "2.2": ["Imóvel e direito sobre ele: onde o <b>imóvel</b> está (maior área); o resto cai na <b>regra residual</b> — adquirente na onerosa, destinatário na gratuita.",
        ["local do imóvel","maior área","regra residual","adquirente × destinatário"]],
      "2.3": ["Serviço segue a conexão física: <b>prestação</b>, <b>evento</b>, passageiro no <b>início</b>, carga na <b>entrega</b>, pedágio <b>proporcional</b>, telefonia no <b>terminal</b>; compra centralizada vai para a <b>matriz</b>.",
        ["local da prestação","evento","passageiro = início","carga = entrega","matriz"]],
      "2.4": ["Base = <b>valor integral</b> cobrado, calculado <b>por fora</b>: entram juros, frete, seguros e descontos <b>condicionais</b>; saem IBS/CBS, IPI e descontos <b>incondicionais</b>.",
        ["valor integral","por fora","condicional entra","incondicional sai","ICMS/ISS fora até 2032"]],
      "2.5": ["Sem valor confiável, usa-se o <b>valor de mercado</b>; no <b>arbitramento</b>, o fisco segue a ordem: mercado → <b>custo + despesas</b> → preço de órgão, fabricante ou setor.",
        ["valor de mercado","partes relacionadas","arbitramento","ordem de critérios"]],
      "2.6": ["Moeda estrangeira pelo câmbio do <b>BC</b>; derivativo que oculta preço <b>entra</b> na base; devolução usa a <b>mesma base e alíquota</b>; passagem de ida e volta internacional: <b>metade</b>.",
        ["câmbio do BC","derivativo","devolução","metade"]],
      "2.7": ["Alíquota do IBS = <b>Estado + Município de destino</b>; cada ente fixa a sua por lei; sem lei, vale a <b>alíquota de referência</b> do <b>Senado</b>, ajustada a cada mudança de arrecadação.",
        ["soma Estado + Município","alíquota uniforme","referência = Senado","art. 19"]],
      "2.8": ["Contribuinte é o fornecedor com <b>atividade econômica</b>, <b>habitualidade</b> ou <b>profissionalidade</b>; não são: condomínio, consórcio, SCP, <b>nanoempreendedor</b>, produtor rural e TAC.",
        ["habitualidade","importador","nanoempreendedor","podem optar"]],
      "2.9": ["<b>Plataforma digital</b> é <b>responsável</b>, não contribuinte; solidários: quem lida com bem <b>sem documento</b>, transportador (até Correios), <b>leiloeiro</b> e quem oculta a operação.",
        ["plataforma = responsável","solidariedade","sem documento fiscal","grupo econômico sozinho não basta"]],
    },

    corpo: () => [
      /* ------------------------------------------------------------ 2.1 */
      bl(`${sec("2.1", "Local: bens móveis materiais")}
        <p>O local da operação decide <b>qual Estado e qual Município recebem o IBS</b> e, portanto, quais alíquotas se somam. A lógica é o <mark>destino</mark>: tributa-se onde o bem é consumido.</p>
        ${art(`<p><b>Art. 11, I</b> — bem móvel material: o <b>local da entrega ou disponibilização</b> do bem ao destinatário.</p>`)}
        <p>Na venda <b>não presencial</b> (internet, telefone), o local é o <b>destino final indicado pelo adquirente</b>: ao fornecedor, se o transporte é dele; ao transportador, se o próprio adquirente o contratou. A EletroTech, de SP, vende a TV a Dimulé, de BH, com entrega na casa de praia em Florianópolis: o IBS vai para <b>Florianópolis/SC</b> nos dois cenários.</p>`,
        `${lei("LC 214/2025, art. 11, I e § 1º, I")}<p class="espaco"></p>${np("Venda presencial: local da entrega — o próprio estabelecimento do fornecedor, onde o cliente retira.")}`),
      bl(`<h3>Exceções na entrega</h3>
        <ul class="pt">
          <li><b>Veículo</b> automotor terrestre, aquático ou aéreo: <mark>domicílio principal do destinatário</mark>, não o local da entrega. Mariana, de Goiânia, manda entregar o carro em Salvador para pagar alíquota menor — o IBS continua sendo de <b>Goiânia/GO</b>.</li>
          <li>Bem arrematado em <b>leilão judicial</b> ou em licitação de bem <b>apreendido ou abandonado</b>, e bem encontrado <b>sem documento fiscal idôneo</b>: o <b>local onde o bem se encontra</b>. Smartphones guardados em Cuiabá, leiloados em Brasília e arrematados por empresa de Fortaleza: IBS para <b>Cuiabá/MT</b>.</li>
        </ul>`,
        `${lei("Art. 11, § 1º, II e III")}`),
      bl(memo("Domicílio principal (art. 11, § 3º)", `<ul>
          <li>Regra: o endereço do <b>cadastro com identificação única</b>. PF: habitação permanente; havendo nenhuma ou mais de uma, onde as relações econômicas forem mais relevantes. PJ: o <b>estabelecimento</b> para o qual se fornece.</li>
          <li>Sem cadastro: combinação de <b>pelo menos 2 critérios não conflitantes</b>, à escolha do fornecedor — endereço declarado; endereço obtido por informações comerciais; endereço do arranjo de pagamento; IP ou geolocalização.</li>
          <li>Impossível combinar: vale o <b>endereço declarado</b> ao fornecedor.</li></ul>
        <p>Informação falsa que reduza o tributo: a diferença é cobrada do <b>adquirente</b>, com acréscimos (§ 6º).</p>`)),

      /* ------------------------------------------------------------ 2.2 */
      bl(`${sec("2.2", "Local: imóveis e regra residual")}
        <p>Bem <b>imóvel</b>, bem imaterial ou direito <b>relacionado a imóvel</b>, serviço prestado fisicamente sobre imóvel e serviço de administração e intermediação de imóvel: o <mark>local onde o imóvel está</mark>. Se ele ocupar mais de um Município, vale aquele com a <b>maior parte da área</b>.</p>
        <p>O terreno em Campinas e o direito de explorar a areia da mesma propriedade: IBS para Campinas, ainda que comprador e vendedor sejam de outros lugares. Mas um software ou uma patente <b>sem vínculo com imóvel</b> não entra aqui — vai para a regra residual.</p>`,
        `${lei("Art. 11, II e § 2º")}<p class="espaco"></p>${np("O direito sobre imóvel “puxa” a arrecadação para onde o imóvel está.")}`),
      bl(`${art(`<p><b>Art. 11, X</b> — bem ou serviço não abrangido pelos demais incisos: <b>onerosa</b> → domicílio principal do <b>adquirente</b> residente no País, ou do <b>destinatário</b>, se o adquirente estiver no exterior; <b>não onerosa</b> → domicílio principal do <b>destinatário</b>.</p>`)}
        <p>A SoftTech, de SP, vende licença para indústria de Porto Alegre: IBS em <b>Porto Alegre</b>. Doa licenças a uma ONG de Curitiba: operação não onerosa, IBS em <b>Curitiba</b>. A Construtora Alfa, de Fortaleza, compra software para a filial de Recife e um terceiro paga: onerosa, adquirente no País — IBS em <mark>Fortaleza</mark>, não em Recife.</p>`,
        `${lei("Art. 11, X, com redação da LC 227/2026")}${rem("A cessão de espaço para publicidade também segue o inciso X (§ 11).")}`),

      /* ------------------------------------------------------------ 2.3 */
      bl(`${sec("2.3", "Local: serviços e operações especiais")}
        <p>Cada tipo de serviço tem seu ponto de conexão com o território. A tabela é o que mais cai:</p>`,
        `${lei("Art. 11, III a IX")}`),
      larg(`<table class="tab"><thead><tr><th>Serviço</th><th>Local da operação</th><th>Exemplo</th></tr></thead><tbody>
        <tr><td>Sobre a pessoa física ou fruído presencialmente</td><td>Local da <b>prestação</b></td><td>Laura, de BH, faz estética em Salvador: Salvador</td></tr>
        <tr><td>Feiras, congressos, espetáculos (organização)</td><td>Local do <b>evento</b></td><td>Congresso em Curitiba organizado de SP: Curitiba</td></tr>
        <tr><td>Sobre bem móvel material; portuários</td><td>Local da <b>prestação</b></td><td>Caminhão de Natal consertado em Fortaleza: Fortaleza</td></tr>
        <tr><td>Transporte de passageiros</td><td><b>Início</b> do transporte</td><td>Ônibus Goiânia → Salvador comprado em Brasília: Goiânia</td></tr>
        <tr><td>Transporte de carga</td><td>Local da <b>entrega</b> no documento fiscal</td><td>Geladeiras de Joinville entregues em Contagem: Contagem</td></tr>
        <tr><td>Exploração de via (pedágio)</td><td>Cada território, <b>proporcional à extensão</b></td><td>500 km: 200 SP, 250 PR, 50 SC → 40% / 50% / 10%</td></tr>
        <tr><td>Telefonia fixa e comunicação por cabo, fio, fibra</td><td>Local de <b>instalação do terminal</b></td><td>O telefone ou modem de cada unidade</td></tr>
        <tr><td>Demais</td><td>Regra residual do inciso X</td><td>Adquirente (onerosa) ou destinatário</td></tr>
      </tbody></table>`),
      bl(pega("Exceções dentro das exceções", [
        ["Consulta médica online: local da prestação.", "Serviço “presencial” prestado à distância segue o inciso X", "— domicílio do adquirente (§ 5º)."],
        ["Telefonia fixa contratada pela matriz para 50 filiais: cada terminal.", "Aquisição centralizada por contribuinte do regime regular com vários estabelecimentos:", "domicílio do adquirente, isto é, a matriz (§ 4º). Vale também para locação de bem móvel."],
      ])),
      bl(`<h3>Água, gás canalizado e energia elétrica</h3>
        <p>Para <b>consumo</b>: local da entrega ou disponibilização. Sem consumo efetivo (transmissão, geração, distribuição, comercialização de energia): <b>estabelecimento principal do adquirente</b>. Na compra <b>multilateral</b> de energia no mercado livre, vale o estabelecimento do agente que ficou em posição <b>devedora</b> na liquidação da Câmara de Comercialização de Energia Elétrica. No transporte <b>dutoviário de gás</b>: estabelecimento do fornecedor na capacidade de entrada; do adquirente, na de saída.</p>`,
        `${lei("Art. 11, §§ 7º, 9º e 10")}`),
      bl(caiu({ fonte: "FCC · SEFAZ-CE · 2026", tipo: "me", enunciado: "Considera-se local da operação com:",
        opcoes: ["serviço prestado fisicamente sobre a pessoa física, o local do domicílio principal do prestador.", "bem material, em operação realizada de forma presencial, o local da entrega ou disponibilização do bem ao destinatário.", "bem imaterial, em operação onerosa e presencial, o local da entrega ou disponibilização do bem ao destinatário.", "serviço de transporte de passageiros, o local do desembarque constante no documento fiscal.", "serviço de telefonia móvel, prestado por rádio e satélite, o local do domicílio principal do prestador."], correta: 1,
        comentario: "B: art. 11, I. A: local da prestação. C: bem imaterial sem vínculo com imóvel segue o inciso X (domicílio do adquirente). D: início do transporte. E: a LC não usa o domicílio do prestador como local da operação de comunicação." })),
      bl(caiu({ fonte: "FCC · SEFAZ-SP · 2026", tipo: "me", enunciado: "Conforme a LC 214/2025, considera-se local da operação, para fins do IBS, o:",
        opcoes: ["domicílio principal do adquirente, no serviço prestado fisicamente sobre a pessoa física.", "local do destino final, no transporte aéreo ou terrestre de passageiro no território brasileiro.", "domicílio principal do tomador, nos serviços de comunicação por fibras ou meios similares.", "local do estabelecimento do fornecedor, na venda de bem móvel material dentro do estabelecimento, com fornecedor e adquirente presentes.", "endereço do arranjo de pagamento, no abastecimento de água, gás, gasolina e álcool para consumo pessoal."], correta: 3,
        comentario: "D: venda presencial — a entrega ocorre no próprio estabelecimento. A: local da prestação. B: início do transporte. C: local de instalação do terminal. E: não existe essa regra." })),

      /* ------------------------------------------------------------ 2.4 */
      bl(`${sec("2.4", "Base de cálculo: o que entra e o que sai")}
        ${art(`<p><b>Art. 12.</b> A base de cálculo do IBS e da CBS é o <b>valor da operação</b>, salvo disposição em contrário. <b>§ 1º</b> O valor da operação compreende o valor integral cobrado pelo fornecedor <b>a qualquer título</b>.</p>`)}
        <p>Base ampla e uniforme, sem a velha briga entre mercadoria e serviço. E uma virada importante: o IBS e a CBS são calculados <mark>“por fora”</mark> — não entram na própria base. Fogão de R$ 2.000: a alíquota incide sobre R$ 2.000, sem dividir por (1 − alíquota).</p>`,
        `${lei("LC 214/2025, art. 12, caput e § 1º")}`),
      larg(`<div class="duas">
        <div class="caixa"><h4>Integram <small>art. 12, § 1º</small></h4><ul>
          <li><b>Acréscimos</b> de ajuste do valor (reajuste pela bolsa, correção);</li>
          <li><b>juros, multas</b>, acréscimos e encargos (os R$ 600 de juros do parcelamento);</li>
          <li>descontos <b>condicionais</b> (10% se comprar 1.000 unidades no mês);</li>
          <li><b>frete</b> cobrado na operação, feito pelo fornecedor ou por sua conta e ordem;</li>
          <li>tributos e preços públicos, inclusive <b>tarifas</b> (a TUSD na conta de luz);</li>
          <li>demais importâncias: <b>seguros, taxas</b>, garantia estendida.</li></ul></div>
        <div class="caixa"><h4>Não integram <small>art. 12, § 2º</small></h4><ul>
          <li>o próprio <b>IBS e CBS</b>;</li>
          <li>o <b>IPI</b>;</li>
          <li>descontos <b>incondicionais</b> — no documento fiscal e sem evento posterior, inclusive pontos de fidelidade <b>gratuitos</b>;</li>
          <li><b>reembolsos</b> por conta e ordem de terceiros, com documento em nome do terceiro;</li>
          <li><b>ICMS, ISS, PIS e Cofins</b>, de 2026 a 2032;</li>
          <li>COSIP e a contribuição do art. 149-A da CF.</li></ul></div>
      </div>`),
      bl(pega("Pontos de fidelidade", [
        ["Todo uso de pontos é desconto incondicional.", "Só os pontos dados de graça pelo próprio fornecedor;", "Mariana usa R$ 100 em pontos gratuitos num liquidificador de R$ 500: base R$ 400."],
        ["Milhas compradas também reduzem a base.", "Pontos comprados são forma de pagamento:", "a passagem de R$ 2.000 paga com milhas compradas tem base de R$ 2.000."],
      ]), `<p class="espaco"></p>${np("ICMS, ISS, PIS e Cofins “não integram” a base na transição — mas não se subtrai nada do preço: o IBS/CBS incide sobre o valor da operação.")}`),
      bl(caiu({ fonte: "CEBRASPE · SEFAZ-SE · 2025", tipo: "me", enunciado: "Nos termos da LC 214/2025, a base de cálculo do IBS é o valor da operação, assim compreendido o valor integral cobrado pelo fornecedor a qualquer título, incluídos os valores correspondentes:",
        opcoes: ["aos ressarcimentos por operações por conta e ordem de terceiros, com documento fiscal emitido em nome destes.", "aos juros, multas, acréscimos e encargos.", "ao montante da CBS incidente sobre a operação.", "aos descontos incondicionais.", "ao montante do IPI."], correta: 1,
        comentario: "Juros, multas, acréscimos e encargos integram a base (art. 12, § 1º, II). As demais alternativas estão todas no § 2º, entre as exclusões." })),

      /* ------------------------------------------------------------ 2.5 */
      bl(`${sec("2.5", "Valor de mercado e arbitramento")}
        <p>Quando o valor da operação não é transparente, a base é o <b>valor de mercado</b> — o praticado em operações comparáveis entre <b>partes não relacionadas</b> (art. 12, § 4º):</p>
        <ul class="pt">
          <li><b>falta</b> do valor da operação — o valor foi omitido;</li>
          <li>operação <b>sem valor determinado</b> — há valor, mas vago ou dependente de evento (pagar “se o empreendimento der certo”);</li>
          <li>valor <b>não representado em dinheiro</b> — a troca de máquinas por perfumes;</li>
          <li>operação entre <b>partes relacionadas</b> abaixo do mercado — a matéria-prima de R$ 300 mil vendida à subsidiária por R$ 100 mil.</li>
        </ul>`,
        `${lei("Art. 12, § 4º")}`),
      bl(`<p>O <b>arbitramento</b> (art. 13) é feito pela administração quando não se exibem os elementos de prova do valor — inclusive alegando perda, extravio ou sinistro — em operação <b>sem documento fiscal</b> ou com documento <b>inidôneo</b>, ou com valor <b>notoriamente inferior</b> ao de mercado; e sempre que as declarações forem omissas, conflitantes ou não merecerem fé.</p>
        <p>O fisco não arbitra livremente: segue uma <mark>ordem</mark>. Primeiro, o <b>valor de mercado</b>. Na falta dele, o <b>custo</b> acrescido das despesas indispensáveis ou do lucro bruto da escrita; ou o valor fixado por órgão competente, o preço sugerido pelo fabricante ou importador, ou o divulgado por entidades do setor.</p>`,
        `${lei("Art. 13, I e II, parágrafo único")}<p class="espaco"></p>${rem("Cobrança unificada de fornecimentos sem especificar valores também leva ao arbitramento (art. 7º, § 3º).")}`),

      /* ------------------------------------------------------------ 2.6 */
      bl(`${sec("2.6", "Outras regras da base")}
        <ul class="pt">
          <li><b>Moeda estrangeira</b>: conversão pela taxa de câmbio apurada pelo Banco Central.</li>
          <li><b>Derivativo fora de condições de mercado</b> que oculte o valor da operação: o ganho no derivativo entra na base. O minério de R$ 1 milhão faturado por R$ 600 mil com um “ajuste” de R$ 400 mil numa aposta de fachada é tributado por inteiro.</li>
          <li><b>Devolução ou cancelamento</b>: mesma base <b>e</b> mesma alíquota da operação original (arts. 12, § 7º, e 17).</li>
          <li><b>Transporte internacional de passageiros</b> com ida e volta vendidas juntas: base = <mark>metade</mark> do valor.</li>
          <li><b>Energia multilateral</b>: valor da liquidação financeira na CCEE, rateado pela participação de cada estabelecimento no déficit (70% Franca, 30% BH).</li>
        </ul>`,
        `${lei("Art. 12, §§ 5º a 9º")}`),
      bl(caiu({ fonte: "CEBRASPE · SEFAZ-RJ · 2025", tipo: "me", enunciado: "Caso os trechos de ida e volta no transporte internacional de passageiros sejam vendidos em conjunto, a base de cálculo da CBS será:",
        opcoes: ["a metade do valor cobrado.", "o valor de mercado da passagem de volta.", "o valor cobrado.", "o valor de mercado da passagem de ida.", "arbitrado pela administração tributária."], correta: 0,
        comentario: "Art. 12, § 8º: vendidos em conjunto ida e volta, a base é a metade do valor cobrado." })),

      /* ------------------------------------------------------------ 2.7 */
      bl(`${sec("2.7", "Alíquotas")}
        <p>Cada ente fixa a sua por <b>lei específica</b>: a <b>União</b>, a da CBS; cada <b>Estado</b> e cada <b>Município</b>, a sua parcela do IBS; o <b>DF</b>, as duas. Em Fernando de Noronha, <b>Pernambuco</b> exerce também a competência municipal. A alíquota do IBS na operação é a <mark>soma Estado de destino + Município de destino</mark> (ou a do DF), sendo destino o local definido no art. 11.</p>
        <p>Ao fixá-la, o ente pode <b>vincular</b> à alíquota de referência da sua esfera (acrescentando ou subtraindo pontos percentuais) ou fixar <b>sem vínculo</b>. Sem lei específica, aplica-se a <b>alíquota de referência</b>. A alíquota de cada ente é a <b>mesma para todas as operações</b>, salvo as hipóteses da própria LC (alíquota uniforme).</p>`,
        `${lei("LC 214/2025, arts. 14 a 17")}<p class="espaco"></p>${np("A soma do IBS é Estado + Município. A União não entra: a dela é a CBS.")}`),
      bl(`<h3>Alíquota de referência</h3>
        <p>É fixada por <b>resolução do Senado Federal</b>: CBS de 2027 a 2035; IBS de 2029 a 2035; depois de 2035, repetem-se as do ano anterior. Funciona como âncora para manter a arrecadação.</p>
        <p>Por isso o art. 19: toda alteração na <b>legislação federal</b> que reduza ou eleve a arrecadação do IBS ou da CBS (devolução a pessoas físicas, regimes diferenciados, Simples Nacional) tem de ser <b>compensada</b> por ajuste das alíquotas de referência e só entra em vigor junto com esse ajuste. Os cálculos são do Comitê Gestor e do Executivo da União, homologados pelo <b>TCU</b>, e o Senado fixa o ajuste. Projetos de LC que mexam na arrecadação só são apreciados com <b>estimativa de impacto</b> nas alíquotas (art. 20).</p>`,
        `${lei("Arts. 18 a 20")}${rem("Prazos do art. 19, § 2º: 60 dias para enviar ao TCU; 60 para o TCU pedir ajustes; 30 para ajustar; 30 para o TCU decidir; 30 para o Senado.")}`),
      bl(caiu({ fonte: "FCC · SEFAZ-SP · 2026", tipo: "me", enunciado: "Sobre a alíquota do IBS, segundo a LC 214/2025:",
        opcoes: ["cada Município fixará sua alíquota por lei específica, podendo vinculá-la, com acréscimo ou decréscimo de pontos percentuais, à alíquota de referência da sua esfera, fixada por resolução do Senado.", "cada Estado fixará sua alíquota, obrigatoriamente vinculada à alíquota de referência fixada pelo Comitê Gestor.", "sem lei específica, aplica-se a alíquota de referência geral do ano anterior, fixada pelo Comitê Gestor.", "a alíquota do IBS na operação é a soma das alíquotas da União, do Estado e do Município de destino.", "a alíquota de cada ente é a mesma para todas as operações, vedada qualquer distinção."], correta: 0,
        comentario: "A combina os arts. 14, III, 14, § 2º, I e 18. B: a vinculação é facultativa e a referência vem do Senado. C: aplica-se a referência da respectiva esfera. D: a União não entra no IBS. E: há ressalvas previstas na própria LC." })),

      /* ------------------------------------------------------------ 2.8 */
      bl(`${sec("2.8", "Contribuintes")}
        ${art(`<p><b>Art. 21.</b> É contribuinte do IBS e da CBS: I — o <b>fornecedor</b> que realizar operações: a) no desenvolvimento de atividade econômica; b) de modo <b>habitual</b> ou em volume que caracterize atividade econômica; ou c) de forma <b>profissional</b>, ainda que a profissão não seja regulamentada; II — o <b>adquirente</b>, na aquisição de bem apreendido ou abandonado em licitação pública ou em <b>leilão judicial</b>; III — o <b>importador</b>; IV — os demais previstos na LC.</p>`)}
        <p>Todo contribuinte deve se <b>inscrever</b> no cadastro. O fornecedor do <b>exterior</b> que realiza operações no País também deve se cadastrar — como contribuinte, ou como responsável nas importações.</p>`,
        `${lei("LC 214/2025, art. 21")}<p class="espaco"></p>${rem("Fornecedor ≠ contribuinte: falta habitualidade, atividade econômica ou profissionalidade (Tópico 01).")}`),
      bl(memo("Não são contribuintes (art. 26)", `<ul>
          <li><b>condomínio edilício</b>, <b>consórcio</b> e <b>SCP</b> — podem optar pelo regime regular;</li>
          <li><b>nanoempreendedor</b>: PF com receita bruta inferior a <b>50% do limite do MEI</b> (R$ 40.500/ano) que não aderiu ao MEI — pode optar; motorista e entregador de aplicativo contam só <b>25%</b> do valor bruto;</li>
          <li><b>fundos de investimento</b> (com ressalvas) e <b>fundos patrimoniais</b>;</li>
          <li><b>produtor rural</b> (art. 164) e <b>transportador autônomo de carga</b> — podem optar;</li>
          <li>planos de saúde de <b>autogestão</b> sem fins lucrativos e <b>previdência complementar fechada</b> — se descumprirem o art. 14 do CTN, viram contribuintes.</li></ul>`),
        `<p class="espaco"></p>${np("Condomínio que não opta e cuja receita de taxas é menor que <b>80%</b> da receita total: paga sobre suas operações econômicas e credita proporcionalmente.")}${rem("Consórcio sem opção: pagam os consorciados, na proporção. SCP sem opção: paga o sócio ostensivo.")}`),
      bl(caiu({ fonte: "FCC · SEFAZ-CE · 2026", tipo: "me", enunciado: "É contribuinte do IBS, entre outros:",
        opcoes: ["o fornecedor que realizar operações de forma profissional, ainda que a profissão não seja regulamentada.", "o importador pessoa jurídica, apenas quando importar em nome próprio para revenda.", "a pessoa prevista, expressa ou implicitamente, no Regulamento.", "o adquirente de bem ou serviço desacobertado de documento fiscal hábil.", "as pessoas inscritas no cadastro responsáveis por obrigações do IBS, ICMS ou ISS."], correta: 0,
        comentario: "A repete o art. 21, I, c. Todo importador é contribuinte; só a LC (não o regulamento) define contribuintes; o adquirente de bem sem documento é responsável solidário (art. 24), não contribuinte." })),
      bl(caiu({ fonte: "FCC · SEFAZ-SP · 2026", tipo: "me", enunciado: "Segundo a LC 214/2025, sobre quem é e quem não é contribuinte do IBS:",
        opcoes: ["o adquirente é contribuinte na aquisição de bem apreendido ou abandonado, em leilão de seguradora ou judicial, ou em bingo ou sorteio sem fim lucrativo.", "as plataformas digitais são contribuintes nas operações por seu intermédio, e o fornecedor é responsável solidário.", "o fornecedor do exterior é contribuinte e deve se cadastrar caso exporte para destinatário no Brasil não contribuinte.", "o nanoempreendedor é contribuinte, mas pode optar por ser não contribuinte.", "o produtor rural com receita inferior a R$ 3,6 milhões no ano não é contribuinte, mas pode optar, a qualquer tempo, pelo regime regular."], correta: 4,
        comentario: "E: art. 26, VI e § 1º, IV c/c art. 164. A: só licitação pública e leilão judicial. B: a plataforma é responsável, não contribuinte. D: é o contrário — o nanoempreendedor não é contribuinte e pode optar por ser." })),

      /* ------------------------------------------------------------ 2.9 */
      bl(`${sec("2.9", "Responsáveis")}
        <h3>Plataformas digitais</h3>
        <p>Plataforma digital é a que <b>intermedeia</b> operações não presenciais ou eletrônicas e <b>controla</b> ao menos um elemento essencial: <mark>cobrança, pagamento, termos e condições ou entrega</mark>. Não é plataforma a que faz <b>só</b> acesso à internet, pagamento por instituição autorizada pelo BC, publicidade, ou busca e comparação sem cobrar pelas vendas.</p>
        <p>A plataforma — ainda que <b>estrangeira</b>, e obrigada a se inscrever no regime regular — é responsável pelo IBS/CBS das operações que intermedeia: <b>solidariamente com o adquirente e em substituição ao fornecedor do exterior</b>; e <b>solidariamente com o fornecedor nacional</b> se não prestar as informações ao fisco ou se o fornecedor não emitir o documento fiscal. Não responde quando não controla nenhum elemento essencial, nem pelas diferenças quando houver <b>split payment</b> com as informações prestadas.</p>`,
        `${lei("LC 214/2025, arts. 22 e 23")}<p class="espaco"></p>${np("Plataforma é <b>responsável</b>, não contribuinte.")}${rem("Pode optar, com anuência do fornecedor, por emitir os documentos e pagar, ou por ser substituta tributária (§§ 12 e 13).")}`),
      bl(`<h3>Responsáveis solidários (art. 24)</h3>
        <ul class="pt">
          <li>quem adquire, recebe, mantém em depósito bem ou toma serviço <b>sem documento fiscal idôneo</b>;</li>
          <li>o <b>transportador</b> — inclusive os <b>Correios</b>, apesar da imunidade — pelo bem sem documento ou entregue em local diferente do documento;</li>
          <li>o <b>leiloeiro</b>, pelo tributo da operação em leilão;</li>
          <li>o desenvolvedor de <b>software</b> de registro com funções para fraudar;</li>
          <li>quem concorre por <b>ocultação</b> da operação ou do valor (limitado ao valor ocultado) ou por <b>abuso da personalidade jurídica</b> — o mero grupo econômico, sozinho, não basta;</li>
          <li>entreposto aduaneiro, recinto alfandegado, depositário e despachante, em hipóteses ligadas a exportação e importação irregulares.</li>
        </ul>
        <p>A responsabilidade abrange o tributo <b>com correção, multa de mora, multas punitivas e encargos</b> (art. 25).</p>`,
        `${lei("Arts. 24 e 25")}`),
    ].join(""),

    minuto: [
      "Bem móvel: local da <b>entrega</b>; à distância, o destino indicado pelo adquirente. <b>Veículo</b>: domicílio do destinatário. Leilão e bem sem nota: onde o bem está.",
      "Imóvel e direitos sobre ele: onde o <b>imóvel</b> está (maior área). Residual: adquirente (onerosa) ou destinatário (não onerosa ou adquirente no exterior).",
      "Serviço sobre pessoa ou bem: onde é prestado. Evento: local do evento. Passageiros: <b>início</b>. Carga: entrega. Pedágio: proporcional. Telefonia fixa: terminal.",
      "Compra centralizada por contribuinte com vários estabelecimentos: <b>matriz</b>.",
      "Base = valor integral cobrado. Entram juros, multas, descontos <b>condicionais</b>, frete, seguros. Saem IBS/CBS, IPI, descontos <b>incondicionais</b>, reembolsos, ICMS/ISS/PIS/Cofins (2026–2032).",
      "Valor de mercado: falta de valor, valor indeterminado, não monetário, partes relacionadas. Arbitramento: mercado → custo + despesas → preço de órgão/fabricante/setor.",
      "Devolução: mesma base e mesma alíquota. Ida e volta internacional: <b>metade</b>.",
      "Alíquota do IBS = Estado + Município de destino (ou DF). Sem lei: alíquota de referência, fixada pelo <b>Senado</b>.",
      "Contribuinte: fornecedor com atividade econômica, habitualidade ou profissionalidade; arrematante em leilão; importador.",
      "Não contribuintes: condomínio, consórcio, SCP, nanoempreendedor (&lt; 50% do MEI), produtor rural, TAC. Plataforma digital = <b>responsável</b>.",
    ],
  });
})();
