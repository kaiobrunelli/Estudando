# Estudando — estudo ativo e revisões

Abrir: dois cliques em **`Iniciar.cmd`** (sobe `node servidor.js` e abre http://localhost:5197; deixe a janela aberta).
Assim o progresso é gravado em **`progresso/progresso.json`**, na pasta do projeto (a versão anterior fica em `progresso/progresso.anterior.json`).
Abrindo o `index.html` direto (file://), o progresso fica só no navegador — o rodapé avisa onde está salvando.
Se o navegador já tinha progresso e o arquivo ainda não existe, ele é copiado para o arquivo na 1ª abertura pelo servidor.

**Resetar:** no painel, `↺` ao lado de cada tema apaga o progresso daquele tema; `↺ Resetar conteúdo` apaga o do material inteiro (pede confirmação).

## Regras de revisão
- Marcou um tema como concluído no dia D → revisão **obrigatória em D+1**.
- Revisão com ≥ 60% → próximas em +7, +15, +30, +60 dias. Abaixo de 60% → repete no dia seguinte.
- "Começar revisão" funciona a qualquer momento (revisão livre); só mexe na agenda se a revisão já venceu.
- Testar outra data: `index.html?hoje=2026-12-11`.

## Matérias
A página inicial lista as matérias de `conteudos/materias.js` (`id, nome, cor, descricao, previstos`).
`previstos` = materiais na ordem em que aparecem; os que ainda não têm arquivo ficam como "em preparação".

## Adicionar um material novo
1. Criar `conteudos/<id>.js` com `window.MATERIAIS.push({ id, titulo, disciplina, materia, fonte, cor, rotuloLei?, temas: [...] })` — `materia` = id da matéria; `rotuloLei` renomeia a aba "Lei seca" (Português usa "Regras").
2. Incluir `<script src="conteudos/<id>.js"></script>` no `index.html`, antes de `js/app.js`.

Cada tema:
- `id`, `titulo`, `resumoCurto`, `artigos`
- `resumo: [{ titulo, itens: [html] }]`, `pegadinhas: [html]`
- `leiSeca: [{ ref, texto }]` — `[[trecho]]` vira trecho escondido para lembrar
- `flashcards: [{ f, v }]`
- `questoes`: `{ tipo: "ce", enunciado, resposta: true|false, comentario, fonte? }` ou `{ tipo: "me", enunciado, opcoes: [], correta: índice, comentario, fonte? }`
- `lacunas: [{ texto, exato? }]` — `{{resposta|alternativa}}` vira campo para digitar; acentos são ignorados, exceto com `exato: true` (crase, porquês)
- `classificar` (opcional): `{ pergunta, grupos: [], itens: [{ t, g: índice do grupo }] }`

Não mude o `id` de um tema já estudado: o progresso é salvo por `material/tema`.

## Estudo (material de leitura)

Aba **Estudo** no topo (`#/estudo`): conteúdo para **ler**, separado das revisões.
Matérias → tópicos → página do tópico, no formato documento (coluna de texto + coluna lateral
com base legal, "Na prova" e remissões; blocos Memorize, Pegadinha, Caiu assim interativo,
quadros, fluxograma e "Em um minuto" no fim).

- Motor: `js/estudo.js` · visual: `css/estudo.css`
- Matérias: `estudo/materias.js` (`EST.materia({id, nome, cor, descricao})`)
- Tópicos: um arquivo por tópico em `estudo/`, ex. `estudo/adm-01-ato.js`, `estudo/ltc-01-incidencia.js`
  (LTC: matéria `ltc`, separada do Direito Tributário; Tópico NN = Aula NN da pasta Estratégia)
  (`EST.topico({materia, id, numero, titulo, subtitulo, lead, secoes, base, corpo, minuto})`)
- Ajudantes para o corpo: `EST.caiu({fonte, enunciado, tipo:"ce"|"me", resposta | opcoes+correta, comentario})`,
  `EST.pega(titulo, [["errado","certo"], ...])`, `EST.memo(titulo, html)`.
- Cada arquivo novo entra no `index.html` depois de `estudo/materias.js`.
- As respostas do "Caiu assim" não são salvas (só o placar da página).

## Edital e chips por cargo (aba Estudo)

- Edital de referência: `estudo/edital-sefmg.js` (SEF-MG, AFRE, Edital 01/2022) — disciplinas e as áreas em que caem
  (`af` Auditoria e Fiscalização, `trib` Tributação → chip **Auditor**; `ti` Tecnologia da Informação → chip **Auditor TI**).
- Cada tópico diz onde está no edital: `edital: { disc: "adm", itens: "3 · Ato administrativo" }`
  ou `edital: { fora: true, nota: "por que não cai" }` (chip **fora do edital**).
- Visual da aba (estilo GitHub: barra lateral com árvore, filtro Todos/Auditor/Auditor TI e busca; aba Edital): `css/gh.css`.
- Aulas ainda não escritas: `EST.materia({ ..., previstos: [{ numero, titulo, edital }] })` — aparecem na lista
  com o chip e "em preparação"; quando o tópico de mesmo `numero` existir, ele substitui o previsto.
- Direito Tributário (`estudo/dt-NN-*.js`): Tópico NN = Aula NN da pasta Estratégia (Receita Federal), PDF simplificado.
- **Para fixar:** todo tópico leva `fixas: { "N.M": ["frase-resumo com <b>termos</b>", ["palavra-chave", ...]] }`,
  uma entrada por seção. O motor insere o bloco no fim de cada seção (antes da seção seguinte).
