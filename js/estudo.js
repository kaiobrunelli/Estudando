/* Estudando — área ESTUDO (conteúdo para ler), separada da Revisão.
   Layout inspirado no GitHub: barra lateral com a árvore de matérias/tópicos e o filtro por cargo,
   conteúdo no centro e painel "Sobre" (edital) à direita. A página do tópico continua no formato "documento".
   Conteúdos em estudo/*.js:  EST.edital({...}), EST.materia({...})  e  EST.topico({...}).
   Cada tópico aponta para o edital:  edital: { disc: "<id da disciplina>", itens: "3 · ..." }  ou  { fora: true, nota }.
   Este arquivo é carregado ANTES dos conteúdos (eles usam os ajudantes EST.caiu etc.). */
(function () {
  "use strict";
  const EST = (window.EST = window.EST || {});
  EST.materias = [];
  EST.topicos = [];
  EST.ed = null;
  EST.materia = (m) => EST.materias.push(m);
  EST.topico = (t) => EST.topicos.push(t);
  EST.edital = (e) => { EST.ed = e; };

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let nQ = 0;

  /* ------------------------------------------------ ajudantes de autoria (devolvem HTML) */
  // Caiu assim interativo. tipo "ce" (certo/errado) ou "me" (múltipla escolha).
  EST.caiu = ({ fonte, enunciado, tipo = "ce", resposta, opcoes, correta, comentario }) => {
    const id = "q" + ++nQ;
    const corpo = tipo === "ce"
      ? `<div class="caiu-op ce"><button data-v="1">Certo</button><button data-v="0">Errado</button></div>`
      : `<ol class="caiu-op me" type="A">${opcoes.map((o, i) => `<li><button data-v="${i}"><span>${"ABCDE"[i]}</span>${o}</button></li>`).join("")}</ol>`;
    const gab = tipo === "ce" ? (resposta ? "CERTO" : "ERRADO") : "LETRA " + "ABCDE"[correta];
    const ok = tipo === "ce" ? (resposta ? 1 : 0) : correta;
    return `<div class="caiu" id="${id}" data-tipo="${tipo}" data-ok="${ok}">
      <div class="caiu-cab"><b>CAIU ASSIM</b><span>${fonte}</span></div>
      <div class="caiu-corpo"><p class="caiu-enun">${enunciado}</p>${corpo}
        <div class="caiu-res" hidden><span class="selo ${tipo === "ce" ? (resposta ? "certo" : "errado") : "gab"}">${gab}</span><p>${comentario}</p></div>
      </div></div>`;
  };
  // Pegadinha: itens no formato ["texto errado", "texto certo"] ou string livre
  EST.pega = (titulo, itens) => `<div class="pega"><p class="pega-cab"><b>PEGADINHA</b> ${titulo}</p><ul>${itens.map((x) =>
    Array.isArray(x) ? `<li><s>${x[0]}</s> <strong>${x[1]}</strong>${x[2] ? " " + x[2] : ""}</li>` : `<li>${x}</li>`).join("")}</ul></div>`;
  EST.memo = (titulo, html) => `<div class="memo"><p class="memo-cab"><b>MEMORIZE</b> ${titulo}</p>${html}</div>`;

  /* ------------------------------------------------ edital: quem é cobrado em cada tópico */
  const acharMat = (id) => EST.materias.find((m) => m.id === id);
  const topicosDe = (id) => EST.topicos.filter((t) => t.materia === id).sort((a, b) => a.numero.localeCompare(b.numero));
  const disc = (id) => EST.ed && EST.ed.disciplinas.find((d) => d.id === id);
  // tópicos prontos + previstos (aulas ainda não escritas, declaradas em EST.materia({ previstos: [...] }))
  function listaDe(m) {
    const prontos = topicosDe(m.id);
    const prev = (m.previstos || []).filter((p) => !prontos.some((t) => t.numero === p.numero)).map((p) => ({ ...p, materia: m.id, prev: true }));
    return [...prontos, ...prev].sort((a, b) => a.numero.localeCompare(b.numero));
  }
  const todosPrevistos = () => EST.materias.flatMap((m) => listaDe(m).filter((t) => t.prev));

  // { aud, ti, det, fora, d } — aud = Auditor (Auditoria e Fiscalização e/ou Tributação); ti = Auditor TI
  function cargos(t) {
    const e = t.edital;
    if (!e) return { semInfo: true };
    if (e.fora) return { fora: true };
    const d = disc(e.disc);
    if (!d) return { semInfo: true };
    const af = d.areas.includes("af"), tr = d.areas.includes("trib");
    return { d, aud: af || tr, ti: d.areas.includes("ti"), det: af && tr ? "" : af ? "Fiscalização" : tr ? "Tributação" : "" };
  }
  function chipsDe(c, mini) {
    if (c.semInfo) return `<span class="cg cg-sem" title="Tópico ainda sem marcação no edital">sem edital</span>`;
    if (c.fora) return `<span class="cg cg-fora" title="Não consta no edital ${EST.ed ? esc(EST.ed.edital) : ""}">fora do edital</span>`;
    let h = "";
    if (c.aud) h += `<span class="cg cg-aud" title="Cobrado para Auditor${c.det ? " — só na área " + c.det : " (Auditoria e Fiscalização e Tributação)"}">Auditor${c.det && !mini ? " · " + c.det : ""}</span>`;
    if (c.ti) h += `<span class="cg cg-ti" title="Cobrado para Auditor de Tecnologia da Informação">Auditor TI</span>`;
    return h;
  }
  // união dos cargos dos tópicos de uma matéria
  function cargosMat(m) {
    const cs = listaDe(m).map(cargos);
    if (!cs.length) return { semInfo: true };
    const dentro = cs.filter((c) => !c.fora && !c.semInfo);
    if (!dentro.length) return cs.some((c) => c.fora) ? { fora: true } : { semInfo: true };
    const dets = [...new Set(dentro.filter((c) => c.aud).map((c) => c.det))];
    return { aud: dentro.some((c) => c.aud), ti: dentro.some((c) => c.ti), det: dets.length === 1 ? dets[0] : "" };
  }

  // filtro por cargo, lembrado no navegador
  const FILTROS = [["todos", "Todos"], ["aud", "Auditor"], ["ti", "Auditor TI"]];
  let filtro = localStorage.getItem("est-filtro") || "todos";
  const passa = (c) => filtro === "todos" || (filtro === "aud" ? c.aud : c.ti);

  /* ------------------------------------------------ casca (cabeçalho + barra lateral) */
  function casca($app, { ativoMat, ativoTop, aba, centro, direita }) {
    const ed = EST.ed;
    const nTop = EST.topicos.length;
    $app.innerHTML = `<div class="gh">
      <div class="gh-repo">
        <div class="gh-repo-tit">
          <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/></svg>
          <a href="#/estudo">estudo</a><span class="gh-bar">/</span><a href="#/estudo"><b>${ed ? esc(ed.nome) : "material"}</b></a>
          <span class="gh-pill">${ed ? esc(ed.edital) : ""}</span>
        </div>
        <nav class="gh-abas">
          <a href="#/estudo" class="${aba === "materias" ? "on" : ""}"><span class="ico">▤</span>Matérias <span class="cont">${EST.materias.length}</span></a>
          <a href="#/estudo/edital" class="${aba === "edital" ? "on" : ""}"><span class="ico">◎</span>Edital <span class="cont">${ed ? ed.disciplinas.length : 0}</span></a>
          <span class="gh-abas-info">${nTop} ${nTop === 1 ? "tópico" : "tópicos"} para ler</span>
        </nav>
      </div>
      <div class="gh-grade ${direita ? "tres" : ""}">
        <aside class="gh-side">
          <div class="gh-filtro" role="radiogroup" aria-label="Filtrar por cargo">
            ${FILTROS.map(([v, r]) => `<button role="radio" aria-checked="${filtro === v}" data-f="${v}" class="${filtro === v ? "on" : ""}">${r}</button>`).join("")}
          </div>
          <input class="gh-busca" type="search" placeholder="Buscar tópico…" aria-label="Buscar tópico">
          <details class="gh-arvore" open><summary>Matérias</summary>
            <ul>${EST.materias.map((m) => {
              const ts = listaDe(m);
              const aberto = m.id === ativoMat || (!ativoMat && ts.length <= 6);
              return `<li class="gh-no"><details ${aberto ? "open" : ""}><summary>
                <a class="gh-mat ${m.id === ativoMat && !ativoTop ? "on" : ""}" href="#/estudo/${m.id}"><span class="dot" style="background:${m.cor}"></span>${esc(m.nome)}</a></summary>
                <ul>${ts.map((t) => { const c = cargos(t); return `<li class="gh-folha ${t.prev ? "prev" : ""}" data-busca="${esc((t.titulo + " " + (t.subtitulo || "")).toLowerCase())}" ${passa(c) ? "" : "hidden"}>
                  ${t.prev ? `<span class="gh-prev" title="Em preparação"><span class="n">${t.numero}</span><span class="t">${esc(t.titulo)}</span></span>`
                    : `<a class="${t === ativoTop ? "on" : ""}" href="#/estudo/${m.id}/${t.id}"><span class="n">${t.numero}</span><span class="t">${esc(t.titulo)}</span></a>`}
                  <span class="mini">${chipsDe(c, true)}</span></li>`; }).join("") || `<li class="gh-vazio">em preparação</li>`}</ul>
              </details></li>`; }).join("")}</ul>
          </details>
          <div class="gh-leg">
            <p>Chips do edital</p>
            <span class="cg cg-aud">Auditor</span> Auditoria e Fiscalização / Tributação<br>
            <span class="cg cg-ti">Auditor TI</span> Tecnologia da Informação<br>
            <span class="cg cg-fora">fora do edital</span> não cai neste edital
          </div>
        </aside>
        <section class="gh-main">${centro}</section>
        ${direita ? `<aside class="gh-dir">${direita}</aside>` : ""}
      </div>
    </div>`;

    // telas estreitas: árvore começa fechada para não empurrar o conteúdo
    if (window.innerWidth < 1100 && ativoTop) $app.querySelector(".gh-arvore").open = false;

    $app.querySelectorAll(".gh-filtro button").forEach((b) => b.addEventListener("click", () => {
      filtro = b.dataset.f; localStorage.setItem("est-filtro", filtro);
      window.ESTUDO_TELA(location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).slice(1), $app);
    }));
    const busca = $app.querySelector(".gh-busca");
    busca.addEventListener("input", () => {
      const q = busca.value.trim().toLowerCase();
      $app.querySelectorAll(".gh-folha").forEach((li) => { li.classList.toggle("nao-acha", !!q && !li.dataset.busca.includes(q)); });
    });
  }

  function legenda() {
    return `<div class="leg">
        <div class="leg-i memo-l"><b>MEMORIZE</b><p>Mnemônicos, listas e regras para guardar exatamente como estão.</p></div>
        <div class="leg-i pega-l"><b>PEGADINHA</b><p>A frase errada aparece riscada e a forma certa vem ao lado.</p></div>
        <div class="leg-i caiu-l"><b>CAIU ASSIM</b><p>Questão real de prova (banca, órgão, ano). Responda antes de ver o gabarito.</p></div>
        <div class="leg-i np-l"><b>NA PROVA · COLUNA LATERAL</b><p>Base legal, alertas de prova e remissões ficam ao lado do parágrafo.</p></div>
      </div>`;
  }

  function painelSobre() {
    const ed = EST.ed;
    if (!ed) return "";
    const max = Math.max(...Object.values(ed.areas).map((a) => a.vagas));
    return `<div class="gh-sobre">
      <h3>Sobre</h3>
      <p>${esc(ed.cargo)} — ${esc(ed.orgao)}.</p>
      <p class="gh-meta">◎ ${esc(ed.edital)} · ${ed.vagas} vagas</p>
      <h4>Vagas por área</h4>
      <ul class="gh-vagas">${Object.entries(ed.areas).map(([k, a]) => `<li>
        <span>${esc(a.nome)} <span class="cg ${k === "ti" ? "cg-ti" : "cg-aud"}">${k === "ti" ? "Auditor TI" : "Auditor"}</span></span><b>${a.vagas}</b>
        <i style="width:${Math.round((a.vagas / max) * 100)}%" class="${k}"></i></li>`).join("")}</ul>
      <h4>Provas</h4>
      <ul class="gh-provas">${ed.provas.map((p) => `<li><b>${esc(p.nome)}</b><span>${esc(p.desc)}</span></li>`).join("")}</ul>
    </div>`;
  }

  /* ------------------------------------------------ telas */
  function telaIndice($app) {
    const linhas = EST.materias.map((m) => {
      const ts = topicosDe(m.id), cm = cargosMat(m), tot = listaDe(m).length;
      const vis = ts.filter((t) => passa(cargos(t)));
      return `<li class="gh-linha">
        <div class="gh-linha-top">
          <a class="gh-linha-nome" href="#/estudo/${m.id}">${esc(m.nome)}</a>
          <span class="gh-chips">${chipsDe(cm)}</span>
        </div>
        <p class="gh-desc">${m.descricao || ""}</p>
        ${vis.length ? `<ul class="gh-tops">${vis.map((t) => `<li><a href="#/estudo/${m.id}/${t.id}"><span class="n">${t.numero}</span>${esc(t.titulo)}</a>${chipsDe(cargos(t), true)}</li>`).join("")}</ul>`
          : `<p class="gh-oculto">${ts.length ? "Nenhum tópico desta matéria cai para o cargo filtrado." : "Em preparação."}</p>`}
        <p class="gh-meta"><span class="dot" style="background:${m.cor}"></span>${tot > ts.length ? `${ts.length} de ${tot} tópicos prontos` : `${ts.length} ${ts.length === 1 ? "tópico" : "tópicos"}`}</p>
      </li>`;
    }).join("");
    casca($app, {
      aba: "materias",
      centro: `<div class="gh-caixa">
          <div class="gh-caixa-cab"><b>Matérias</b><span>${filtro === "todos" ? "mostrando todos os cargos" : "filtrado: " + FILTROS.find((f) => f[0] === filtro)[1]}</span></div>
          <ul class="gh-lista">${linhas}</ul>
        </div>
        <div class="gh-caixa gh-readme">
          <div class="gh-caixa-cab"><b>☰ LEIA-ME</b></div>
          <div class="gh-readme-corpo">
            <h2>Como ler o material</h2>
            <p>Cada tópico é uma página para ler com calma, com a base legal ao lado, os destaques de prova e questões reais para testar na hora. As <b>revisões</b> (flashcards, lacunas, agenda D+1) continuam na aba Início.</p>
            <p>Os chips dizem para quem o tópico é cobrado no edital: <span class="cg cg-aud">Auditor</span> (Auditoria e Fiscalização e Tributação) e <span class="cg cg-ti">Auditor TI</span> (Tecnologia da Informação). Use o filtro da barra lateral para ver só o seu cargo.</p>
            ${legenda()}
          </div>
        </div>`,
      direita: painelSobre(),
    });
  }

  function telaMateria(m, $app) {
    const ts = listaDe(m), nProntos = ts.filter((t) => !t.prev).length;
    const discs = [...new Set(ts.map((t) => t.edital && t.edital.disc).filter(Boolean))].map(disc).filter(Boolean);
    const fora = ts.filter((t) => t.edital && t.edital.fora);
    casca($app, {
      aba: "materias", ativoMat: m.id,
      centro: `<div class="gh-mat-cab" style="--c:${m.cor}">
          <span class="quad"></span>
          <div><h1>${esc(m.nome)}</h1><p>${m.descricao || ""}</p><span class="gh-chips">${chipsDe(cargosMat(m))}</span></div>
        </div>
        <div class="gh-caixa">
          <div class="gh-caixa-cab"><b>${nProntos} ${nProntos === 1 ? "tópico pronto" : "tópicos prontos"}${ts.length > nProntos ? ` · ${ts.length - nProntos} em preparação` : ""}</b><span>clique para ler</span></div>
          <ol class="gh-arqs">${ts.map((t) => { const c = cargos(t); const dentro = `<span class="n" style="color:${m.cor}">${t.numero}</span>
            <span class="t"><b>${esc(t.titulo)}</b><small>${esc(t.subtitulo || "")}</small></span>
            <span class="gh-chips">${chipsDe(c)}</span>`;
            return t.prev ? `<li class="prev ${passa(c) ? "" : "apagado"}"><div class="gh-arq-prev">${dentro}<span class="ir">em preparação</span></div></li>`
              : `<li class="${passa(c) ? "" : "apagado"}"><a href="#/estudo/${m.id}/${t.id}">${dentro}<span class="ir">ler →</span></a></li>`; }).join("") || `<li class="gh-vazio">Nenhum tópico ainda.</li>`}</ol>
        </div>`,
      direita: `<div class="gh-sobre">
          <h3>No edital</h3>
          ${discs.map((d) => `<div class="gh-disc"><b>${esc(d.nome)}</b><span>${esc(d.prova)} · ${d.q} questões</span><span class="gh-chips">${chipsDe(cargos({ edital: { disc: d.id } }))}</span></div>`).join("")}
          ${fora.length ? `<p class="gh-aviso">${esc(fora[0].edital.nota || "Não consta no edital.")}</p>` : ""}
          ${!discs.length && !fora.length ? `<p class="gh-meta">Sem marcação no edital.</p>` : ""}
        </div>${painelSobre()}`,
    });
  }

  function telaEdital($app) {
    const ed = EST.ed;
    const grupo = (titulo, filtroD) => {
      const ds = ed.disciplinas.filter(filtroD);
      return `<div class="gh-caixa"><div class="gh-caixa-cab"><b>${titulo}</b><span>${ds.length} disciplinas</span></div>
        <table class="gh-tab"><thead><tr><th>Disciplina</th><th>Prova</th><th>Questões</th><th>Cobrado para</th><th>Tópicos</th></tr></thead>
        <tbody>${ds.map((d) => {
          const ts = EST.topicos.filter((t) => t.edital && t.edital.disc === d.id);
          const pv = todosPrevistos().filter((t) => t.edital && t.edital.disc === d.id);
          return `<tr class="${passa(cargos({ edital: { disc: d.id } })) ? "" : "apagado"}"><td><b>${esc(d.nome)}</b></td><td>${esc(d.prova)}</td><td>${d.q}</td>
            <td class="gh-chips">${chipsDe(cargos({ edital: { disc: d.id } }))}</td>
            <td>${ts.map((t) => `<a href="#/estudo/${t.materia}/${t.id}">${t.numero} · ${esc(t.titulo)}</a>`).join("<br>") || (pv.length ? "" : `<span class="gh-meta">—</span>`)}
            ${pv.length ? `<span class="gh-prev-lista">${pv.length} em preparação: ${pv.map((t) => t.numero).join(", ")}</span>` : ""}</td></tr>`;
        }).join("")}</tbody></table></div>`;
    };
    const fora = [...EST.topicos, ...todosPrevistos()].filter((t) => t.edital && t.edital.fora);
    casca($app, {
      aba: "edital",
      centro: `<div class="gh-mat-cab" style="--c:#0969da"><span class="quad"></span><div><h1>Edital — ${esc(ed.nome)}</h1>
          <p>${esc(ed.cargo)} · ${esc(ed.orgao)} · ${esc(ed.edital)}. Cada disciplina mostra para qual cargo ela cai e quais tópicos já estão prontos para ler.</p></div></div>
        ${grupo("Comum a todos os cargos", (d) => d.areas.length === 3)}
        ${grupo("Só Auditor (Auditoria e Fiscalização / Tributação)", (d) => !d.areas.includes("ti"))}
        ${grupo("Só Auditor TI (Tecnologia da Informação)", (d) => d.areas.length === 1 && d.areas[0] === "ti")}
        ${fora.length ? `<div class="gh-caixa"><div class="gh-caixa-cab"><b>Tópicos fora deste edital</b><span>${fora.length}</span></div>
          <ul class="gh-tops solto">${fora.map((t) => `<li>${t.prev ? `<span class="gh-prev"><span class="n">${t.numero}</span>${esc(t.titulo)} <small>(em preparação)</small></span>` : `<a href="#/estudo/${t.materia}/${t.id}"><span class="n">${t.numero}</span>${esc(t.titulo)}</a>`}<span class="cg cg-fora">fora do edital</span></li>`).join("")}</ul></div>` : ""}`,
      direita: painelSobre(),
    });
  }

  function telaTopico(m, t, $app) {
    nQ = 0;
    const html = typeof t.corpo === "function" ? t.corpo() : t.corpo;
    const c = cargos(t);
    const linhaEdital = c.fora ? `<p class="doc-edital fora">${esc(t.edital.nota || "Não consta no edital.")}</p>`
      : c.d ? `<p class="doc-edital">Edital ${esc(EST.ed.nome)} (${esc(EST.ed.edital.replace("Edital ", ""))}) · <b>${esc(c.d.nome)}</b>${t.edital.itens ? ", item " + esc(t.edital.itens) : ""} · ${esc(c.d.prova)}</p>` : "";
    casca($app, {
      aba: "materias", ativoMat: m.id, ativoTop: t,
      centro: `<div class="est" style="--c:${m.cor}"><article class="folha doc">
      <nav class="doc-mig"><a href="#/estudo">Estudo</a> › <a href="#/estudo/${m.id}">${esc(m.nome)}</a> › Tópico ${t.numero}</nav>
      <header class="doc-topo">
        <div class="tx">
          <p class="doc-k">TÓPICO ${t.numero}</p>
          <div class="doc-cargos">${chipsDe(c)}</div>
          <h1>${esc(t.titulo)}</h1>
          ${linhaEdital}
          <p class="doc-lead">${t.lead}</p>
        </div>
        <aside class="la doc-indice">
          <p class="doc-num">${t.numero}</p>
          <p class="la-k">NESTE TÓPICO</p>
          <ol>${t.secoes.map(([n, s]) => `<li><a href="#" data-ir="s${n.replace(".", "-")}"><b>${n}</b>${s}</a></li>`).join("")}</ol>
        </aside>
      </header>
      ${html}
      <section class="minuto"><h2>Em um minuto <small>o que não pode faltar na véspera</small></h2>
        <ul>${t.minuto.map((x) => `<li>${x}</li>`).join("")}</ul></section>
      <p class="placar" id="placar" hidden></p>
      <footer class="folha-pe"><span>ESTUDANDO · ${esc(m.nome.toUpperCase())}</span><span>Tópico ${t.numero} · ${esc(t.titulo)}</span></footer>
    </article>
    <nav class="doc-nav">${vizinho(m, t, -1)}${vizinho(m, t, 1)}</nav></div>`,
    });

    // base legal do tópico abre a coluna lateral da primeira seção
    const la1 = $app.querySelector(".bl > .la");
    if (la1) la1.insertAdjacentHTML("afterbegin", `<div class="doc-base"><p class="la-k">BASE DO TÓPICO</p><p class="lref">${t.base.join("<br>")}</p></div>`);

    // "Para fixar": frase-resumo com palavras-chave no fim de cada seção (t.fixas = { "1.1": ["frase", ["chave", ...]] })
    if (t.fixas) {
      const h2s = [...$app.querySelectorAll(".doc h2[id^='s']")];
      h2s.forEach((h, i) => {
        const n = (h.querySelector(".n") || {}).textContent;
        const fx = t.fixas[n];
        if (!fx) return;
        const [frase, chaves = []] = Array.isArray(fx) ? fx : [fx];
        const alvo = h2s[i + 1] ? h2s[i + 1].closest(".bl, .largo") : $app.querySelector(".minuto");
        alvo.insertAdjacentHTML("beforebegin", `<div class="bl bl-fixa"><div class="tx"><div class="fixa">
          <p class="fixa-k"><span aria-hidden="true">✎</span> PARA FIXAR <small>${n}</small></p>
          <p class="fixa-f">${frase}</p>
          ${chaves.length ? `<p class="fixa-chaves">${chaves.map((c) => `<span>${c}</span>`).join("")}</p>` : ""}
        </div></div><aside class="la"></aside></div>`);
      });
    }

    // índice lateral: rola até a seção sem mexer no hash (o hash é a rota)
    $app.querySelectorAll("[data-ir]").forEach((a) => a.addEventListener("click", (ev) => {
      ev.preventDefault();
      const alvo = document.getElementById(a.dataset.ir);
      if (alvo) alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    }));

    // Caiu assim
    let feitas = 0, acertos = 0;
    const total = $app.querySelectorAll(".caiu").length;
    $app.querySelectorAll(".caiu").forEach((box) => box.addEventListener("click", (ev) => {
      const b = ev.target.closest("button[data-v]");
      if (!b || box.classList.contains("resp")) return;
      const certo = b.dataset.v === box.dataset.ok;
      box.classList.add("resp", certo ? "acertou" : "errou");
      b.classList.add(certo ? "ok" : "nok");
      const bOk = box.querySelector(`button[data-v="${box.dataset.ok}"]`);
      if (bOk) bOk.classList.add("ok");
      box.querySelector(".caiu-res").hidden = false;
      feitas++; if (certo) acertos++;
      const p = document.getElementById("placar");
      p.hidden = false;
      p.textContent = `Caiu assim: ${acertos} de ${feitas} respondidas certas · ${total - feitas} por responder`;
    }));
  }

  function vizinho(m, t, d) {
    const ts = topicosDe(m.id), i = ts.indexOf(t), v = ts[i + d];
    if (!v) return `<span></span>`;
    return `<a href="#/estudo/${m.id}/${v.id}" class="${d < 0 ? "ant" : "prox"}">${d < 0 ? "← " : ""}Tópico ${v.numero} · ${esc(v.titulo)}${d > 0 ? " →" : ""}</a>`;
  }

  // chamada pelo roteador do app.js:  #/estudo[/edital | /materia[/topico]]
  window.ESTUDO_TELA = function (partes, $app) {
    if (partes[0] === "edital" && EST.ed) return telaEdital($app);
    const m = partes[0] && acharMat(partes[0]);
    if (!m) return telaIndice($app);
    const t = partes[1] && EST.topicos.find((x) => x.materia === m.id && x.id === partes[1]);
    if (!t) return telaMateria(m, $app);
    telaTopico(m, t, $app);
  };
})();
