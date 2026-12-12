/* Matérias (página inicial). Cada material em conteudos/*.js aponta para uma matéria pelo campo `materia`.
   `previstos` lista o que ainda vai entrar — aparece como "em preparação" até o arquivo do material existir. */
window.MATERIAS = [
  {
    id: "tributario",
    nome: "Direito Tributário",
    cor: "#b5562c",
    descricao: "Passo Estratégico — Receita Federal (Auditor Fiscal)",
    previstos: [],
  },
  {
    id: "portugues",
    nome: "Língua Portuguesa",
    cor: "#2f6f8f",
    descricao: "Passo Estratégico de Português — Receita Federal (Auditor Fiscal) · Prof. Carlos Roberto Correa",
    previstos: [
      { id: "pt-a01", titulo: "Aula 01 — Ortografia, Acentuação, Crase" },
      { id: "pt-a02", titulo: "Aula 02 — Classes de Palavras; Formação e Estrutura das Palavras" },
      { id: "pt-a03", titulo: "Aula 03 — Termos da Oração; Que; Se; Como" },
      { id: "pt-a04", titulo: "Aula 04 — Concordância Verbal e Nominal; Vozes Verbais" },
      { id: "pt-a05", titulo: "Aula 05 — Semântica; Regência Verbal e Nominal" },
      { id: "pt-a06", titulo: "Aula 06 — Pronomes; Colocação Pronominal" },
      { id: "pt-a07", titulo: "Aula 07 — Linguagem, Tipologia e Fonética" },
      { id: "pt-a08", titulo: "Aula 08 — Coordenação e Subordinação; Pontuação" },
      { id: "pt-a09", titulo: "Aula 09 — Interpretação de Textos; Reescrita de Frases" },
      { id: "pt-a10", titulo: "Aula 10 — Tempos e Modos Verbais" },
      { id: "pt-a11", titulo: "Aula 11 — Variação Linguística" },
      { id: "pt-s01", titulo: "Simulado 01" },
      { id: "pt-s02", titulo: "Simulado 02" },
      { id: "pt-s03", titulo: "Simulado 03" },
    ],
  },
];
