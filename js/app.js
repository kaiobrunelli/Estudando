/* Estudando — motor de estudo ativo + revisões espaçadas.
   Sem dependências. Estado salvo em progresso/progresso.json (via servidor.js) e em localStorage ("estudando.v1") como cache.
   Regras de revisão:
   - Ao marcar um tema como concluído no dia D, a 1ª revisão é OBRIGATÓRIA em D+1.
   - Revisão feita com >= 60% de acerto avança a etapa: próximas em +7, +15, +30, +60 dias.
   - Revisão com < 60% repete no dia seguinte (a etapa não avança).
   - "Começar revisão" pode ser usado a qualquer momento (revisão livre); ela só mexe
     na agenda quando a revisão do tema já está vencida (data <= hoje).
   - Para testar outra data: abra com ?hoje=2026-12-11 */
(function () {
  "use strict";

  const CHAVE = "estudando.v1";
  const INTERVALOS = [1, 7, 15, 30, 60];
  const NOTA_MINIMA = 0.6;
  const MATERIAIS = window.MATERIAIS || [];
  const $app = document.getElementById("app");

  /* ---------------------------------------------------------------- datas */
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const somaDias = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const difDias = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
  const hoje = (() => {
    const p = new URLSearchParams(location.search).get("hoje");
    return p && /^\d{4}-\d{2}-\d{2}$/.test(p) ? p : iso(new Date());
  })();
  const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  const fmt = (s) => { const d = parse(s); return `${DIAS[d.getDay()]}, ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
  const relativo = (s) => {
    const n = difDias(hoje, s);
    if (n === 0) return "hoje";
    if (n === 1) return "amanhã";
    if (n === -1) return "ontem";
    return n > 0 ? `em ${n} dias` : `há ${-n} dias`;
  };

  /* ---------------------------------------------------------------- estado */
  const vazio = () => ({ temas: {}, erros: {}, diario: [], atividades: {} });
  function normalizar(d) { return Object.assign(vazio(), d && typeof d === "object" ? d : {}); }
  function carregar() {
    try { return normalizar(JSON.parse(localStorage.getItem(CHAVE))); }
    catch { return vazio(); }
  }
  let S = carregar();

  // Arquivo na pasta do projeto (progresso/progresso.json) via servidor.js.
  // Aberto por file:// ou sem o servidor, fica só no navegador (localStorage).
  let noArquivo = false, timerGravar = null;
  async function gravarArquivo() {
    try {
      const r = await fetch("api/progresso", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(S) });
      if (!r.ok) throw new Error(r.status);
      indicarSalvo(true);
    } catch { indicarSalvo(false); }
  }
  const salvar = () => {
    localStorage.setItem(CHAVE, JSON.stringify(S));
    if (noArquivo) { clearTimeout(timerGravar); timerGravar = setTimeout(gravarArquivo, 300); }
  };
  async function carregarArquivo() {
    if (location.protocol === "file:") return;
    try {
      const r = await fetch("api/progresso", { cache: "no-store" });
      if (!r.ok) return;
      const d = await r.json();
      if (d === null) { noArquivo = true; if (S.diario.length || Object.keys(S.temas).length) await gravarArquivo(); return; }
      S = normalizar(d);
      localStorage.setItem(CHAVE, JSON.stringify(S));
      noArquivo = true;
    } catch { /* sem servidor: segue no localStorage */ }
  }
  function indicarSalvo(ok) {
    const el = document.getElementById("onde-salva");
    if (!el) return;
    el.textContent = noArquivo ? (ok === false ? "⚠ Falha ao gravar o arquivo — salvo só no navegador" : "Progresso salvo em progresso/progresso.json")
      : "Progresso salvo só neste navegador (abra pelo Iniciar.cmd para salvar na pasta)";
    el.classList.toggle("alerta", !noArquivo || ok === false);
  }

  function resetarTema(k) {
    delete S.temas[k]; delete S.erros[k]; delete S.atividades[k];
    if (S.livres) S.livres = S.livres.filter((r) => r.k !== k);
  }
  async function confirmarReset(titulo, ks) {
    const v = await modal(`Apagar progresso?`,
      `<p>Apaga conclusão, agenda de revisões, histórico de notas e erros de <b>${titulo}</b>. O conteúdo continua lá, como novo.</p><p>Não dá para desfazer (exceto pelo backup).</p>`,
      [{ txt: "Apagar e recomeçar", v: true, cls: "perigo" }, { txt: "Cancelar", v: false, cls: "fantasma" }]);
    if (!v) return;
    ks.forEach(resetarTema); salvar(); rota(); toast("Progresso apagado.");
  }
  const marcarDia = () => { if (!S.diario.includes(hoje)) { S.diario.push(hoje); S.diario.sort(); } };

  const chave = (m, t) => `${m.id}/${t.id}`;
  const estadoTema = (k) => S.temas[k] || null;

  function todosTemas() {
    const out = [];
    MATERIAIS.forEach((m) => m.temas.forEach((t, i) => out.push({ m, t, i, k: chave(m, t) })));
    return out;
  }
  function acharTema(mid, tid) {
    const m = MATERIAIS.find((x) => x.id === mid);
    const t = m && m.temas.find((x) => x.id === tid);
    return t ? { m, t, k: chave(m, t) } : null;
  }

  function situacao(k) {
    const e = estadoTema(k);
    if (!e || !e.concluidoEm) {
      const a = S.atividades[k];
      return a && a.length ? { cod: "estudando", txt: "Estudando" } : { cod: "novo", txt: "Não iniciado" };
    }
    const n = difDias(hoje, e.proxima);
    const primeira = e.etapa === 0;
    if (n < 0) return { cod: "atrasada", txt: `Revisão atrasada (${-n} ${-n === 1 ? "dia" : "dias"})`, obrig: true, primeira };
    if (n === 0) return { cod: "hoje", txt: primeira ? "Revisão obrigatória hoje" : "Revisão hoje", obrig: true, primeira };
    return { cod: "ok", txt: `Próxima revisão ${relativo(e.proxima)} · ${fmt(e.proxima)}` };
  }
  const pendentes = () => todosTemas().filter((x) => situacao(x.k).obrig);

  function concluir(k) {
    S.temas[k] = { concluidoEm: hoje, etapa: 0, proxima: somaDias(hoje, INTERVALOS[0]), historico: (S.temas[k] && S.temas[k].historico) || [] };
    marcarDia(); salvar();
  }
  function desfazerConclusao(k) { delete S.temas[k]; salvar(); }

  function registrarRevisao(k, pct, erros) {
    const e = estadoTema(k);
    const vencida = e && e.concluidoEm && e.proxima <= hoje;
    const reg = { data: hoje, tipo: vencida ? (e.etapa === 0 ? "obrigatória" : "programada") : "livre", pct: Math.round(pct * 100) };
    if (e) {
      e.historico.push(reg);
      if (vencida) {
        if (pct >= NOTA_MINIMA) { e.etapa += 1; e.proxima = somaDias(hoje, INTERVALOS[Math.min(e.etapa, INTERVALOS.length - 1)]); }
        else e.proxima = somaDias(hoje, 1);
      }
    } else {
      (S.livres = S.livres || []).push(Object.assign({ k }, reg));
    }
    S.erros[k] = erros;
    marcarDia(); salvar();
    return reg;
  }

  function registrarAtividade(k, aba) {
    const a = (S.atividades[k] = S.atividades[k] || []);
    if (!a.includes(aba)) { a.push(aba); salvar(); }
  }

  function sequencia() {
    let n = 0, d = S.diario.includes(hoje) ? hoje : somaDias(hoje, -1);
    while (S.diario.includes(d)) { n++; d = somaDias(d, -1); }
    return n;
  }

  /* ---------------------------------------------------------------- utilidades */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9%,]+/g, " ").replace(/\s*,\s*/g, ",").trim();
  const normExato = (s) => String(s).toLowerCase().replace(/\s+/g, " ").replace(/[.!?;:]+$/, "").trim();
  const embaralhar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };

  function toast(msg) {
    const el = h(`<div class="toast" role="status">${msg}</div>`);
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add("on"));
    setTimeout(() => { el.classList.remove("on"); setTimeout(() => el.remove(), 300); }, 3200);
  }
  function modal(titulo, corpo, botoes) {
    return new Promise((res) => {
      const el = h(`<div class="modal-fundo"><div class="modal" role="dialog" aria-modal="true">
        <h3>${titulo}</h3><div class="modal-corpo">${corpo}</div>
        <div class="modal-botoes">${botoes.map((b, i) => `<button class="btn ${b.cls || ""}" data-i="${i}">${b.txt}</button>`).join("")}</div>
      </div></div>`);
      el.addEventListener("click", (ev) => {
        const b = ev.target.closest("[data-i]");
        if (b) { el.remove(); res(botoes[+b.dataset.i].v); }
        else if (ev.target === el) { el.remove(); res(null); }
      });
      document.body.appendChild(el);
      el.querySelector(".btn").focus();
    });
  }

  // Lacunas: "texto {{resp|alt}} texto" -> {partes, respostas}
  function parseLacuna(txt) {
    const partes = [], resps = [];
    txt.split(/(\{\{[^}]+\}\})/).forEach((p) => {
      const m = p.match(/^\{\{(.+)\}\}$/);
      if (m) { resps.push(m[1].split("|")); partes.push({ lac: resps.length - 1 }); }
      else if (p) partes.push({ txt: p });
    });
    return { partes, resps };
  }
  function htmlLacuna(item, prefixo) {
    const { partes, resps } = parseLacuna(item.texto);
    return partes.map((p) => p.txt != null ? p.txt
      : `<input class="lac" data-lac="${p.lac}" id="${prefixo}-${p.lac}" autocomplete="off" spellcheck="false" style="width:${Math.max(6, resps[p.lac][0].length + 2)}ch" aria-label="lacuna ${p.lac + 1}">`).join("");
  }
  function conferirLacuna(raiz, item) {
    const { resps } = parseLacuna(item.texto);
    let ok = 0;
    raiz.querySelectorAll("input.lac").forEach((inp) => {
      const r = resps[+inp.dataset.lac];
      const n = item.exato ? normExato : norm; // exato: acento conta (crase, porquês)
      const certo = r.some((x) => n(x) === n(inp.value));
      inp.classList.toggle("certo", certo); inp.classList.toggle("errado", !certo);
      inp.disabled = true;
      if (certo) ok++;
      else inp.insertAdjacentHTML("afterend", `<span class="gabarito-lac">${esc(r[0])}</span>`);
    });
    return ok / resps.length;
  }

  // Lei seca: [[trecho]] -> botão que esconde/revela
  const htmlLei = (txt) => txt.replace(/\[\[(.+?)\]\]/g, (_, s) => `<button class="cloze" aria-label="revelar trecho"><span>${s}</span></button>`);

  /* ---------------------------------------------------------------- matérias */
  const slug = (s) => norm(s || "geral").replace(/[^a-z0-9]+/g, "-");
  const materiaDe = (m) => m.materia || slug(m.disciplina);
  function listaMaterias() {
    const out = (window.MATERIAS || []).map((x) => Object.assign({ previstos: [] }, x));
    MATERIAIS.forEach((m) => {
      if (!out.find((x) => x.id === materiaDe(m))) out.push({ id: materiaDe(m), nome: m.disciplina || "Geral", cor: m.cor, previstos: [] });
    });
    return out;
  }
  const acharMateria = (id) => listaMaterias().find((x) => x.id === id);
  // materiais da matéria na ordem de `previstos`; previstos ainda sem arquivo voltam como {emPreparo}
  function materiaisDe(mat) {
    const carregados = MATERIAIS.filter((m) => materiaDe(m) === mat.id);
    const ordem = mat.previstos.map((p) => carregados.find((m) => m.id === p.id) || { id: p.id, titulo: p.titulo, emPreparo: true, temas: [] });
    return ordem.concat(carregados.filter((m) => !mat.previstos.find((p) => p.id === m.id)));
  }
  const temasDe = (mat) => materiaisDe(mat).flatMap((m) => m.temas.map((t) => ({ m, t, k: chave(m, t) })));

  /* ---------------------------------------------------------------- roteador */
  function rota() {
    const partes = (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean);
    document.querySelectorAll(".topo-nav a").forEach((a) => a.classList.toggle("ativo",
      (a.dataset.rota === "painel" && (!partes.length || partes[0] === "m")) || a.dataset.rota === partes[0]));
    document.body.classList.toggle("modo-estudo", partes[0] === "estudo");
    window.scrollTo(0, 0);
    if (!partes.length) return telaPainel();
    if (partes[0] === "agenda") return telaAgenda();
    if (partes[0] === "estudo" && window.ESTUDO_TELA) { document.title = "Estudo — Estudando"; return window.ESTUDO_TELA(partes.slice(1), $app); }
    if (partes[0] === "m") { const mat = acharMateria(partes[1]); return mat ? telaMateria(mat) : telaPainel(); }
    if (partes[0] === "t") { const x = acharTema(partes[1], partes[2]); return x ? telaTema(x, partes[3] || "resumo") : telaPainel(); }
    if (partes[0] === "r") {
      if (partes[1] === "fila") return telaFila();
      const x = acharTema(partes[1], partes[2]); return x ? telaRevisao(x) : telaPainel();
    }
    telaPainel();
  }
  window.addEventListener("hashchange", rota);

  const migalhaMaterial = (m) => { const mat = acharMateria(materiaDe(m)); return `<a href="#/">Início</a> › <a href="#/m/${mat.id}">${esc(mat.nome)}</a>`; };

  /* ---------------------------------------------------------------- INÍCIO (matérias) */
  function telaPainel() {
    const pend = pendentes();
    const todos = todosTemas();
    const concl = todos.filter((x) => estadoTema(x.k)).length;
    const revs = todos.reduce((n, x) => n + ((estadoTema(x.k) || {}).historico || []).length, 0) + (S.livres || []).length;

    $app.innerHTML = `
      <section class="boas-vindas">
        <p class="data-hoje">${fmt(hoje)}${new URLSearchParams(location.search).get("hoje") ? ' <span class="chip aviso">data simulada</span>' : ""}</p>
        <h1>${pend.length ? "Primeiro, as revisões." : "Bom estudo!"}</h1>
        <div class="metricas">
          <div><b>${concl}</b><span>de ${todos.length} temas concluídos</span></div>
          <div><b>${revs}</b><span>revisões feitas</span></div>
          <div><b>${sequencia()}</b><span>${sequencia() === 1 ? "dia seguido" : "dias seguidos"}</span></div>
        </div>
      </section>

      ${pend.length ? `
      <section class="caixa-revisao">
        <div class="caixa-revisao-topo">
          <div><h2>Revisões pendentes <span class="contador">${pend.length}</span></h2>
          <p>A revisão do dia seguinte à conclusão é obrigatória. Faça-as antes de avançar em conteúdo novo.</p></div>
          ${pend.length > 1 ? `<a class="btn primario" href="#/r/fila">Revisar todas em sequência</a>` : ""}
        </div>
        <ul class="lista-pend">
          ${pend.map(({ m, t, k }) => { const s = situacao(k); return `
            <li class="${s.cod}">
              <div><span class="materia-mini">${esc(acharMateria(materiaDe(m)).nome)} · ${esc(m.titulo)}</span><b>${esc(t.titulo)}</b>
              <span class="chip ${s.cod}">${s.txt}</span>${s.primeira ? ' <span class="chip obrig">D+1 obrigatória</span>' : ""}</div>
              <a class="btn primario" href="#/r/${m.id}/${t.id}">Começar revisão</a>
            </li>`; }).join("")}
        </ul>
      </section>` : `
      <section class="caixa-ok"><span>✓</span> Nenhuma revisão pendente hoje.</section>`}

      <h2 class="titulo-pag menor">Matérias</h2>
      <div class="grade-materias">
        ${listaMaterias().map((mat) => {
          const mats = materiaisDe(mat), ts = temasDe(mat);
          const c = ts.filter((x) => estadoTema(x.k)).length;
          const p = ts.filter((x) => situacao(x.k).obrig).length;
          const prontos = mats.filter((m) => !m.emPreparo).length;
          const pct = ts.length ? Math.round((c / ts.length) * 100) : 0;
          return `
          <a class="materia-card" href="#/m/${mat.id}" style="--cor:${mat.cor || "var(--acento)"}">
            <div class="materia-card-topo">
              <h3>${esc(mat.nome)}</h3>
              <div class="anel" style="--p:${pct}"><span>${pct}%</span></div>
            </div>
            <p class="fonte">${esc(mat.descricao || "")}</p>
            <div class="materia-card-pe">
              <span>${prontos}${mats.length > prontos ? ` de ${mats.length}` : ""} ${mats.length === 1 ? "material" : "materiais"}</span>
              <span>${c}/${ts.length} temas concluídos</span>
              ${p ? `<span class="chip hoje">${p} ${p === 1 ? "revisão pendente" : "revisões pendentes"}</span>` : ""}
            </div>
          </a>`; }).join("")}
      </div>
      ${listaMaterias().length ? "" : `<p class="vazio">Nenhuma matéria carregada.</p>`}
    `;
  }

  /* ---------------------------------------------------------------- MATÉRIA (materiais → temas) */
  function telaMateria(mat) {
    const mats = materiaisDe(mat), ts = temasDe(mat);
    const c = ts.filter((x) => estadoTema(x.k)).length;
    // abre o material em andamento (ou o primeiro ainda não concluído)
    const feito = (m) => m.temas.length && m.temas.every((t) => estadoTema(chave(m, t)));
    const aberto = mats.find((m) => !m.emPreparo && !feito(m) && m.temas.some((t) => situacao(chave(m, t)).cod !== "novo"))
      || mats.find((m) => !m.emPreparo && !feito(m));

    $app.innerHTML = `
      <nav class="migalha"><a href="#/">Início</a> › <span>${esc(mat.nome)}</span></nav>
      <header class="materia-topo" style="--cor:${mat.cor || "var(--acento)"}">
        <div><span class="disciplina">Matéria</span><h1>${esc(mat.nome)}</h1><p class="fonte">${esc(mat.descricao || "")}</p></div>
        <div class="progresso-material">${anel(ts.length ? Math.round((c / ts.length) * 100) : 0)}<span class="fonte">${c}/${ts.length} temas</span></div>
      </header>
      ${mats.map((m, mi) => m.emPreparo ? `
      <section class="material em-preparo" style="--cor:${mat.cor || "var(--acento)"}">
        <div class="material-linha"><span class="num-mat">${mi + 1}</span><h2>${esc(m.titulo)}</h2><span class="chip">em preparação</span></div>
      </section>` : `
      <details class="material" style="--cor:${m.cor || mat.cor || "var(--acento)"}" ${m === aberto || mats.length === 1 ? "open" : ""}>
        <summary class="material-topo">
          <div><span class="disciplina">${esc(m.disciplina || mat.nome)} · ${m.temas.length} temas</span><h2>${esc(m.titulo)}</h2>
          <p class="fonte">${esc(m.fonte || "")}</p></div>
          <div class="progresso-material">${progressoMaterial(m)}
            <button class="btn-reset" data-reset-mat="${m.id}" title="Apagar o progresso de todo este material">↺ Resetar conteúdo</button></div>
        </summary>
        <ol class="temas">
          ${m.temas.map((t, i) => { const k = chave(m, t), s = situacao(k); return `
          <li class="tema-card ${s.cod}">
            <span class="num">${i + 1}</span>
            <div class="tema-info">
              <a class="tema-titulo" href="#/t/${m.id}/${t.id}" data-novo="${s.cod === "novo" ? 1 : ""}">${esc(t.titulo)}</a>
              <span class="tema-desc">${esc(t.resumoCurto || "")}</span>
              <span class="tema-art">${esc(t.artigos || "")}</span>
            </div>
            <div class="tema-acoes">
              <span class="chip ${s.cod}">${s.txt}</span>
              <a class="btn fantasma pequeno" href="#/r/${m.id}/${t.id}">Começar revisão</a>
              ${s.cod !== "novo" ? `<button class="btn-reset icone" data-reset="${k}" title="Resetar o progresso deste tema" aria-label="Resetar o progresso de ${esc(t.titulo)}">↺</button>` : ""}
            </div>
          </li>`; }).join("")}
        </ol>
      </details>`).join("")}
    `;

    $app.querySelectorAll("[data-reset]").forEach((b) => b.addEventListener("click", () => {
      const [mid, tid] = b.dataset.reset.split("/"), x = acharTema(mid, tid);
      confirmarReset(`“${esc(x.t.titulo)}”`, [x.k]);
    }));
    $app.querySelectorAll("[data-reset-mat]").forEach((b) => b.addEventListener("click", (ev) => {
      ev.preventDefault(); ev.stopPropagation();
      const m = MATERIAIS.find((x) => x.id === b.dataset.resetMat);
      confirmarReset(`todos os ${m.temas.length} temas de “${esc(m.titulo)}”`, m.temas.map((t) => chave(m, t)));
    }));

    // portão suave: abrir tema novo com revisão pendente pede confirmação
    $app.querySelectorAll('a.tema-titulo[data-novo="1"]').forEach((a) => a.addEventListener("click", async (ev) => {
      if (!pendentes().length) return;
      ev.preventDefault();
      const v = await modal("Revisão pendente",
        `<p>Você tem <b>${pendentes().length}</b> revisão(ões) pendente(s). A revisão do dia seguinte é obrigatória — faça antes de começar conteúdo novo.</p>`,
        [{ txt: "Fazer a revisão agora", v: "rev", cls: "primario" }, { txt: "Abrir o tema mesmo assim", v: "abrir", cls: "fantasma" }]);
      if (v === "rev") location.hash = pendentes().length > 1 ? "#/r/fila" : `#/r/${pendentes()[0].m.id}/${pendentes()[0].t.id}`;
      else if (v === "abrir") location.hash = a.getAttribute("href");
    }));
  }

  const anel = (pct) => `<div class="anel" style="--p:${pct}"><span>${pct}%</span></div>`;
  function progressoMaterial(m) {
    const tot = m.temas.length, c = m.temas.filter((t) => estadoTema(chave(m, t))).length;
    return anel(tot ? Math.round((c / tot) * 100) : 0);
  }

  /* ---------------------------------------------------------------- TEMA */
  const ABAS = [
    ["resumo", "Resumo"], ["lei", "Lei seca"], ["flash", "Flashcards"],
    ["questoes", "Questões"], ["lacunas", "Lacunas"], ["classificar", "Classificar"],
  ];

  function telaTema({ m, t, k }, aba) {
    const abas = ABAS.filter(([id]) =>
      (id === "lei" ? t.leiSeca && t.leiSeca.length : id === "flash" ? t.flashcards && t.flashcards.length
        : id === "questoes" ? t.questoes && t.questoes.length : id === "lacunas" ? t.lacunas && t.lacunas.length
          : id === "classificar" ? !!t.classificar : true))
      .map(([id, nome]) => [id, id === "lei" && m.rotuloLei ? m.rotuloLei : nome]); // ex.: Português usa "Regras"
    if (!abas.find(([id]) => id === aba)) aba = "resumo";
    registrarAtividade(k, aba);
    const s = situacao(k), e = estadoTema(k), feitas = S.atividades[k] || [];
    const idx = m.temas.indexOf(t), prox = m.temas[idx + 1], ant = m.temas[idx - 1];

    $app.innerHTML = `
      <nav class="migalha">${migalhaMaterial(m)} › <span>${esc(m.titulo)}</span></nav>
      <header class="tema-topo" style="--cor:${m.cor || "var(--acento)"}">
        <div>
          <span class="disciplina">Tema ${idx + 1} de ${m.temas.length} · ${esc(t.artigos || "")}</span>
          <h1>${esc(t.titulo)}</h1>
          <span class="chip ${s.cod}">${s.txt}</span>
        </div>
        <a class="btn fantasma" href="#/r/${m.id}/${t.id}">Começar revisão</a>
      </header>
      <div class="abas" role="tablist">
        ${abas.map(([id, nome]) => `<a role="tab" class="aba ${id === aba ? "ativa" : ""}" aria-selected="${id === aba}" href="#/t/${m.id}/${t.id}/${id}">
          ${nome}${feitas.includes(id) ? '<i class="visto" title="já visitado">✓</i>' : ""}</a>`).join("")}
      </div>
      <section class="painel-aba" id="aba"></section>
      <section class="conclusao">
        ${e ? `<div><b>Concluído em ${fmt(e.concluidoEm)}.</b> ${e.etapa === 0 ? `1ª revisão (obrigatória): <b>${fmt(e.proxima)}</b>.` : `Próxima revisão: <b>${fmt(e.proxima)}</b> (etapa ${e.etapa + 1}).`}</div>
             <button class="btn fantasma pequeno" id="btn-desfazer">Desmarcar conclusão</button>`
          : `<div><b>Terminou de estudar este tema?</b> Ao concluir hoje, a revisão de <b>${fmt(somaDias(hoje, 1))}</b> passa a ser obrigatória.
             <div class="checklist">${abas.map(([id, nome]) => `<span class="${feitas.includes(id) ? "ok" : ""}">${feitas.includes(id) ? "✓" : "○"} ${nome}</span>`).join("")}</div></div>
             <button class="btn primario" id="btn-concluir">Marcar como concluído hoje</button>`}
      </section>
      <nav class="anterior-proximo">
        ${ant ? `<a href="#/t/${m.id}/${ant.id}">← ${esc(ant.titulo)}</a>` : "<span></span>"}
        ${prox ? `<a href="#/t/${m.id}/${prox.id}">${esc(prox.titulo)} →</a>` : "<span></span>"}
      </nav>`;

    const alvo = $app.querySelector("#aba");
    ({ resumo: abaResumo, lei: abaLei, flash: abaFlash, questoes: abaQuestoes, lacunas: abaLacunas, classificar: abaClassificar })[aba](alvo, t, k);

    const bc = $app.querySelector("#btn-concluir");
    if (bc) bc.onclick = async () => {
      const faltam = abas.filter(([id]) => !feitas.includes(id));
      if (faltam.length) {
        const v = await modal("Concluir mesmo assim?",
          `<p>Você ainda não abriu: <b>${faltam.map((x) => x[1]).join(", ")}</b>.</p><p>O estudo ativo (questões, lacunas, flashcards) é o que fixa o conteúdo.</p>`,
          [{ txt: "Concluir hoje", v: true, cls: "primario" }, { txt: "Voltar a estudar", v: false, cls: "fantasma" }]);
        if (!v) return;
      }
      concluir(k);
      toast(`Tema concluído! Revisão obrigatória: <b>${fmt(somaDias(hoje, 1))}</b>.`);
      rota();
    };
    const bd = $app.querySelector("#btn-desfazer");
    if (bd) bd.onclick = async () => {
      const v = await modal("Desmarcar conclusão?", "<p>A agenda de revisões deste tema será apagada.</p>",
        [{ txt: "Desmarcar", v: true, cls: "perigo" }, { txt: "Cancelar", v: false, cls: "fantasma" }]);
      if (v) { desfazerConclusao(k); rota(); }
    };
  }

  function abaResumo(el, t) {
    el.innerHTML = `
      <div class="resumo-grade">
        ${t.resumo.map((b) => `<article class="bloco"><h3>${b.titulo}</h3><ul>${b.itens.map((i) => `<li>${i}</li>`).join("")}</ul></article>`).join("")}
      </div>
      ${t.pegadinhas && t.pegadinhas.length ? `<article class="pegadinhas"><h3>⚠ Pegadinhas de prova</h3><ul>${t.pegadinhas.map((p) => `<li>${p}</li>`).join("")}</ul></article>` : ""}`;
  }

  function abaLei(el, t) {
    el.innerHTML = `
      <div class="barra-acao">
        <p>Tente lembrar cada trecho escondido antes de clicar. Clique para revelar.</p>
        <div><button class="btn fantasma pequeno" id="rev-todos">Revelar tudo</button>
        <button class="btn fantasma pequeno" id="esc-todos">Esconder tudo</button></div>
      </div>
      ${t.leiSeca.map((l) => `<blockquote class="lei"><cite>${esc(l.ref)}</cite><p>${htmlLei(l.texto)}</p></blockquote>`).join("")}`;
    el.addEventListener("click", (ev) => { const c = ev.target.closest(".cloze"); if (c) c.classList.toggle("aberto"); });
    el.querySelector("#rev-todos").onclick = () => el.querySelectorAll(".cloze").forEach((c) => c.classList.add("aberto"));
    el.querySelector("#esc-todos").onclick = () => el.querySelectorAll(".cloze").forEach((c) => c.classList.remove("aberto"));
  }

  function abaFlash(el, t) {
    let fila = embaralhar(t.flashcards.map((c, i) => i)), acertos = 0, total = t.flashcards.length, virado = false;
    const tentativas = {};
    function desenhar() {
      if (!fila.length) {
        el.innerHTML = `<div class="fim-deck"><h3>Baralho concluído 🎉</h3><p>${acertos} de ${total} de primeira.</p>
          <button class="btn primario" id="denovo">Embaralhar de novo</button></div>`;
        el.querySelector("#denovo").onclick = () => { fila = embaralhar(t.flashcards.map((c, i) => i)); acertos = 0; Object.keys(tentativas).forEach((x) => delete tentativas[x]); desenhar(); };
        return;
      }
      const c = t.flashcards[fila[0]]; virado = false;
      el.innerHTML = `
        <div class="deck-topo"><span>${total - fila.length} / ${total} dominados</span><div class="barra"><i style="width:${((total - fila.length) / total) * 100}%"></i></div></div>
        <button class="flashcard" id="fc" aria-live="polite">
          <div class="face frente"><span class="rotulo">Pergunta</span><p>${c.f}</p><small>clique ou espaço para virar</small></div>
          <div class="face verso"><span class="rotulo">Resposta</span><p>${c.v}</p></div>
        </button>
        <div class="auto-aval" hidden>
          <button class="btn errei" data-a="0">Errei <kbd>1</kbd></button>
          <button class="btn quase" data-a="1">Quase <kbd>2</kbd></button>
          <button class="btn acertei" data-a="2">Acertei <kbd>3</kbd></button>
        </div>`;
      el.querySelector("#fc").onclick = virar;
      el.querySelectorAll("[data-a]").forEach((b) => (b.onclick = () => avaliar(+b.dataset.a)));
    }
    function virar() { virado = !virado; el.querySelector("#fc").classList.toggle("virado", virado); if (virado) el.querySelector(".auto-aval").hidden = false; }
    function avaliar(a) {
      const i = fila.shift();
      tentativas[i] = (tentativas[i] || 0) + 1;
      if (a === 2) { if (tentativas[i] === 1) acertos++; }
      else fila.splice(a === 0 ? Math.min(2, fila.length) : fila.length, 0, i); // errou volta logo; quase vai pro fim
      desenhar();
    }
    const tecla = (ev) => {
      if (!document.body.contains(el) || !el.querySelector("#fc")) return document.removeEventListener("keydown", tecla);
      if (ev.target.matches("input,textarea")) return;
      if (ev.code === "Space") { ev.preventDefault(); virar(); }
      if (virado && ["1", "2", "3"].includes(ev.key)) avaliar(+ev.key - 1);
    };
    document.addEventListener("keydown", tecla);
    desenhar();
  }

  function htmlQuestao(q, n) {
    return `<article class="questao" data-n="${n}">
      <header><span class="qnum">${n + 1}</span>${q.fonte ? `<span class="fonte-q">${esc(q.fonte)}</span>` : `<span class="fonte-q autoral">Questão autoral</span>`}</header>
      <p class="enunciado">${q.enunciado}</p>
      ${q.tipo === "ce"
        ? `<div class="ce"><button class="btn opc" data-r="1">Certo</button><button class="btn opc" data-r="0">Errado</button></div>`
        : `<ol class="opcoes" type="A">${q.opcoes.map((o, i) => `<li><button class="opc" data-r="${i}"><b>${"ABCDE"[i]}</b> ${o}</button></li>`).join("")}</ol>`}
      <div class="feedback" hidden></div>
    </article>`;
  }
  function responder(art, q, r) {
    const certo = q.tipo === "ce" ? (r === 1) === q.resposta : r === q.correta;
    art.querySelectorAll(".opc").forEach((b) => {
      b.disabled = true;
      const v = +b.dataset.r;
      const ehCorreta = q.tipo === "ce" ? (v === 1) === q.resposta : v === q.correta;
      if (ehCorreta) b.classList.add("correta");
      if (v === r && !certo) b.classList.add("marcada-errada");
    });
    const fb = art.querySelector(".feedback");
    fb.hidden = false;
    fb.className = `feedback ${certo ? "ok" : "nok"}`;
    fb.innerHTML = `<b>${certo ? "Acertou!" : "Errou."}</b> Gabarito: ${q.tipo === "ce" ? (q.resposta ? "Certo" : "Errado") : "ABCDE"[q.correta]}. ${q.comentario || ""}`;
    return certo;
  }

  function abaQuestoes(el, t) {
    let feitas = 0, certas = 0;
    const total = t.questoes.length;
    el.innerHTML = `<div class="placar" id="placar"></div>${t.questoes.map(htmlQuestao).join("")}
      <div class="centro"><button class="btn fantasma" id="refazer">Refazer questões</button></div>`;
    const placar = () => (el.querySelector("#placar").innerHTML = `Respondidas <b>${feitas}/${total}</b> · Acertos <b>${certas}</b>${feitas ? ` (${Math.round((certas / feitas) * 100)}%)` : ""}`);
    placar();
    el.querySelectorAll(".questao").forEach((art) => {
      const q = t.questoes[+art.dataset.n];
      art.addEventListener("click", (ev) => {
        const b = ev.target.closest(".opc"); if (!b || b.disabled) return;
        feitas++; if (responder(art, q, +b.dataset.r)) certas++; placar();
      });
    });
    el.querySelector("#refazer").onclick = () => abaQuestoes(el, t);
  }

  function abaLacunas(el, t) {
    el.innerHTML = `<p class="dica">Digite a palavra que falta. Maiúsculas não importam; acentos só contam nas frases marcadas com <b>acento conta</b>.</p>
      ${t.lacunas.map((l, i) => `<div class="lacuna" data-i="${i}"><p>${htmlLacuna(l, `l${i}`)}${l.exato ? ' <span class="chip aviso">acento conta</span>' : ""}</p></div>`).join("")}
      <div class="centro"><button class="btn primario" id="conferir">Conferir</button> <button class="btn fantasma" id="limpar">Limpar</button></div>
      <p class="resultado" id="res"></p>`;
    el.querySelector("#conferir").onclick = () => {
      let soma = 0, n = 0;
      el.querySelectorAll(".lacuna").forEach((d) => { if (d.querySelector("input:disabled")) return; soma += conferirLacuna(d, t.lacunas[+d.dataset.i]); n++; });
      if (n) el.querySelector("#res").textContent = `Aproveitamento: ${Math.round((soma / n) * 100)}%`;
    };
    el.querySelector("#limpar").onclick = () => abaLacunas(el, t);
    el.addEventListener("keydown", (ev) => { if (ev.key === "Enter" && ev.target.matches("input.lac")) el.querySelector("#conferir").click(); });
  }

  function htmlClassificar(c) {
    return `<p class="dica">${esc(c.pergunta)}</p>
      <ul class="classif">${c.itens.map((it, i) => `
        <li data-i="${i}"><span class="item-cls">${esc(it.t)}</span>
          <span class="grupos">${c.grupos.map((g, j) => `<button class="grp" data-g="${j}">${esc(g)}</button>`).join("")}</span></li>`).join("")}
      </ul>`;
  }
  function ligarClassificar(raiz) {
    raiz.addEventListener("click", (ev) => {
      const b = ev.target.closest(".grp"); if (!b || b.disabled) return;
      b.parentElement.querySelectorAll(".grp").forEach((x) => x.classList.toggle("sel", x === b));
    });
  }
  function conferirClassificar(raiz, c) {
    let ok = 0;
    raiz.querySelectorAll(".classif li").forEach((li) => {
      const it = c.itens[+li.dataset.i], sel = li.querySelector(".grp.sel");
      const certo = sel && +sel.dataset.g === it.g;
      if (certo) ok++;
      li.classList.add(certo ? "certo" : "errado");
      li.querySelectorAll(".grp").forEach((x) => { x.disabled = true; if (+x.dataset.g === it.g) x.classList.add("correta"); });
    });
    return ok / c.itens.length;
  }

  function abaClassificar(el, t) {
    const c = Object.assign({}, t.classificar, { itens: embaralhar(t.classificar.itens) });
    el.innerHTML = `${htmlClassificar(c)}
      <div class="centro"><button class="btn primario" id="conf">Conferir</button> <button class="btn fantasma" id="denovo">Embaralhar de novo</button></div>
      <p class="resultado" id="res"></p>`;
    ligarClassificar(el);
    el.querySelector("#conf").onclick = (ev) => {
      ev.target.disabled = true;
      el.querySelector("#res").textContent = `Acertos: ${Math.round(conferirClassificar(el, c) * 100)}%`;
    };
    el.querySelector("#denovo").onclick = () => abaClassificar(el, t);
  }

  /* ---------------------------------------------------------------- REVISÃO */
  function montarRevisao(t, k) {
    const itens = [];
    (t.flashcards || []).forEach((c, i) => itens.push({ id: `fc${i}`, tipo: "fc", c }));
    (t.questoes || []).forEach((q, i) => itens.push({ id: `q${i}`, tipo: "q", q }));
    (t.lacunas || []).forEach((l, i) => itens.push({ id: `l${i}`, tipo: "lac", l }));
    const erros = new Set(S.erros[k] || []);
    // prioriza o que errou na última vez; depois completa misturando tipos
    const primeiro = embaralhar(itens.filter((x) => erros.has(x.id)));
    const resto = embaralhar(itens.filter((x) => !erros.has(x.id)));
    const limite = { fc: 6, q: 6, lac: 3 }, cont = { fc: 0, q: 0, lac: 0 };
    const escolhidos = [];
    [...primeiro, ...resto].forEach((x) => { if (cont[x.tipo] < limite[x.tipo]) { cont[x.tipo]++; escolhidos.push(x); } });
    const final = embaralhar(escolhidos);
    if (t.classificar) final.push({ id: "cls", tipo: "cls", c: t.classificar });
    return final;
  }

  function telaRevisao({ m, t, k }, aoTerminar) {
    const e = estadoTema(k);
    const vencida = e && e.proxima <= hoje;
    const tipo = !e ? "Revisão livre (tema ainda não concluído)" : vencida ? (e.etapa === 0 ? "1ª revisão — obrigatória (D+1)" : `Revisão programada · etapa ${e.etapa + 1}`) : "Revisão livre (não altera a agenda)";
    const itens = montarRevisao(t, k);
    let pos = 0, soma = 0;
    const erros = [];

    $app.innerHTML = `
      <nav class="migalha">${migalhaMaterial(m)} › <a href="#/t/${m.id}/${t.id}">${esc(t.titulo)}</a> › Revisão</nav>
      <section class="revisao" style="--cor:${m.cor || "var(--acento)"}">
        <header class="rev-topo">
          <div><span class="disciplina">${tipo}</span><h1>${esc(t.titulo)}</h1></div>
          <div class="rev-prog"><span id="rp">1 / ${itens.length}</span><div class="barra"><i id="rb"></i></div></div>
        </header>
        <div id="palco"></div>
      </section>`;
    const palco = $app.querySelector("#palco");

    function avancar(nota, idErro) {
      soma += nota; if (nota < 1) erros.push(idErro);
      pos++;
      if (pos >= itens.length) return fim();
      mostrar();
    }
    function botaoProxima(nota, id) {
      const b = h(`<div class="centro"><button class="btn primario" id="prox">${pos + 1 < itens.length ? "Próxima →" : "Ver resultado"}</button></div>`);
      palco.appendChild(b);
      const btn = b.querySelector("button"); btn.focus();
      btn.onclick = () => avancar(nota, id);
    }
    function mostrar() {
      $app.querySelector("#rp").textContent = `${pos + 1} / ${itens.length}`;
      $app.querySelector("#rb").style.width = `${(pos / itens.length) * 100}%`;
      const it = itens[pos];
      if (it.tipo === "fc") {
        palco.innerHTML = `<div class="rev-card"><span class="rotulo">Lembre-se</span><p class="pergunta">${it.c.f}</p>
          <div class="resposta" hidden>${it.c.v}</div>
          <div class="centro" id="acoes"><button class="btn primario" id="mostrar">Mostrar resposta</button></div></div>`;
        palco.querySelector("#mostrar").onclick = () => {
          palco.querySelector(".resposta").hidden = false;
          palco.querySelector("#acoes").innerHTML = `<p class="dica">Você lembrou?</p>
            <button class="btn errei" data-a="0">Não lembrei</button> <button class="btn quase" data-a="0.5">Lembrei em parte</button> <button class="btn acertei" data-a="1">Lembrei</button>`;
          palco.querySelectorAll("[data-a]").forEach((b) => (b.onclick = () => avancar(+b.dataset.a, it.id)));
        };
        palco.querySelector("#mostrar").focus();
      } else if (it.tipo === "q") {
        palco.innerHTML = htmlQuestao(it.q, pos).replace('<span class="qnum">' + (pos + 1) + "</span>", "");
        const art = palco.querySelector(".questao");
        art.addEventListener("click", (ev) => {
          const b = ev.target.closest(".opc"); if (!b || b.disabled) return;
          const ok = responder(art, it.q, +b.dataset.r);
          botaoProxima(ok ? 1 : 0, it.id);
        });
      } else if (it.tipo === "lac") {
        palco.innerHTML = `<div class="rev-card"><span class="rotulo">Complete</span><div class="lacuna"><p>${htmlLacuna(it.l, "rl")}${it.l.exato ? ' <span class="chip aviso">acento conta</span>' : ""}</p></div>
          <div class="centro"><button class="btn primario" id="conf">Conferir</button></div></div>`;
        const first = palco.querySelector("input"); if (first) first.focus();
        const conf = () => {
          const nota = conferirLacuna(palco.querySelector(".lacuna"), it.l);
          palco.querySelector("#conf").remove();
          botaoProxima(nota === 1 ? 1 : nota >= 0.5 ? 0.5 : 0, it.id);
        };
        palco.querySelector("#conf").onclick = conf;
        palco.addEventListener("keydown", (ev) => { if (ev.key === "Enter" && ev.target.matches("input.lac") && palco.querySelector("#conf")) conf(); });
      } else {
        const c = Object.assign({}, it.c, { itens: embaralhar(it.c.itens) });
        palco.innerHTML = `<div class="rev-card"><span class="rotulo">Classifique</span>${htmlClassificar(c)}
          <div class="centro"><button class="btn primario" id="conf">Conferir</button></div></div>`;
        ligarClassificar(palco);
        palco.querySelector("#conf").onclick = (ev) => {
          ev.target.remove();
          const nota = conferirClassificar(palco, c);
          botaoProxima(nota, it.id);
        };
      }
    }
    function fim() {
      const pct = soma / itens.length;
      const reg = registrarRevisao(k, pct, erros.filter((x) => x !== "cls"));
      const e2 = estadoTema(k);
      $app.querySelector("#rb").style.width = "100%";
      const msgAgenda = reg.tipo === "livre"
        ? (e2 ? `Revisão livre registrada. A agenda continua: próxima em <b>${fmt(e2.proxima)}</b>.` : `Revisão livre registrada. Conclua o tema para entrar na agenda de revisões.`)
        : pct >= NOTA_MINIMA
          ? `Revisão cumprida! Próxima em <b>${fmt(e2.proxima)}</b> (${relativo(e2.proxima)}).`
          : `Abaixo de ${NOTA_MINIMA * 100}% — a revisão volta <b>amanhã</b> (${fmt(e2.proxima)}). Releia o resumo e as pegadinhas.`;
      palco.innerHTML = `<div class="resultado-final ${pct >= NOTA_MINIMA ? "bom" : "ruim"}">
        <div class="anel grande" style="--p:${Math.round(pct * 100)}"><span>${Math.round(pct * 100)}%</span></div>
        <p>${msgAgenda}</p>
        ${erros.length ? `<details open><summary>Itens para reforçar (${erros.length})</summary><ul class="erros">${erros.map((id) => itemTexto(t, id)).join("")}</ul></details>` : "<p>Sem erros. 👏</p>"}
        <div class="centro">
          ${aoTerminar ? `<button class="btn primario" id="seguir">Próxima revisão da fila →</button>` : `<a class="btn primario" href="#/">Voltar ao início</a>`}
          <a class="btn fantasma" href="#/t/${m.id}/${t.id}">Abrir o tema</a>
        </div></div>`;
      if (aoTerminar) palco.querySelector("#seguir").onclick = aoTerminar;
    }
    mostrar();
  }

  function itemTexto(t, id) {
    const n = +id.slice(id.match(/^[a-z]+/)[0].length);
    if (id.startsWith("fc")) { const c = t.flashcards[n]; return `<li><b>${c.f}</b><br>${c.v}</li>`; }
    if (id.startsWith("q")) { const q = t.questoes[n]; return `<li><b>${q.enunciado}</b><br>${q.comentario || ""}</li>`; }
    if (id.startsWith("l")) { const l = t.lacunas[n]; return `<li>${l.texto.replace(/\{\{([^}|]+)[^}]*\}\}/g, "<mark>$1</mark>")}</li>`; }
    return "";
  }

  function telaFila() {
    const fila = pendentes();
    if (!fila.length) { toast("Nenhuma revisão pendente."); location.hash = "#/"; return; }
    const prox = () => { location.hash = "#/r/fila"; rota(); };
    telaRevisao(fila[0], fila.length > 1 ? prox : null);
  }

  /* ---------------------------------------------------------------- AGENDA */
  function telaAgenda() {
    const lista = todosTemas().filter((x) => estadoTema(x.k)).map((x) => Object.assign({ e: estadoTema(x.k) }, x))
      .sort((a, b) => a.e.proxima.localeCompare(b.e.proxima));
    const porDia = {};
    lista.forEach((x) => { const d = x.e.proxima < hoje ? "atrasadas" : x.e.proxima; (porDia[d] = porDia[d] || []).push(x); });
    const hist = [];
    todosTemas().forEach((x) => ((estadoTema(x.k) || {}).historico || []).forEach((r) => hist.push(Object.assign({ t: x.t }, r))));
    (S.livres || []).forEach((r) => { const [mid, tid] = r.k.split("/"); const x = acharTema(mid, tid); if (x) hist.push(Object.assign({ t: x.t }, r)); });
    hist.sort((a, b) => b.data.localeCompare(a.data));

    // mini calendário das próximas 5 semanas
    const ini = somaDias(hoje, -parse(hoje).getDay());
    const dias = Array.from({ length: 35 }, (_, i) => somaDias(ini, i));
    const qtd = (d) => lista.filter((x) => x.e.proxima === d || (d === hoje && x.e.proxima < hoje)).length;

    $app.innerHTML = `
      <h1 class="titulo-pag">Agenda de revisões</h1>
      <p class="dica">Regra: concluiu hoje → revisão <b>obrigatória amanhã</b>. Depois, se acertar ≥ 60%: +7, +15, +30 e +60 dias. Abaixo de 60%, repete no dia seguinte.</p>
      <div class="calendario">
        ${DIAS.map((d) => `<span class="dsem">${d}</span>`).join("")}
        ${dias.map((d) => { const n = qtd(d); return `<span class="dia ${d === hoje ? "hoje" : ""} ${d < hoje ? "passado" : ""} ${S.diario.includes(d) ? "estudou" : ""}">
          <i>${parse(d).getDate()}</i>${n ? `<b>${n}</b>` : ""}</span>`; }).join("")}
      </div>
      <div class="legenda"><span><b class="l-rev">n</b> revisões no dia</span><span><i class="l-est"></i> dia com estudo</span></div>

      <section class="agenda-lista">
        ${Object.keys(porDia).length ? Object.entries(porDia).map(([d, xs]) => `
          <div class="agenda-dia ${d === "atrasadas" ? "atrasada" : d === hoje ? "hoje" : ""}">
            <h3>${d === "atrasadas" ? "Atrasadas" : `${fmt(d)} · ${relativo(d)}`}</h3>
            <ul>${xs.map((x) => `<li><span>${esc(x.t.titulo)} <small>${x.e.etapa === 0 ? "1ª revisão (obrigatória)" : `etapa ${x.e.etapa + 1}`}</small></span>
              <a class="btn fantasma pequeno" href="#/r/${x.m.id}/${x.t.id}">Começar revisão</a></li>`).join("")}</ul>
          </div>`).join("") : `<p class="vazio">Nenhum tema concluído ainda. Estude um tema e marque como concluído para criar a agenda.</p>`}
      </section>

      <h2 class="titulo-pag menor">Histórico</h2>
      ${hist.length ? `<table class="historico"><thead><tr><th>Data</th><th>Tema</th><th>Tipo</th><th>Acerto</th></tr></thead><tbody>
        ${hist.map((r) => `<tr><td>${fmt(r.data)}</td><td>${esc(r.t.titulo)}</td><td>${r.tipo}</td><td><span class="nota ${r.pct >= 60 ? "boa" : "baixa"}">${r.pct}%</span></td></tr>`).join("")}
      </tbody></table>` : `<p class="vazio">Sem revisões registradas.</p>`}`;
  }

  /* ---------------------------------------------------------------- rodapé / tema visual */
  document.getElementById("btn-exportar").onclick = () => {
    const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `estudando-backup-${hoje}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  document.getElementById("inp-importar").onchange = async (ev) => {
    const f = ev.target.files[0]; if (!f) return;
    try {
      const dados = JSON.parse(await f.text());
      if (!dados || typeof dados.temas !== "object") throw new Error();
      const v = await modal("Importar backup?", "<p>O progresso atual deste navegador será substituído.</p>",
        [{ txt: "Importar", v: true, cls: "primario" }, { txt: "Cancelar", v: false, cls: "fantasma" }]);
      if (v) { S = normalizar(dados); salvar(); rota(); toast("Backup importado."); }
    } catch { toast("Arquivo inválido."); }
    ev.target.value = "";
  };
  const aplicarTema = (t) => { document.documentElement.dataset.tema = t; localStorage.setItem("estudando.visual", t); };
  aplicarTema(localStorage.getItem("estudando.visual") || (matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro"));
  document.getElementById("btn-tema").onclick = () => aplicarTema(document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro");

  carregarArquivo().then(() => { indicarSalvo(); rota(); });
})();
