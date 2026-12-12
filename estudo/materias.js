/* Matérias da área ESTUDO (material de leitura). A ordem aqui é a ordem na tela. */
EST.materia({
  id: "administrativo",
  nome: "Direito Administrativo",
  cor: "#2a44c4",
  descricao: "Atos, poderes, organização, agentes, licitações e controle — o que a banca cobra, com a base legal ao lado e questões reais de prova.",
});
/* Direito Tributário: Tópico NN = Aula NN da pasta Estratégia (Receita Federal), PDF simplificado.
   "previstos" = aulas ainda não escritas; aparecem na lista com o chip do edital e "em preparação". */
(function () {
  const t1 = (itens) => ({ disc: "trib1", itens });
  EST.materia({
    id: "tributario",
    nome: "Direito Tributário",
    cor: "#1a7f64",
    descricao: "Sistema Tributário Nacional na CF e no CTN: tributo e espécies, limitações, competência, obrigação, responsabilidade e crédito tributário — com a jurisprudência que a banca cobra e questões reais.",
    previstos: [
      { numero: "01", titulo: "Limitações ao poder de tributar e princípios", edital: t1("CF 3 · Limitações do poder de tributar") },
      { numero: "02", titulo: "Imunidades tributárias", edital: t1("CF 3 · Limitações do poder de tributar") },
      { numero: "03", titulo: "Competência tributária", edital: t1("CTN 2 · Competência tributária") },
      { numero: "04", titulo: "Legislação tributária: vigência, aplicação, interpretação e integração", edital: t1("CTN 3 · Legislação tributária") },
      { numero: "05", titulo: "Obrigação tributária, fato gerador e sujeitos", edital: t1("CTN 4 e 5 · Obrigação e sujeição") },
      { numero: "06", titulo: "Responsabilidade tributária", edital: t1("CTN 6 · Responsabilidade") },
      { numero: "07", titulo: "Crédito tributário e lançamento", edital: t1("CTN 7 · Crédito e lançamento") },
      { numero: "08", titulo: "Suspensão da exigibilidade do crédito", edital: t1("CTN 7 · Suspensão") },
      { numero: "09", titulo: "Exclusão do crédito: isenção e anistia", edital: t1("CTN 7 · Exclusão") },
      { numero: "10", titulo: "Extinção do crédito tributário", edital: t1("CTN 7 · Extinção") },
      { numero: "11", titulo: "Garantias e privilégios do crédito", edital: t1("CTN 8 · Garantias e privilégios") },
      { numero: "12", titulo: "Administração tributária", edital: t1("CTN 9 · Administração tributária") },
      { numero: "13", titulo: "Impostos da União", edital: t1("CF 4 · Impostos da União") },
      { numero: "14", titulo: "Impostos dos Estados e do DF", edital: t1("CF 4 · Impostos dos Estados e do DF") },
      { numero: "15", titulo: "Impostos dos Municípios", edital: t1("CF 4 · Impostos dos Municípios") },
      { numero: "16", titulo: "Imposto sobre Bens e Serviços (IBS)", edital: { fora: true, nota: "Reforma Tributária: não consta no edital SEF-MG 2022." } },
      { numero: "17", titulo: "Contribuição sobre Bens e Serviços (CBS)", edital: { fora: true, nota: "Reforma Tributária: não consta no edital SEF-MG 2022." } },
      { numero: "18", titulo: "Repartição das receitas tributárias", edital: t1("CF 5 · Repartição das receitas") },
      { numero: "19", titulo: "Simples Nacional", edital: { disc: "trib2", itens: "6 · LC 123/2006, arts. 1º a 40" } },
      { numero: "20", titulo: "Processo administrativo fiscal", edital: { disc: "proctrib", itens: "2 a 6 · o edital cobra os princípios; o rito de MG é o RPTA (Legislação Tributária de MG)" } },
      { numero: "21", titulo: "Falência, planejamento tributário, liberdade econômica e cautelar fiscal", edital: { disc: "proctrib", itens: "7 · medida cautelar fiscal (só esta parte da aula)" } },
      { numero: "22", titulo: "Crimes contra a ordem tributária (Lei 8.137/1990)", edital: { disc: "penal", itens: "6 · Lei 8.137/1990" } },
      { numero: "23", titulo: "Crime de sonegação fiscal (Lei 4.729/1965)", edital: { fora: true, nota: "Direito Penal do edital cobra a Lei 8.137/1990 e a Lei 10.028/2000, não a Lei 4.729/1965." } },
    ],
  });
})();
EST.materia({
  id: "ltc",
  nome: "Legislação Tributária sobre o Consumo",
  cor: "#b5562c",
  descricao: "LTC · Reforma Tributária (EC 132/2023 e LC 214/2025): IBS, CBS e Imposto Seletivo, artigo por artigo, com os exemplos e as questões de 2026.",
});
/* Língua Portuguesa: Tópico NN = Aula NN da pasta Estratégia (Receita Federal), PDF simplificado.
   O edital da SEF-MG cobra Português pelo texto (itens 1 a 12); a gramática entra pelo item 4,
   "as estruturas linguísticas no processo de construção de mensagens adequadas". */
