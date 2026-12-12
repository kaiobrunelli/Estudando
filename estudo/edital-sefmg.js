/* Edital de referência da aba ESTUDO: SEF-MG, Auditor Fiscal da Receita Estadual (AFRE), Edital 01/2022.
   Cada disciplina diz em quais ÁREAS ela cai. Os tópicos (estudo/*.js) apontam para uma disciplina com
   edital: { disc: "<id>", itens: "3" }  — ou  edital: { fora: true, nota: "..." }  quando o assunto não consta.
   Áreas: af = Auditoria e Fiscalização · trib = Tributação  (as duas = "Auditor")  · ti = Tecnologia da Informação ("Auditor TI"). */
EST.edital({
  id: "sefmg-2022",
  nome: "SEF-MG · AFRE",
  orgao: "Secretaria de Estado de Fazenda de Minas Gerais",
  cargo: "Auditor Fiscal da Receita Estadual",
  edital: "Edital 01/2022",
  vagas: 431,
  areas: {
    af: { nome: "Auditoria e Fiscalização", vagas: 301 },
    trib: { nome: "Tributação", vagas: 90 },
    ti: { nome: "Tecnologia da Informação", vagas: 40 },
  },
  provas: [
    { nome: "Prova Objetiva I", desc: "Conhecimentos gerais · 80 questões · comum às três áreas" },
    { nome: "Prova Objetiva II", desc: "Conhecimentos específicos · 50 questões (peso 2) · por área" },
    { nome: "Prova Discursiva", desc: "4 questões de até 30 linhas · disciplinas da área" },
  ],
  disciplinas: [
    // Prova Objetiva I — comum a todas as áreas
    { id: "port", nome: "Língua Portuguesa", prova: "Objetiva I · Módulo I", q: 8, areas: ["af", "trib", "ti"] },
    { id: "rlm", nome: "Raciocínio Lógico-Matemático", prova: "Objetiva I · Módulo I", q: 8, areas: ["af", "trib", "ti"] },
    { id: "adm", nome: "Direito Administrativo e Legislação Específica", prova: "Objetiva I · Módulo II", q: 12, areas: ["af", "trib", "ti"] },
    { id: "const", nome: "Direito Constitucional e Direitos Humanos", prova: "Objetiva I · Módulo II", q: 8, areas: ["af", "trib", "ti"] },
    { id: "civ1", nome: "Direito Civil I e Direito Empresarial I", prova: "Objetiva I · Módulo II", q: 10, areas: ["af", "trib", "ti"] },
    { id: "penal", nome: "Direito Penal", prova: "Objetiva I · Módulo II", q: 6, areas: ["af", "trib", "ti"] },
    { id: "trib1", nome: "Direito Tributário I", prova: "Objetiva I · Módulo II", q: 10, areas: ["af", "trib", "ti"] },
    { id: "cont", nome: "Contabilidade Geral", prova: "Objetiva I · Módulo III", q: 10, areas: ["af", "trib", "ti"] },
    { id: "eco", nome: "Economia e Matemática Financeira", prova: "Objetiva I · Módulo III", q: 8, areas: ["af", "trib", "ti"] },
    // Prova Objetiva II — comum às três áreas
    { id: "ltmg", nome: "Legislação Tributária do Estado de Minas Gerais", prova: "Objetiva II", q: "10 (TI: 8)", areas: ["af", "trib", "ti"] },
    // Prova Objetiva II — Auditoria e Fiscalização e Tributação
    { id: "trib2", nome: "Direito Tributário II", prova: "Objetiva II", q: 12, areas: ["af", "trib"] },
    // só Auditoria e Fiscalização
    { id: "aud", nome: "Auditoria Contábil", prova: "Objetiva II", q: 10, areas: ["af"] },
    { id: "contav", nome: "Contabilidade Avançada e de Custos", prova: "Objetiva II", q: 12, areas: ["af"] },
    { id: "est", nome: "Estatística", prova: "Objetiva II", q: 6, areas: ["af"] },
    // só Tributação
    { id: "civ2", nome: "Direito Civil II, Processual Civil e Empresarial II", prova: "Objetiva II", q: 18, areas: ["trib"] },
    { id: "proctrib", nome: "Direito Processual Tributário", prova: "Objetiva II", q: 10, areas: ["trib"] },
    // só Tecnologia da Informação
    { id: "ing", nome: "Língua Inglesa", prova: "Objetiva II", q: 6, areas: ["ti"] },
    { id: "dados", nome: "Ciências de Dados", prova: "Objetiva II", q: 10, areas: ["ti"] },
    { id: "dev", nome: "Desenvolvimento de Sistemas", prova: "Objetiva II", q: 8, areas: ["ti"] },
    { id: "bd", nome: "Banco de Dados", prova: "Objetiva II", q: 6, areas: ["ti"] },
    { id: "infra", nome: "Infraestrutura Tecnológica", prova: "Objetiva II", q: 6, areas: ["ti"] },
    { id: "seg", nome: "Segurança da Informação", prova: "Objetiva II", q: 6, areas: ["ti"] },
  ],
});
