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
