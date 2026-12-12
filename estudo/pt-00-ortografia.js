/* Língua Portuguesa · Tópico 00 — Ortografia: acentuação, hífen, emprego das letras e expressões problemáticas.
   Fonte: Estratégia Concursos, Língua Portuguesa Aula 00 (Receita Federal, PDF simplificado) — teoria e questões FGV comentadas.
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
    materia: "portugues",
    id: "ortografia-acentuacao",
    numero: "00",
    edital: { disc: "port", itens: "4 · Estruturas linguísticas na construção de mensagens — ortografia e acentuação" },
    titulo: "Ortografia: acentuação, hífen e expressões problemáticas",
    subtitulo: "Sílaba tônica, dígrafos e encontros vocálicos · regras de acentuação e do hiato · acentos diferenciais · hífen · emprego das letras · maiúsculas · porquês e companhia",
    lead: "A FGV raramente pede “acentue a palavra”: ela pergunta se duas palavras se acentuam pela mesma regra, se um hífen sobreviveu ao Acordo ou qual porquê cabe na frase. Este tópico dá o raciocínio para responder sem decorar listas.",
    secoes: [
      ["0.1", "Sílaba tônica e para que serve o acento"],
      ["0.2", "Fonemas, letras e dígrafos"],
      ["0.3", "Encontros vocálicos e sílabas"],
      ["0.4", "Regras gerais de acentuação"],
      ["0.5", "A regra do hiato"],
      ["0.6", "Acentos diferenciais"],
      ["0.7", "Hífen: a regra dos prefixos"],
      ["0.8", "Hífen: casos especiais"],
      ["0.9", "Emprego das letras"],
      ["0.10", "Maiúsculas, siglas e abreviações"],
      ["0.11", "Expressões problemáticas"],
      ["0.12", "O que o Acordo Ortográfico mudou"],
    ],
    base: ["Acordo Ortográfico da Língua Portuguesa (1990), promulgado pelo Decreto 6.583/2008 e obrigatório desde 2016", "Vocabulário Ortográfico da Língua Portuguesa (VOLP), da Academia Brasileira de Letras", "Banca: FGV (edital SEF-MG 2022)"],
    // "Para fixar": frase-resumo + palavras-chave no fim de cada seção
    fixas: {
      "0.1": ["<b>Acento tônico</b> é força na fala e toda palavra tem; <b>acento gráfico</b> é sinal escrito e só algumas têm. O acento serve para <b>diferenciar</b> palavras: sabia, sabiá, sábia.",
        ["tônica × átona", "acento tônico ≠ gráfico", "monossílabo átono = palavra de apoio", "agudo aberto · circunflexo fechado"]],
      "0.2": ["<b>Fonema</b> é som que distingue palavras; <b>letra</b> é o desenho do som. <b>Dígrafo</b> = duas letras e <b>um</b> som, por isso a palavra fica com menos fonemas que letras.",
        ["fonema × letra", "dígrafo = 1 som", "rr · ss · sc · sç · xc se separam", "encontro consonantal = 2 sons"]],
      "0.3": ["Cada sílaba tem <b>uma vogal</b>: <b>ditongo</b> e <b>tritongo</b> ficam na mesma sílaba; <b>hiato</b> separa duas vogais. AM/EN no meio da palavra é <b>dígrafo</b> (1 som); no fim, <b>ditongo nasal</b> (2 sons).",
        ["ditongo crescente × decrescente", "tritongo", "hiato", "dígrafo nasal × ditongo nasal", "polissílaba = 4+"]],
      "0.4": ["Acentuam-se <b>todas as proparoxítonas</b>; oxítonas e monossílabos em <b>A, E, O, EM, ENS</b> e ditongo aberto; paroxítonas em <b>tudo o resto</b> e em <b>ditongo oral</b>. Tonicidade diferente = <b>regra diferente</b>.",
        ["oxítona", "paroxítona", "proparoxítona", "ditongo oral", "ideia e heroico sem acento"]],
      "0.5": ["Acentua-se o <b>I</b> ou <b>U tônico</b> do hiato quando fica <b>sozinho ou com S</b> na sílaba (saúde, país); não leva acento antes de <b>NH</b> (rainha) nem depois de ditongo em paroxítona (feiura).",
        ["I e U tônicos", "sozinho ou com S", "rainha", "feiura × Piauí", "juiz, ruim"]],
      "0.6": ["Sobraram os diferenciais <b>pôde/pode</b>, <b>pôr/por</b> e o circunflexo de <b>plural</b> em têm, vêm, mantêm; <b>quê</b> só leva acento como substantivo, interjeição ou no fim da frase.",
        ["pôde × pode", "pôr × por", "têm = plural", "fôrma facultativo", "quê no fim"]],
      "0.7": ["Com prefixo, <b>os diferentes se atraem</b>: hífen só separa <b>letras iguais</b> (micro-ondas, super-resistente) e vem sempre antes de <b>H</b>; vogal + R/S <b>dobra</b> a consoante (antissocial); <b>co</b> nunca tem hífen.",
        ["letras iguais", "antes de H", "dobra RR/SS", "co sem hífen", "não e quase sem hífen"]],
      "0.8": ["Sempre com hífen: <b>ex, vice, recém, sem, além, aquém</b> e os tônicos <b>pré, pró, pós</b>. <b>Bem</b> tem hífen (menos benfeito, benquerer); <b>mal</b> só antes de vogal ou H. Locução com preposição perde o hífen: <b>mão de obra</b>.",
        ["ex-, vice-, recém-", "pré-escolar × preexistente", "bem-vindo × benfeitor", "mal-estar × malcriado", "girassol, paraquedas"]],
      "0.9": ["A palavra derivada <b>herda a grafia</b> da primitiva: pretender → pretensão, ceder → concessão, gredir → agressão; -ês/-esa de origem com <b>S</b>, -ez/-eza de qualidade com <b>Z</b>; -agem com <b>G</b>, -jar mantém o <b>J</b>.",
        ["derivada segue a primitiva", "-nder → -ns-", "-ceder → -cess-", "ês × ez", "viajem × viagem", "enxergar"]],
      "0.10": ["Maiúscula marca o <b>particular</b>: nomes próprios, o Estado, títulos, datas oficiais, áreas do saber; minúscula após <b>dois-pontos</b> e nos pontos cardeais como <b>direção</b>. Sigla de até 3 letras: tudo maiúsculo.",
        ["particular × geral", "Nordeste × de norte a sul", "minúscula após dois-pontos", "Detran × BNDES", "PDFs"]],
      "0.11": ["<b>Por que</b> pergunta (ou = pelo qual), <b>porque</b> explica, <b>por quê</b> fecha a frase, <b>o porquê</b> é o motivo. <b>Mal</b> × bem, <b>mau</b> × bom; <b>onde</b> pede “em”, <b>aonde</b> pede “a”; <b>em vez de</b> serve sempre.",
        ["4 porquês", "mal × mau", "há × a", "onde × aonde", "a fim de", "a par", "senão × se não"]],
      "0.12": ["O Acordo <b>matou o trema</b>, o acento de <b>ideia</b>, <b>heroico</b> e <b>jiboia</b>, o circunflexo de <b>voo</b> e <b>creem</b> e quase todos os diferenciais; oxítonas como <b>herói</b> e <b>papéis</b> continuam acentuadas.",
        ["sem trema", "voo, enjoo", "creem, leem", "paroxítona com ditongo aberto", "polo, para"]],
    },

    corpo: () => [
      /* ------------------------------------------------------------ 0.1 */
      bl(`${sec("0.1", "Sílaba tônica e para que serve o acento")}
        <p>Comece pela fala. Diga em voz alta “saci” e “café”: em ambas a última sílaba sai com mais força. Essa sílaba pronunciada com mais intensidade é a <b>sílaba tônica</b>; as outras, mais fracas, são <b>átonas</b>. Toda palavra com mais de uma sílaba tem uma tônica — esse é o <b>acento tônico</b>, que existe só no som.</p>
        <p>Já o <b>acento gráfico</b> é o sinal escrito (´ ou ^). “Saci” tem acento tônico na última sílaba, mas nenhum acento gráfico; “café” tem os dois. Os dois andam muito juntos, mas <mark>não são a mesma coisa</mark>: a prova adora trocar um pelo outro.</p>
        <p>A gramática dá nome a essas áreas: <b>ortoépia</b> estuda a pronúncia correta (falar “gratuito” e não “gratuíto”); <b>prosódia</b> estuda a sílaba tônica (dizer “rubrica”, com tônica no <i>bri</i>, e não “rúbrica”). Acentuação usa as duas.</p>`,
        `${np("“A palavra saci não tem acento” — depende: não tem acento <b>gráfico</b>, mas tem acento <b>tônico</b> na última sílaba.")}`),
      bl(`<h3>Monossílabos tônicos e átonos</h3>
        <p><b>Monossílabo</b> é palavra de uma sílaba só. O <b>tônico</b> tem força própria e se pronuncia sozinho: <i>pé, pó, meu, dor, mês</i>. O <b>átono</b> não tem força: apoia-se na palavra vizinha como se fosse uma sílaba dela. São palavras de ligação, sem sentido próprio — artigos, preposições, conjunções e pronomes oblíquos: <i>o, a, de, em, por, com, que, se, me</i>.</p>
        <p>Teste em “Embaixo estão as tarifas <u>em</u> baixa temporada”: o “em” solto sai tão fraco quanto o “em” de <i>embaixo</i>. É átono.</p>`,
        `${rem("O “que” é átono como conjunção ou pronome; vira tônico (e ganha acento) como substantivo: “um quê de mistério” (0.6).")}`),
      bl(`<h3>Para que serve o acento gráfico</h3>
        <p>O acento existe para <b>diferenciar palavras</b> que, sem ele, seriam escritas igual. Às vezes muda até a classe gramatical:</p>
        <ul class="pt">
          <li><b>sabia</b> (verbo saber) · <b>sabiá</b> (o pássaro, substantivo) · <b>sábia</b> (adjetivo: pessoa que sabe muito);</li>
          <li><b>acumulo</b> (eu acumulo, verbo) · <b>acúmulo</b> (substantivo);</li>
          <li><b>avó</b> (agudo: som <b>aberto</b>) · <b>avô</b> (circunflexo: som <b>fechado</b>).</li>
        </ul>
        <p>Por isso a FGV pergunta qual palavra “só existe com acento”: quase toda palavra acentuada tem uma gêmea sem acento — <i>história/historia</i> (verbo historiar), <i>país/pais</i>, <i>até/ate</i> (verbo atar).</p>`,
        `${np("Agudo = timbre aberto (avó, pé); circunflexo = timbre fechado (avô, mês).")}`),
      bl(caiu({ fonte: "FGV · ALERJ · 2017", tipo: "me", enunciado: "Entre as palavras abaixo, aquela que só existe com acento gráfico é:",
        opcoes: ["história;", "evidência;", "até;", "país;", "humanitárias."], correta: 4,
        comentario: "Todas as outras têm uma gêmea sem acento: <i>historia</i> (historiar), <i>evidencia</i> (evidenciar), <i>ate</i> (atar), <i>pais</i> (plural de pai). “Humanitarias” não existe." })),

      /* ------------------------------------------------------------ 0.2 */
      bl(`${sec("0.2", "Fonemas, letras e dígrafos")}
        <p><b>Fonema</b> é a menor unidade de som capaz de distinguir uma palavra de outra. Em P-A-T-O há quatro fonemas; troque o /p/ por /g/ e nasce outra palavra, GATO. O mesmo vale para <i>moço, moça, maço</i>.</p>
        <p><b>Letra</b> é o símbolo escrito que representa o som. Quase sempre há uma letra para cada fonema, mas não sempre: em <i>machado</i>, o “ch” são duas letras para um som só; o “h” sozinho no início (<i>hoje</i>) não tem som nenhum.</p>
        <p><b>Dígrafo</b> é justamente isso: <mark>duas letras que formam um único som</mark>. Toda vez que há dígrafo, a palavra tem <b>menos fonemas do que letras</b> — “chuva” tem 5 letras e 4 fonemas.</p>`,
        `${np("Contar letras e fonemas: ache primeiro os dígrafos e o H mudo. Cada um tira um fonema da conta.")}`),
      larg(`<table class="tab"><thead><tr><th>Dígrafos consonantais</th><th>Exemplos</th><th>Dígrafos vocálicos (nasais)</th><th>Exemplos</th></tr></thead><tbody>
        <tr><td>CH · LH · NH</td><td>chá, malha, banha</td><td>AM · AN</td><td>campo, canto</td></tr>
        <tr><td>QU · GU (antes de E/I, sem som de U)</td><td>quero, guerra</td><td>EM · EN</td><td>tempo, vento</td></tr>
        <tr><td>RR · SS</td><td>carro, passo</td><td>IM · IN</td><td>limbo, lindo</td></tr>
        <tr><td>SC · SÇ · XC · XS</td><td>nascer, nasça, exceção, exsudar</td><td>OM · ON · UM · UN</td><td>ombro, onda, tumba, mundo</td></tr>
      </tbody></table>`),
      bl(`<h3>Encontro consonantal não é dígrafo</h3>
        <p>No <b>encontro consonantal</b> há duas consoantes seguidas e <b>cada uma tem seu som</b>: <i>brado, claro, transtorno</i>. Pode ficar na mesma sílaba (<i>CLI-ma, LE-tra, PSI-co-se</i>) ou em sílabas separadas (<i>AD-ven-to, OB-tu-so, ÉT-ni-co</i>).</p>
        <p>Na separação de sílabas, os dígrafos <b>RR, SS, SC, SÇ, XC e XS se separam</b> (<i>car-ro, nas-cer, ex-ce-ção</i>); CH, LH, NH, QU e GU ficam juntos (<i>ma-cha-do</i>).</p>`,
        `${rem("Prefixo terminado em consoante cede a consoante à vogal seguinte: de-ses-pe-ra-do, su-ben-ten-di-do.")}`),
      bl(caiu({ fonte: "FGV · Pref. Salvador-BA · 2017", tipo: "me", enunciado: "Assinale a opção que indica a separação silábica errada.",
        opcoes: ["Meados = me-a-dos.", "Passado = pas-sa-do.", "Esmagamento = es-ma-ga-men-to.", "Desesperadamente = des-es-pe-ra-da-men-te.", "Fantasma = fan-tas-ma."], correta: 3,
        comentario: "O certo é <b>de-ses-pe-ra-da-men-te</b>: o S final do prefixo “des” se junta à vogal que vem depois." })),

      /* ------------------------------------------------------------ 0.3 */
      bl(`${sec("0.3", "Encontros vocálicos e sílabas")}
        <p>A regra que organiza tudo: <mark>cada sílaba tem uma, e só uma, vogal</mark>. Mas há sons que parecem vogal e são fracos — o “i” de <i>pais</i>, o “u” de <i>meu</i>. Esse som fraco se chama <b>semivogal</b>: apoia-se na vogal e não forma sílaba sozinho.</p>
        <ul class="pt">
          <li><b>Ditongo</b>: vogal + semivogal na <b>mesma sílaba</b> — <i>pais, meu, céu, glória</i>. É <b>crescente</b> quando a semivogal vem antes (his-tó-<b>ria</b>, á-<b>gua</b>: o som “cresce”) e <b>decrescente</b> quando vem depois (<b>pai</b>, i-mó-<b>veis</b>).</li>
          <li><b>Tritongo</b>: semivogal + vogal + semivogal na mesma sílaba — U-ru-<b>guai</b>, sa-<b>guão</b>, de-sá-<b>guem</b>.</li>
          <li><b>Hiato</b>: duas vogais em <b>sílabas diferentes</b> — pa-<b>í</b>s, sa-<b>ú</b>-de, ve-<b>í</b>-cu-lo.</li>
        </ul>
        <p>Compare <i>pais</i> (uma sílaba: o “i” é semivogal, ditongo) com <i>país</i> (duas sílabas: o “í” é vogal, hiato). O acento existe exatamente para mostrar a diferença.</p>`,
        `${np("A FGV cobrou a pronúncia de “gratuito”: o “ui” é ditongo, a tônica é <b>tui</b> (gra-<b>tui</b>-to), sem acento. “Gratuíto” está errado.")}`),
      bl(`<h3>Quantas sílabas</h3>
        <p><b>Monossílaba</b> (uma: pá, chá) · <b>dissílaba</b> (duas: so-fá) · <b>trissílaba</b> (três: mé-di-co) · <b>polissílaba</b> (<mark>quatro ou mais</mark>: ja-ca-ran-dá). “Perenes” (pe-re-nes) é trissílaba, não polissílaba.</p>
        <h3>Dígrafo nasal × ditongo nasal</h3>
        <p>No meio da palavra, o M ou N depois da vogal só a torna nasal, como um til: em <i>amplo</i>, “am” soa ã — <b>um som</b>, dígrafo nasal. No fim da palavra, AM e EM soam como duas vogais: <i>chegam</i> = “chegãu”, <i>batem</i> = “batẽi” — <b>dois sons</b>, ditongo nasal.</p>`,
        `${rem("Dígrafo nasal: am, an, em, en, im, in, om, on, um, un + consoante. Ditongo nasal: -am e -em finais (falam, também, ontem).")}`),
      bl(caiu({ fonte: "FGV · Câmara de Salvador-BA · 2018", tipo: "ce", enunciado: "Um adesivo dizia: “A salvação é um presente gratuito que Deus dá aos homens”. A impropriedade dessa frase está em errar na acentuação da palavra “gratuito”.", resposta: false,
        comentario: "“Gratuito” não leva acento: o “ui” é ditongo e a tônica é <b>tui</b>. A grafia está certa; o erro comum é na pronúncia (“gratuíto”)." })),

      /* ------------------------------------------------------------ 0.4 */
      bl(`${sec("0.4", "Regras gerais de acentuação")}
        <p>Em português a sílaba tônica é sempre uma das <b>três últimas</b>. Daí os três nomes, que você precisa achar antes de qualquer regra:</p>
        <ul class="pt">
          <li><b>Oxítona</b>: tônica na última — va-ta-<b>pá</b>, de-va-<b>gar</b>, car-ros-<b>sel</b>;</li>
          <li><b>Paroxítona</b>: tônica na penúltima — es-<b>co</b>-la, se-cre-<b>tá</b>-ria, <b>fá</b>-cil;</li>
          <li><b>Proparoxítona</b>: tônica na antepenúltima — <b>mé</b>-di-co, <b>lâm</b>-pa-da.</li>
        </ul>
        <p>Cada regra vale para <b>um</b> desses grupos e olha a <b>terminação</b> da palavra. Daí o atalho que resolve metade das questões: <mark>se as duas palavras têm tonicidade diferente, não são acentuadas pela mesma regra</mark>. <i>Parabéns</i> (oxítona) e <i>lúmen</i> (paroxítona) nunca estão na mesma regra. A única exceção é a regra do hiato (0.5), que vale para oxítonas e paroxítonas.</p>`,
        `${np("Pergunta típica da FGV: “as duas palavras se acentuam pela mesma regra?”. Classifique a tonicidade primeiro.")}`),
      bl(`<h3>1. Monossílabos tônicos e oxítonas</h3>
        <p>Acentuam-se quando terminam em <b>A, E, O</b> (com ou sem S) e em <b>ditongo aberto ÉU, ÉI, ÓI</b>. As oxítonas acrescentam <b>EM e ENS</b>:</p>
        <ul class="pt">
          <li>monossílabos: pá, pé, mês, dó, pó, nós · céu, réis, dói;</li>
          <li>oxítonas: sofá, café, você, avó, cipó · chapéu, papéis, herói, anzóis · alguém, também, parabéns, armazéns.</li>
        </ul>
        <p>Oxítona em I ou U <b>não</b> leva acento por essa regra: <i>saci, caju, sucuri, tatu</i>.</p>
        <h3>2. Paroxítonas: o espelho das oxítonas</h3>
        <p>Pense ao contrário: a paroxítona é acentuada em <mark>todas as terminações, exceto A, E, O, EM, ENS</mark> — justamente as que acentuam a oxítona. Então <i>mata, abade, copo, homem, itens</i> ficam sem acento; e ganham acento <i>fácil, hífen, álbum, caráter, tórax, júri, lápis, vírus, bíceps, órfão, ímã, próton</i>.</p>
        <p>Há ainda uma regra <b>específica</b>, a que mais cai: acentua-se a paroxítona terminada em <b>ditongo oral</b> — <i>história, série, água, indivíduos, imóveis, distância, primário, jóquei</i>. Cuidado: <i>água</i> não termina em “a”, termina no ditongo “ua”.</p>
        <h3>3. Proparoxítonas: todas</h3>
        <p>Toda proparoxítona é acentuada, sem olhar a terminação: <i>página, átomo, relâmpago, caótico, penúltimo</i>. É a regra mais simples e prevalece sobre qualquer outra.</p>`,
        `${rem("Hífen tem acento (paroxítona em -en); hifens não tem (termina em -ens, igual a itens).")}${np("Méier e destróier têm acento: terminam em R, regra geral das paroxítonas.")}`),
      larg(`<table class="tab"><thead><tr><th>Grupo</th><th>Acentua quando termina em</th><th>Exemplos</th><th>Não acentua</th></tr></thead><tbody>
        <tr><td>Monossílabo tônico</td><td>A, E, O (+S) · ÉU, ÉI, ÓI</td><td>já, pé, nós · céu, dói</td><td>mi, tu, cru</td></tr>
        <tr><td>Oxítona</td><td>A, E, O (+S) · EM, ENS · ÉU, ÉI, ÓI</td><td>sofá, você, cipó, alguém, parabéns, troféu, papéis, herói</td><td>saci, caju, devagar, anel</td></tr>
        <tr><td>Paroxítona — regra geral</td><td>qualquer coisa <b>menos</b> A, E, O, EM, ENS</td><td>fácil, hífen, álbum, caráter, tórax, lápis, bíceps, órfão, ímã</td><td>mesa, abade, homem, itens, hifens</td></tr>
        <tr><td>Paroxítona — regra específica</td><td>ditongo oral (crescente ou decrescente)</td><td>história, série, água, imóveis, jóquei</td><td>ideia, heroico (ditongo <b>aberto</b>, 0.12)</td></tr>
        <tr><td>Proparoxítona</td><td>sempre</td><td>médico, lâmpada, caótico</td><td>—</td></tr>
      </tbody></table>`),
      bl(`<h3>A proparoxítona “aparente”</h3>
        <p>Palavras como <i>história</i> podem ser divididas de dois jeitos: his-tó-<b>ria</b> (paroxítona terminada em ditongo crescente) ou his-tó-ri-a (proparoxítona). A segunda leitura se chama <b>proparoxítona aparente</b> ou eventual, e o próprio Acordo a menciona.</p>
        <p>Para a prova, a regra dominante é a da <mark>paroxítona terminada em ditongo</mark>. Só pense na proparoxítona aparente quando nenhuma outra alternativa servir — e a FGV é uma das poucas bancas que já fez isso (veja a questão da “cóclea” abaixo).</p>`,
        `${np("Se a banca disser que três palavras como história, série e água se acentuam “pela mesma regra”, está certo por qualquer das duas leituras.")}`),
      bl(pega("Regras parecidas, regras diferentes", [
        ["“Três” e “até” seguem a mesma regra.", "Não:", "três é monossílabo tônico; até é oxítona. Mesma terminação, grupos diferentes."],
        ["“Elétricos”, “pálidas” e “móveis” seguem a mesma regra.", "Não:", "as duas primeiras são proparoxítonas; móveis é paroxítona terminada em ditongo (TCE-RJ 2021)."],
        ["“Cérebro, ergométrica e evidências são proparoxítonas.”", "Errado:", "evi-dên-cias é paroxítona terminada em ditongo."],
      ])),
      bl(caiu({ fonte: "FGV · TJ-AL · 2018", tipo: "me", enunciado: "Duas palavras do texto que obedecem à mesma regra de acentuação gráfica são:",
        opcoes: ["indébita / também;", "história / veículo;", "crônicas / atribuídos;", "coíba / já;", "calúnia / plágio."], correta: 4,
        comentario: "Ca-<b>lú</b>-nia e <b>plá</b>-gio: paroxítonas terminadas em ditongo. Indébita, crônicas e veículo são proparoxítonas; coíba e atribuídos, hiato; já, monossílabo; também, oxítona." })),
      bl(caiu({ fonte: "FGV · Pref. Salvador · 2017", tipo: "me", enunciado: "A palavra “década” tem acento gráfico pela mesma razão que o vocábulo",
        opcoes: ["após.", "trágica.", "além.", "ninguém.", "matá-lo."], correta: 1,
        comentario: "Década e trágica são proparoxítonas. As demais são oxítonas (em matá-lo, ignore o pronome: ma-<b>tá</b>)." })),
      bl(caiu({ fonte: "FGV · Pref. Salvador-BA · 2017", tipo: "me", enunciado: "A palavra “sucuri” não leva acento em sua sílaba tônica. Assinale a opção que apresenta outra palavra que não recebe acento pela mesma regra.",
        opcoes: ["Lua", "Marejado", "Caju", "Ideia", "Rochedo"], correta: 2,
        comentario: "Sucuri é oxítona terminada em I; só caju (oxítona em U) está no mesmo grupo. Oxítonas em I e U ficam sem acento porque a regra só acentua A, E, O, EM, ENS." })),
      bl(caiu({ fonte: "FGV · Pref. Salvador · 2017", tipo: "me", enunciado: "As palavras do texto acentuadas pela mesma regra de acentuação gráfica são",
        opcoes: ["cóclea / células.", "frequências / destruídas.", "responsável / média.", "frágeis / música.", "ondulatório / daí."], correta: 0,
        comentario: "Por exclusão, sobra A: a FGV tratou <b>có-cle-a</b> como proparoxítona aparente, junto com <b>cé</b>-lu-las. Nas outras há sempre duas regras (ditongo × hiato, regra geral × ditongo, ditongo × proparoxítona)." })),

      /* ------------------------------------------------------------ 0.5 */
      bl(`${sec("0.5", "A regra do hiato")}
        <p>Lembre: no hiato, duas vogais ficam em sílabas separadas (0.3). O problema é que, sem acento, o leitor tenderia a juntá-las num ditongo: “cai” (ele cai) × “caí” (eu caí). O acento avisa que o I é vogal forte, sozinho na sílaba.</p>
        <p><b>Regra</b>: acentuam-se o <mark>I e o U tônicos</mark> que formam hiato com a vogal anterior, quando ficam <b>sozinhos na sílaba ou acompanhados de S</b>: ca-<b>í</b>, fa-<b>ís</b>-ca, Pa-ra-<b>í</b>-ba, e-go-<b>ís</b>-ta, ru-<b>í</b>-do, sa-<b>ú</b>-de, ba-la-<b>ús</b>-tre.</p>
        <p>Essa regra <b>não olha a tonicidade</b>: vale para a oxítona a-ça-<b>í</b> e para a paroxítona sa-<b>ú</b>-de. Por isso <i>juízes</i> e <i>açaí</i> estão na mesma regra.</p>`,
        `${np("Se o I ou U divide a sílaba com outra letra que não seja S, não há acento: ca-<b>ir</b>, ju-<b>iz</b>, ru-<b>im</b>, Ra-<b>ul</b>, a-<b>in</b>-da.")}`),
      bl(memo("As quatro exceções do hiato", `<ul>
        <li><b>Antes de NH</b> não há acento: ra-i-nha, ba-i-nha, mo-i-nho.</li>
        <li><b>Depois de ditongo, em paroxítona</b>, não há acento (Acordo): fei-u-ra, bai-u-ca, bo-cai-u-va, Sau-i-pe. Mas <b>Guaíra</b> e <b>Guaíba</b> têm.</li>
        <li><b>Depois de ditongo, em oxítona</b>, há acento: Pi-au-<b>í</b>, tui-ui-<b>ú</b>, tei-<b>ú</b>.</li>
        <li><b>Vogais repetidas</b> EE e OO não levam acento: creem, deem, leem, voo, enjoo, zoo.</li>
      </ul>`)),
      bl(caiu({ fonte: "FGV · TJ-RJ · 2014", tipo: "me", enunciado: "A opção que apresenta um vocábulo que é acentuado graficamente por razão distinta das demais é:",
        opcoes: ["famílias;", "país;", "rodízio;", "água;", "desperdício."], correta: 1,
        comentario: "Pa-<b>ís</b>: I tônico em hiato, com S na sílaba. Todas as outras são paroxítonas terminadas em ditongo." })),
      bl(caiu({ fonte: "FGV · Câm. Mun. Recife · 2014", tipo: "me", enunciado: "A palavra abaixo cuja acentuação gráfica está corretamente justificada é:",
        opcoes: ["concluíram – hiato em que a segunda vogal é I, sozinha na sílaba;", "irá – monossílabo tônico terminado em A;", "métodos – palavra paroxítona terminada em S;", "dá – acento diferencial da combinação de preposição mais artigo (da);", "gás – oxítona terminada em A, seguido ou não de S."], correta: 0,
        comentario: "Con-clu-<b>í</b>-ram: regra do hiato. Irá é oxítona; métodos, proparoxítona; dá e gás, monossílabos tônicos." })),

      /* ------------------------------------------------------------ 0.6 */
      bl(`${sec("0.6", "Acentos diferenciais")}
        <p><b>Acento diferencial</b> é o que existe só para separar duas palavras escritas igual. O Acordo Ortográfico eliminou quase todos (<i>pára, pêlo, pólo</i> perderam o acento). Grave apenas os que <mark>sobreviveram</mark>; qualquer outro é erro:</p>`,
        `${rem("Facultativos: fôrma/forma (o molde × o formato) e dêmos/demos (presente do subjuntivo × pretérito).")}`),
      larg(`<table class="tab"><thead><tr><th>Com acento</th><th>Sem acento</th><th>Diferença</th><th>Exemplo</th></tr></thead><tbody>
        <tr><td><b>pôde</b></td><td>pode</td><td>passado × presente de “poder”</td><td>Ontem ele não pôde vir; hoje ele pode.</td></tr>
        <tr><td><b>pôr</b></td><td>por</td><td>verbo × preposição</td><td>A galinha quer pôr ovos. Saia por aqui.</td></tr>
        <tr><td><b>têm · vêm</b></td><td>tem · vem</td><td>plural × singular de “ter” e “vir”</td><td>Eles têm pressa. Ela vem a pé.</td></tr>
        <tr><td><b>mantêm, detêm, contêm…</b></td><td>mantém, detém, contém…</td><td>plural (circunflexo) × singular (agudo)</td><td>Os patrões mantêm; o patrão mantém.</td></tr>
      </tbody></table>`),
      bl(`<h3>Quando o “que” leva acento</h3>
        <p>O “que” comum é átono. Ele vira <b>quê</b> em três casos:</p>
        <ul class="pt">
          <li><b>substantivo</b>, com artigo ou outro determinante antes: “há um <b>quê</b> de estranho nisso”;</li>
          <li><b>interjeição</b>, de espanto: “<b>Quê</b>?! Ele roubou tudo?”;</li>
          <li><b>fim de frase</b>, antes de pontuação: “Você fez isso por <b>quê</b>?”.</li>
        </ul>
        <p>Fora disso, “quê” é erro: “<s>Por quê você não veio?</s>” → “Por que você não veio?”.</p>`,
        `${np("Têm/vêm com circunflexo indicam <b>plural</b>, não som nasal.")}`),
      bl(caiu({ fonte: "FGV · SSP-AM · 2015", tipo: "me", enunciado: "“Os bebés têm uma necessidade muito grande de interação.” Sobre os acentos e sinais gráficos desse segmento, a afirmação correta é:",
        opcoes: ["o vocábulo “bebê” só pode ser grafado com circunflexo;", "o vocábulo “têm” recebe acento circunflexo por ter som nasal;", "o vocábulo “têm” mostra número plural por meio do acento circunflexo;", "no vocábulo “interação”, o til mostra que a vogal a é oral;", "no vocábulo “bebés”, o acento mostra que a vogal acentuada deve ser pronunciada fechada."], correta: 2,
        comentario: "O circunflexo de têm é diferencial de plural. “Bebé” existe (variante de bebê) e o agudo marca som <b>aberto</b>; o til marca vogal <b>nasal</b>." })),
      bl(caiu({ fonte: "FGV · MPE-BA · 2017", tipo: "me", enunciado: "A frase em que ocorre erro na acentuação do vocábulo “quê” é:",
        opcoes: ["Há um quê de estranho em tudo isso.", "Os políticos roubam, por quê?", "O quê? Não estou escutando bem...", "O quê da palavra “quero” está mal grafado.", "Por quê você não veio, por quê?"], correta: 4,
        comentario: "O primeiro “por quê” da letra E está no início da pergunta, não é substantivo, interjeição nem fim de frase: deveria ser “por que”. Nas demais, quê é substantivo (A, D), fim de frase (B) ou interjeição (C)." })),

      /* ------------------------------------------------------------ 0.7 */
      bl(`${sec("0.7", "Hífen: a regra dos prefixos")}
        <p>O <b>hífen</b> (-) tem três usos: separar sílabas (hí-fen), ligar pronome ao verbo (comprei-a) e formar palavras compostas. O que a prova cobra é o hífen depois de <b>prefixo</b> — a partícula que se põe antes de uma palavra para mudar o sentido: <i>anti</i>-, <i>super</i>-, <i>micro</i>-, <i>auto</i>-.</p>
        <p>Uma ideia resolve quase tudo: <mark>os diferentes se atraem</mark>. Letras diferentes se juntam direto; o hífen só aparece para separar <b>letras iguais</b>.</p>
        <ul class="pt">
          <li>vogais diferentes se juntam: auto<b>e</b>strada, agro<b>i</b>ndustrial, extra<b>o</b>ficial, infra<b>e</b>strutura, semi<b>a</b>nalfabeto;</li>
          <li>consoantes diferentes se juntam: hiper<b>m</b>ercado, inter<b>m</b>unicipal, super<b>b</b>actéria;</li>
          <li>consoante + vogal se juntam: hiper<b>a</b>tivo, inter<b>e</b>scolar, super<b>e</b>conômico;</li>
          <li><b>letras iguais</b> se separam: micro-<b>o</b>ndas, anti-<b>i</b>nflamatório, contra-<b>a</b>taque, super-<b>r</b>esistente, sub-<b>b</b>ibliotecário.</li>
        </ul>`,
        `${np("O macete “PiscaPneus” lembra os prefixos mais cobrados: Pseudo, Intra, Semi, Contra, Auto, Proto, Neo, Extra, Ultra, Super.")}`),
      bl(memo("Três complementos da regra", `<ul>
        <li><b>Vogal + R ou S: dobra a consoante</b> (a “regra do aRRoSS”): minissaia, contrarregra, ultrassom, antissocial, antirracismo, autorretrato, autossuficiente.</li>
        <li><b>Antes de H, sempre hífen</b>: anti-higiênico, pré-história, sobre-humano, super-homem. Exceção: com <b>des-</b> e <b>in-</b> o H cai — desumano, inábil.</li>
        <li><b>CO nunca tem hífen</b>, nem com vogal igual: cooperar, coobrigado, coautor, coexistir; diante de R ou S, dobra: corréu, cosseno.</li>
      </ul>`)),
      bl(`<h3>Onde a regra não se aplica</h3>
        <p>A regra das letras vale só para <b>prefixos</b>. Palavras compostas de duas palavras inteiras seguem outra lógica:</p>
        <ul class="pt">
          <li><b>sem elemento de ligação</b>, há hífen: guarda-chuva, arco-íris, boa-fé, segunda-feira, corre-corre;</li>
          <li><b>com preposição no meio</b>, o Acordo tirou o hífen: mão de obra, dia a dia, pé de moleque, cara de pau, fim de semana. Exceções que ficaram: cor-de-rosa, água-de-colônia, pé-de-meia, mais-que-perfeito, arco-da-velha;</li>
          <li><b>espécies de plantas e animais</b> mantêm o hífen: bem-te-vi, erva-doce, pimenta-do-reino;</li>
          <li>depois de <b>não</b> e <b>quase</b>, nada de hífen: não fumante, não violência, quase morte.</li>
        </ul>`,
        `${rem("Encadeamento também usa hífen: ponte Rio-Niterói, eixo Rio-São Paulo, trajeto casa-trabalho.")}`),
      bl(caiu({ fonte: "FGV · ALERJ · 2017", tipo: "me", enunciado: "O vocábulo abaixo que contraria as novas regras ortográficas é:",
        opcoes: ["herói;", "anti-inflacionário;", "co-réu;", "minissaia;", "hiperinflação."], correta: 2,
        comentario: "CO nunca leva hífen e, antes de R, a consoante dobra: <b>corréu</b>. Minissaia segue a mesma regra do S; anti-inflacionário separa vogais iguais; hiperinflação junta consoante e vogal." })),
      bl(caiu({ fonte: "FGV · IBGE · 2017", tipo: "me", enunciado: "No texto há um erro de grafia ou acentuação, segundo as novas regras, que é:",
        opcoes: ["microorganismos;", "super-resistentes;", "bactérias;", "antibióticos;", "indústrias."], correta: 0,
        comentario: "Micro + organismos: vogais iguais (o + o) se separam — <b>micro-organismos</b>. Super-resistentes separa consoantes iguais e está certo." })),

      /* ------------------------------------------------------------ 0.8 */
      bl(`${sec("0.8", "Hífen: casos especiais")}
        <p>Alguns prefixos têm regra própria, independentemente da letra que vem depois.</p>
        <ul class="pt">
          <li><b>Sempre com hífen</b>: <b>ex</b>- (no sentido de “anterior”), <b>vice</b>-, <b>recém</b>-, <b>sem</b>-, <b>além</b>-, <b>aquém</b>- — ex-prefeito, vice-presidente, recém-nascido, sem-terra, além-mar.</li>
          <li><b>Pré-, pró-, pós-</b> com acento (tônicos) levam hífen: pré-escolar, pró-americano, pós-graduação. Quando átonos, já fundidos, não: <i>preestabelecer, preexistente, promover, pospor</i>.</li>
          <li><b>Sub-</b> e <b>sob-</b> antes de <b>B</b>, <b>R</b> ou <b>H</b>: sub-base, sub-região, sub-reitor (mas subsolo, subemprego).</li>
          <li><b>Circum-</b> e <b>pan-</b> antes de vogal, <b>M</b>, <b>N</b> ou <b>H</b>: pan-americano, circum-navegação.</li>
        </ul>`,
        `${np("“Pós-graduação”: o prefixo “pós” exige hífen. O que “sempre exige hífen” na FGV/FURB foi o <b>ex</b>.")}`),
      bl(`<h3>Bem e mal</h3>
        <p><b>Bem</b> pede hífen antes de vogal e de consoante — bem-vindo, bem-estar, bem-humorado, bem-visto — com uma exceção: palavras derivadas de <b>fazer</b> e <b>querer</b> se aglutinam (<i>benfeito, benfeitor, benfazejo, benquerer, benquisto</i>).</p>
        <p><b>Mal</b> só pede hífen antes de <b>vogal ou H</b> — mal-estar, mal-educado, mal-humorado; antes de consoante, junta-se: <i>malcriado, malfeito, malvisto</i>.</p>
        <p>Atenção ao <b>sentido</b>: “o trabalho estava bem feito” (bem, advérbio, modificando o particípio “feito”) é diferente de “um bem-feito”. Na frase verbal não há hífen.</p>
        <h3>Compostos que viraram uma palavra só</h3>
        <p>Quando o falante deixa de perceber as duas partes, o composto se escreve junto: <i>girassol, madressilva, mandachuva, pontapé, paraquedas, paraquedista</i>.</p>`,
        `${rem("Macete: o “mal” não gosta de vogal e se afasta dela com hífen; o “bem” não gosta de ninguém (hífen com quase tudo).")}`),
      bl(caiu({ fonte: "FGV · TCE-TO · 2022", tipo: "me", enunciado: "Alguns vocábulos podem ser usados com hífen ou sem hífen, com diferentes significados. A opção em que o vocábulo destacado só pode ser escrito sem hífen é:",
        opcoes: ["Trabalhou na segunda-feira / Na segunda feira a que foi, comprou legumes;", "Chegou ao meio-dia / A tarefa ocupou meio dia de trabalho;", "Havia um sem-número de camelôs / Moravam numa casa sem número;", "Não se deve ter olho-grande / O gigante tinha um olho grande;", "O trabalho estava bem-feito / Todos consideraram o texto bem feito."], correta: 4,
        comentario: "Em “o trabalho estava bem feito”, “bem” é advérbio ligado ao particípio da voz passiva: sem hífen. Nas outras, cada forma tem um sentido próprio (dia da semana × a segunda feira; horário × metade do dia…)." })),
      bl(caiu({ fonte: "FURB-SC · 2021", tipo: "me", enunciado: "A exemplo de “Pós-Graduação”, cujo prefixo sempre exige hífen, assinale a alternativa com outro prefixo ou falso prefixo que sempre exige hífen:",
        opcoes: ["co", "ex", "bio", "geo", "hidro"], correta: 1,
        comentario: "<b>Ex</b>- sempre tem hífen (ex-aluno). Co nunca tem; bio, geo e hidro só antes de O ou H (bio-óleo, geo-história, hidromassagem)." })),

      /* ------------------------------------------------------------ 0.9 */
      bl(`${sec("0.9", "Emprego das letras")}
        <p>Grafia é convenção: não há lógica que explique por que <i>exceção</i> tem Ç e <i>excesso</i> tem SS. Mas existe uma pista que resolve muita coisa: <mark>a palavra derivada costuma manter as letras da primitiva</mark>. Diante da dúvida, procure a palavra de origem.</p>`,
        `${np("Palavras campeãs de erro em prova: exceção, enxergar, ojeriza, reivindicação, beneficência, cabeleireiro, meteorologia, irrequieto.")}`),
      larg(`<table class="tab"><thead><tr><th>Origem</th><th>Grafia</th><th>Exemplos</th></tr></thead><tbody>
        <tr><td>palavras em -to, -tor, -tivo; ações (verbo − r)</td><td><b>-ção</b></td><td>exceto → exceção, setor → seção, intuitivo → intuição, educar → educação</td></tr>
        <tr><td>verbos derivados de <i>ter</i></td><td><b>-tenção</b></td><td>manter → manutenção, reter → retenção, deter → detenção</td></tr>
        <tr><td>verbos em -nder, -ndir</td><td><b>-ns- / -s-</b></td><td>pretender → pretensão, compreender → compreensão, defender → defesa, expandir → expansão</td></tr>
        <tr><td>verbos em -erter, -ertir, -ergir</td><td><b>-rs-</b></td><td>converter → conversão, divertir → diversão, imergir → imersão</td></tr>
        <tr><td>verbos em -pelir / -correr</td><td><b>-puls- / -curs-</b></td><td>expelir → expulsão; concorrer → concurso, percorrer → percurso</td></tr>
        <tr><td>verbos em -ceder / -primir / -gredir / -meter</td><td><b>-cess- / -press- / -gress- / -miss-, -mess-</b></td><td>conceder → concessão, exceder → excesso; imprimir → impressão; agredir → agressão; prometer → promessa</td></tr>
        <tr><td>adjetivos em -oso, -osa; -ase, -ese, -ise, -ose; -isa feminino</td><td><b>S</b></td><td>gostoso, tese, crise, osmose, poetisa (exceções: gozo, gaze, deslize, baliza)</td></tr>
        <tr><td>pôr, querer, usar (toda a conjugação)</td><td><b>S</b></td><td>pus, quis, quiseram, quisermos, usasse, compusermos</td></tr>
        <tr><td>-ês, -esa de origem, título ou nome</td><td><b>S</b></td><td>português, norueguesa, marquês, duquesa, Inês</td></tr>
        <tr><td>-ez, -eza: qualidade tirada de adjetivo</td><td><b>Z</b></td><td>lucidez, embriaguez, limpeza, nobreza</td></tr>
        <tr><td>-isar se a primitiva tem S; senão, -izar</td><td><b>S / Z</b></td><td>análise → analisar, pesquisa → pesquisar; economia → economizar (exceções: catequizar, sintetizar, batizar)</td></tr>
        <tr><td>diminutivo: -sinho se a primitiva tem S; senão -zinho</td><td><b>S / Z</b></td><td>asinha, Teresinha; aviãozinho, mulherzinha</td></tr>
        <tr><td>depois de ditongo</td><td><b>Ç</b> (som de s) · <b>S</b> (som de z) · <b>X</b></td><td>eleição; coisa, Neusa; ameixa, peixe, queixa (exceções: recauchutar, guache)</td></tr>
        <tr><td>-ágio, -égio, -ígio, -ógio, -úgio, -gem</td><td><b>G</b></td><td>pedágio, colégio, prestígio, relógio, refúgio, viagem, coragem (exceções: pajem, lambujem)</td></tr>
        <tr><td>verbos em -jar; origem tupi ou africana</td><td><b>J</b></td><td>viajar → que eles viajem; traje, lojista; jiboia, jiló, pajé</td></tr>
        <tr><td>início en- ou me-</td><td><b>X</b></td><td>enxada, enxergar, enxerto, mexer, mexerica (exceções: encher e derivados de palavras com ch, mecha, enchova)</td></tr>
      </tbody></table>`),
      bl(`<h3>SC: decore a lista curta</h3>
        <p>Com <b>SC</b>: nascer, crescer, piscina, consciência, disciplina, descender, ascensão, adolescente, fascínio, discernimento, imprescindível, plebiscito, rescisão, ressuscitar, suscitar, oscilar, obsceno. Na conjugação, o grupo se mantém: nasço, nasça, cresça. E cuidado com o sufixo <b>-escer</b>: só leva SC quando a palavra de origem já tem (crescer → <i>decrescer</i>); <i>aparecer, enriquecer, amanhecer, desfalecer, prevalecer</i> são com C.</p>
        <h3>Viajem × viagem</h3>
        <p><b>Viagem</b>, com G, é o substantivo (“a viagem”); <b>viajem</b>, com J, é o verbo (“que eles viajem”). O J vem do verbo viajar, que mantém a letra em toda a conjugação.</p>`,
        `${rem("Também: consertar (reparar) × concertar (harmonizar, o concerto musical); coser (costurar) × cozer (cozinhar).")}`),
      bl(caiu({ fonte: "FGV · Pref. Salvador-BA · 2019", tipo: "me", enunciado: "Assinale a opção abaixo em que existe ERRO ortográfico.",
        opcoes: ["privilégio – bêbedo – infarto", "irriquieto – hieróglifo – crânio", "muçarela – poleiro – receoso", "majestade – obcecar – jenipapo", "jabuticaba – feioso – piscina"], correta: 1,
        comentario: "O certo é <b>irrequieto</b>. Bêbedo (variante de bêbado), muçarela (forma do VOLP) e obcecar estão corretos." })),
      bl(caiu({ fonte: "VUNESP · TJ-SP · 2019", tipo: "me", enunciado: "A exemplo de “intervenção” – grafada com “ç” – e de “autocontrole” – grafado sem hífen –, estão correta e respectivamente grafados os termos:",
        opcoes: ["pretenção e autohemoterapia.", "intenção e autoobservação.", "compreenção e autoterapia.", "propenção e autofecundação.", "isenção e autodefesa."], correta: 4,
        comentario: "Pretensão, compreensão e propensão vêm de verbos em -nder (S). Auto-hemoterapia (antes de H) e auto-observação (vogais iguais) pedem hífen." })),

      /* ------------------------------------------------------------ 0.10 */
      bl(`${sec("0.10", "Maiúsculas, siglas e abreviações")}
        <p>A letra maiúscula marca o que é <b>particular</b>, único, em oposição ao geral. “O Estado” com maiúscula é um estado específico ou o Estado-nação; “os estados”, com minúscula, são os estados em geral. Com essa ideia, as regras ficam lógicas. Usa-se maiúscula em:</p>
        <ul class="pt">
          <li>nomes próprios de qualquer tipo: João, Senado Federal, Brasil, Oceano Atlântico, Lua;</li>
          <li>nomes comuns usados como únicos: o País, a Nação, o Estado;</li>
          <li>logradouros: Avenida Brasil, Praça do Carmo;</li>
          <li>pronomes de tratamento: Vossa Excelência, V. Sa., Dona;</li>
          <li>datas oficiais e épocas: Sete de Setembro, Idade Média, Dia das Mães;</li>
          <li>títulos de obras (preposições e artigos internos em minúscula): <i>Memórias Póstumas de Brás Cubas</i>;</li>
          <li>regiões: o Nordeste, o Oriente Médio — mas, como <b>direção</b>, minúscula: “de norte a sul”, “o sudoeste de Santa Catarina”;</li>
          <li>áreas do saber e disciplinas: a Filosofia, a Medicina, Matemática.</li>
        </ul>
        <p>Depois de <b>dois-pontos</b>, use minúscula. Depois de ponto final, de interrogação, de exclamação ou de reticências que encerram o período, maiúscula.</p>`,
        `${lei("Manual de Redação da PUC-RS (siglas e abreviações)")}`),
      bl(`<h3>Siglas e abreviações</h3>
        <ul class="pt">
          <li>Até <b>3 letras</b>: tudo maiúsculo — PM, CPF, ONU, USP.</li>
          <li>Mais de 3, <b>soletradas</b>: tudo maiúsculo — ICMS, BNDES, UFRJ.</li>
          <li>Mais de 3, <b>lidas como palavra</b>: só a inicial — Detran, Sudene, Masp, Uerj.</li>
          <li><b>Plural</b>: acrescenta-se “s” minúsculo, sem apóstrofo — PDFs, UPAs.</li>
          <li><b>Abreviação</b>: primeira sílaba + primeira letra da segunda + ponto, mantendo acento — gram., créd., lóg.; se a segunda sílaba começa com duas consoantes, as duas entram — pess., constr.</li>
        </ul>`,
        `${rem("Exceções de abreviação: a.C., apto., cia., pág. ou p.")}`),
      bl(caiu({ fonte: "MPE-PA · 2022", tipo: "me", enunciado: "Em “Esse artigo bem que poderia ser chamado Lágrimas por Bucha. O que aconteceu na cidade situada nos arredores de Kiev é inominável.”, o uso da letra maiúscula pode ser indicado como:",
        opcoes: ["Parcialmente correto.", "Completamente correto.", "Completamente incorreto.", "Facultativo em todas as ocorrências."], correta: 1,
        comentario: "“Lágrimas” abre o título do artigo; Bucha e Kiev são nomes de cidades. Todas as maiúsculas estão corretas." })),

      /* ------------------------------------------------------------ 0.11 */
      bl(`${sec("0.11", "Expressões problemáticas")}
        <p>São pares de palavras parecidas no som ou na escrita, mas de sentido ou classe diferentes. Para cada par, use o <b>teste de troca</b>: substitua pela palavra-chave entre parênteses e veja se a frase continua de pé.</p>
        <h3>Os quatro porquês</h3>
        <ul class="pt">
          <li><b>por que</b> (= por qual motivo, ou pelo qual): pergunta direta ou indireta — “<b>Por que</b> você estuda?”, “Não sei <b>por que</b> você se foi” — e preposição + relativo: “as esquinas <b>por que</b> passei” (pelas quais);</li>
          <li><b>por quê</b>: o mesmo, mas <b>antes de pontuação</b> — “Morreu de câncer sem nunca fumar. <b>Por quê</b>?”;</li>
          <li><b>porque</b> (= pois, uma vez que): explica ou dá a causa — “Estudo <b>porque</b> quero passar”;</li>
          <li><b>porquê</b> (= o motivo): substantivo, vem com artigo ou outro determinante — “Ninguém sabe <b>o porquê</b>”.</li>
        </ul>`,
        `${np("Macete: pontuação logo depois atrai o circunflexo (por quê?); artigo antes transforma em substantivo (o porquê).")}`),
      larg(`<table class="tab"><thead><tr><th>Par</th><th>Quando usar cada um</th><th>Exemplo</th></tr></thead><tbody>
        <tr><td><b>mal × mau</b></td><td>mal = oposto de <b>bem</b> (advérbio, ou substantivo “doença”, ou conjunção “logo que”); mau = oposto de <b>bom</b> (adjetivo, acompanha substantivo)</td><td>estava mal preparado; mal cheguei, saí · um mau candidato</td></tr>
        <tr><td><b>há × a</b></td><td>há = verbo haver: existe ou <b>tempo passado</b>; a = distância ou <b>tempo futuro</b></td><td>Há dez anos não fumo · Chego daqui a 15 minutos; fica a 2 km</td></tr>
        <tr><td><b>onde × aonde</b></td><td>onde = verbo pede <b>em</b> (estar, morar); aonde = verbo pede <b>a</b> (ir, chegar)</td><td>Onde você mora? · Aonde você vai?</td></tr>
        <tr><td><b>mas × mais</b></td><td>mas = porém; mais = oposto de menos</td><td>Come muito, mas não engorda · estudei mais à noite</td></tr>
        <tr><td><b>a fim de × afim</b></td><td>a fim de = para (finalidade); afim = semelhante</td><td>Vim a fim de ajudar · matérias afins</td></tr>
        <tr><td><b>a par × ao par</b></td><td>a par = informado; ao par = de valor igual (câmbio)</td><td>Não estou a par do edital · o dólar ao par do real</td></tr>
        <tr><td><b>acerca de × a cerca × há cerca de</b></td><td>acerca de = sobre; a cerca = artigo + cerca (a grade); cerca de = aproximadamente</td><td>Falamos acerca do salário · A cerca caiu · Chegou há cerca de duas horas</td></tr>
        <tr><td><b>tampouco × tão pouco</b></td><td>tampouco = também não; tão pouco = muito pouco</td><td>Não foi inteligente, tampouco engraçada · Comi tão pouco</td></tr>
        <tr><td><b>trás × traz</b></td><td>trás = atrás (lugar); traz = verbo trazer</td><td>Vá para trás · Ele traz presentes</td></tr>
        <tr><td><b>cessão × sessão × seção</b></td><td>cessão = ato de ceder; sessão = reunião, tempo; seção = divisão, setor</td><td>cessão de direitos · sessão legislativa · seção de eletrodomésticos</td></tr>
        <tr><td><b>ao invés de × em vez de</b></td><td>ao invés de = ao contrário (só com <b>opostos</b>); em vez de = no lugar de (serve sempre)</td><td>Ao invés de nervoso, ficou calmo · imagens em vez de textos</td></tr>
        <tr><td><b>de encontro a × ao encontro de</b></td><td>de encontro a = contra, choque; ao encontro de = a favor, concordância</td><td>O carro foi de encontro ao muro · A decisão vai ao encontro do que queríamos</td></tr>
        <tr><td><b>senão × se não</b></td><td>senão = do contrário, a não ser, mas sim; se não = <b>se</b> (condição) + <b>não</b> (dá para tirar o “não”)</td><td>Venha, senão vai se arrepender · Se não revisar, esquecerá</td></tr>
        <tr><td><b>demais × de mais</b></td><td>demais = muito, ou os outros; de mais = oposto de “de menos”</td><td>bom demais; os demais ouvem · nada de mais</td></tr>
        <tr><td><b>embaixo, debaixo, abaixo × de baixo, em baixo</b></td><td>juntos = advérbios de posição, seguidos de <b>de</b>; separados = preposição + adjetivo “baixo”</td><td>debaixo da escada · o quarto de baixo; de cima a baixo</td></tr>
      </tbody></table>`),
      bl(pega("Expressões que a FGV troca", [
        ["“Não estava ao par de tudo.”", "a par:", "estar a par = estar informado."],
        ["“Nada tinha a haver com a miséria.”", "a ver:", "ter a ver = ter relação."],
        ["“A princípio, todos são iguais perante a lei.”", "Em princípio (= em tese):", "a princípio significa “no começo”."],
        ["“Graças ao déficit, o governo parou de investir.”", "Por causa do déficit:", "“graças a” é para algo positivo."],
        ["“Iminente” e “eminente” são sinônimos.", "Não:", "iminente = prestes a acontecer; eminente = ilustre, importante."],
      ])),
      bl(caiu({ fonte: "FGV · Pref. São José dos Campos-SP · 2024", tipo: "me", enunciado: "Assinale a frase em que a grafia do “porquê” está correta.",
        opcoes: ["Você certamente sabe por que acreditar num deus.", "Gostaria de saber porque as pessoas boas dormem melhor à noite.", "Muita luz também é ruim por que não deixa ver.", "Amaria saber por quê não acreditar em Deus.", "Deus criou o homem porquê ficou desapontado com o macaco."], correta: 0,
        comentario: "Em A, “por que” = por qual motivo (pergunta indireta). B e D também pedem “por que”; C e E pedem “porque” (causa)." })),
      bl(caiu({ fonte: "FGV · TJ-RJ · 2024", tipo: "me", enunciado: "Assinale a frase em que houve a troca indevida entre onde/aonde.",
        opcoes: ["Onde aumentam os bens, aumentam aqueles que os devoram.", "Banco é o lugar onde você pode pedir dinheiro emprestado, se provar que não precisa dele.", "A habilidade de um líder está em levar as pessoas de onde elas estão para aonde elas nunca estiveram.", "Aonde quer chegar toda essa gente?", "Quem perdeu sua bolsa está livre para ir aonde quiser."], correta: 2,
        comentario: "“Estar” pede a preposição <b>em</b> (estar em algum lugar): “para <b>onde</b> elas nunca estiveram”. Chegar a e ir a pedem “aonde”." })),
      bl(caiu({ fonte: "FGV · TJ-CE · 2019", tipo: "me", enunciado: "“Causam menos dano cem delinquentes do que um mau juiz.” A frase abaixo em que o vocábulo MAU deveria ser grafado MAL é:",
        opcoes: ["Mau é o juiz, se má é a sentença;", "O castigo é mau, se não é justo;", "O crime é sempre mau feito;", "Todos devem combater o mau juiz;", "Nem sempre um mau homem é um mau jurado."], correta: 2,
        comentario: "Em C, a palavra modifica o particípio “feito” (como foi feito): é advérbio, <b>mal</b> (oposto de bem). Nas demais, qualifica um substantivo: <b>mau</b> (oposto de bom)." })),
      bl(caiu({ fonte: "FGV · DPE-RJ · 2019", tipo: "me", enunciado: "A frase abaixo em que se deveria empregar “em vez de” em lugar de “ao invés de” é:",
        opcoes: ["O pai decidiu matricular o filho numa escola pública ao invés de uma privada;", "As escolas preferem o retrocesso ao invés do progresso;", "Muitos professores dão destaque à teoria ao invés de priorizar a prática;", "Os livros didáticos utilizam imagens ao invés de textos;", "As escolas utilizam avaliações rápidas ao invés de processos mais lentos."], correta: 3,
        comentario: "“Ao invés de” só serve para opostos (pública × privada, retrocesso × progresso). Imagens e textos não são opostos: “em vez de”." })),

      /* ------------------------------------------------------------ 0.12 */
      bl(`${sec("0.12", "O que o Acordo Ortográfico mudou")}
        <p>O <b>Acordo Ortográfico</b> de 1990 unificou a escrita dos países de língua portuguesa e passou a ser obrigatório no Brasil em 2016. A FGV gosta de dar um texto “à moda antiga” e pedir os erros. O que morreu:</p>
        <ul class="pt">
          <li><b>o trema</b>: frequente, linguiça, cinquenta, tranquilo, sequestro, arguir. Fica só em nomes estrangeiros e derivados (Müller, mülleriano);</li>
          <li><b>o acento do ditongo aberto EI e OI na paroxítona</b>: ideia, assembleia, plateia, heroico, jiboia, asteroide, boia. Na <b>oxítona</b> e no monossílabo, o acento continua: papéis, anéis, herói, constrói, dói;</li>
          <li><b>o circunflexo de EE e OO</b>: creem, deem, leem, veem, voo, enjoo;</li>
          <li><b>o acento do I e U depois de ditongo em paroxítona</b>: feiura, baiuca (0.5);</li>
          <li><b>quase todos os diferenciais</b>: para (verbo), pelo, polo, pera — sobraram pôde, pôr e os de plural (0.6);</li>
          <li><b>o acento agudo do U tônico</b> em arguir e redarguir: eles arguem, ele argui.</li>
        </ul>`,
        `${lei("Acordo Ortográfico, Bases IX e X · Decreto 6.583/2008")}`),
      bl(`<p>Verbos terminados em <b>-guar, -quar, -quir</b> admitem duas pronúncias, e nenhuma leva trema: <i>enxáguo</i> ou <i>enxaguo</i>, <i>delínquo</i> ou <i>delinquo</i>.</p>`,
        `${np("Sinal “de dois pontos na horizontal” que o Acordo aboliu: é o trema, não os dois-pontos.")}`),
      bl(caiu({ fonte: "FGV · DPE-RJ · 2019", tipo: "me", enunciado: "“O vôo de Santos Dumont foi fruto de uma idéia revolucionária, assim como os micro-computadores e a rêde que hoje chamamos de Internet.” As palavras que mostram desobediência ao Novo Acordo são:",
        opcoes: ["rêde / revolucionária / micro-computadores;", "micro-computadores / rêde / Internet;", "vôo / rêde / micro-computadores;", "rêde / Internet / vôo;", "Internet / rêde / revolucionária."], correta: 2,
        comentario: "<b>Voo</b> perdeu o circunflexo (OO); <b>microcomputadores</b> não tem hífen (O + C, letras diferentes); <b>rede</b> nunca teve acento (paroxítona em E — erro já no acordo anterior). Idéia → ideia também está errada, mas não aparece nas opções." })),
    ].join(""),

    minuto: [
      "Acento <b>tônico</b> é força na fala; acento <b>gráfico</b> é sinal escrito. Agudo = aberto, circunflexo = fechado.",
      "<b>Dígrafo</b>: duas letras, um som (ch, lh, nh, rr, ss, qu, gu, am, en…). RR, SS, SC, SÇ, XC se separam na divisão silábica.",
      "Ditongo e tritongo: mesma sílaba. <b>Hiato</b>: sílabas diferentes. Polissílaba tem 4 sílabas ou mais.",
      "Proparoxítona: <b>sempre</b>. Oxítona e monossílabo: <b>A, E, O, EM, ENS</b> e ditongo aberto. Paroxítona: o resto e <b>ditongo oral</b>.",
      "Tonicidade diferente → regra diferente (exceto o hiato). Proparoxítona aparente só quando nada mais servir.",
      "Hiato: I e U tônicos <b>sozinhos ou com S</b>. Sem acento: rainha, feiura, juiz, creem, voo. Com acento: Piauí, Guaíba.",
      "Diferenciais vivos: <b>pôde, pôr, têm, vêm, mantêm</b>. Quê: substantivo, interjeição ou fim de frase.",
      "Prefixo: hífen só entre <b>letras iguais</b> e antes de <b>H</b>; vogal + R/S dobra (antissocial); <b>co</b> nunca.",
      "Sempre hífen: ex-, vice-, recém-, sem-, além-, pré-/pró-/pós- tônicos. Bem- (menos benfeito, benquerer); mal- só antes de vogal ou H.",
      "Locução com preposição perde o hífen (mão de obra, dia a dia); exceções: cor-de-rosa, pé-de-meia, água-de-colônia.",
      "Derivada segue a primitiva: pretensão, concessão, agressão, promessa. -ês/-esa (origem) com S; -ez/-eza (qualidade) com Z.",
      "Por que (pergunta) · por quê (antes de pontuação) · porque (causa) · o porquê (motivo). Mal × bem, mau × bom; onde (em) × aonde (a).",
    ],
  });
})();