(function () {
  const p = (itens) => ({ disc: "port", itens });
  const gram = (assunto) => p("4 · Estruturas linguísticas na construção de mensagens — " + assunto);
  EST.materia({
    id: "portugues",
    nome: "Língua Portuguesa",
    cor: "#8250df",
    descricao: "Ortografia, classes de palavras, sintaxe, pontuação, concordância, regência e crase, e depois o texto: coesão, semântica, tipologia e variação — com as questões da FGV.",
    previstos: [
      { numero: "00", titulo: "Ortografia, acentuação, hífen e expressões problemáticas", edital: gram("ortografia e acentuação") },
      { numero: "01", titulo: "Classes de palavras I: substantivo, adjetivo, artigo, numeral, advérbio", edital: gram("morfologia") },
      { numero: "02", titulo: "Classes de palavras II: preposições e conjunções (conectivos)", edital: gram("conectivos") },
      { numero: "03", titulo: "Pronomes e colocação pronominal", edital: gram("pronomes") },
      { numero: "04", titulo: "Verbos: tempos, modos e conjugação", edital: gram("verbos") },
      { numero: "05", titulo: "Correlação verbal e vozes do verbo", edital: gram("verbos") },
      { numero: "06", titulo: "Formação de palavras", edital: gram("estrutura das palavras") },
      { numero: "07", titulo: "Sintaxe da oração: termos e funções sintáticas", edital: gram("sintaxe") },
      { numero: "08", titulo: "Sintaxe do período: coordenação e subordinação", edital: gram("sintaxe") },
      { numero: "09", titulo: "Pontuação", edital: gram("pontuação") },
      { numero: "10", titulo: "Concordância verbal e nominal", edital: gram("concordância") },
      { numero: "11", titulo: "Regência e crase", edital: gram("regência e crase") },
      { numero: "12", titulo: "Coesão, coerência e reescritura", edital: p("1, 2 e 4 · Interpretação e compreensão de texto; estruturas linguísticas") },
      { numero: "13", titulo: "Semântica: sinônimos, antônimos, parônimos, polissemia e ambiguidade", edital: p("6 e 9 · Semântica vocabular; linguagem lógica e figurada") },
      { numero: "14", titulo: "Tipologia e gêneros textuais", edital: p("7 · Modos de organização discursiva") },
      { numero: "15", titulo: "Variação linguística", edital: p("10 · Os diversos níveis de linguagem") },
      { numero: "16", titulo: "Resumo de ortografia (só PDF)", edital: gram("ortografia") },
    ],
  });
})();
/* Língua Inglesa: só para Auditor TI (Prova Objetiva II da área de Tecnologia da Informação). */
(function () {
  const i = (itens) => ({ disc: "ing", itens });
  EST.materia({
    id: "ingles",
    nome: "Língua Inglesa",
    cor: "#0969da",
    descricao: "Inglês instrumental para Auditor TI: estratégias de leitura, cognatos, a gramática que muda o sentido do texto e provas da FGV traduzidas e comentadas.",
    previstos: [
      { numero: "00", titulo: "Cognatos e técnicas de leitura (skimming e scanning)", edital: i("1 · Estratégias de leitura") },
      { numero: "01", titulo: "Formação de frases", edital: i("2 · Aspectos gramaticais") },
      { numero: "02", titulo: "Adjetivos", edital: i("2 · Aspectos gramaticais") },
      { numero: "03", titulo: "Conjunções", edital: i("2 · Aspectos gramaticais") },
      { numero: "04", titulo: "Presente simples, to be e there be", edital: i("2 · Aspectos gramaticais") },
      { numero: "05", titulo: "Presente, passado e futuro contínuo", edital: i("2 · Aspectos gramaticais") },
      { numero: "06", titulo: "Expressões idiomáticas", edital: i("1 · Uso de palavras mais frequentes") },
      { numero: "07", titulo: "Provas FGV traduzidas e comentadas", edital: i("1 e 2 · Leitura e aspectos gramaticais") },
    ],
  });
})();
