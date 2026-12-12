// Servidor local do Estudando (só localhost).
// - Serve os arquivos do site.
// - GET/PUT /api/progresso lê e grava o progresso em progresso/progresso.json (pasta do projeto).
//   A cada gravação a versão anterior fica em progresso/progresso.anterior.json.
// Uso: node servidor.js [porta]   (padrão 5197)
const http = require("http"), fs = require("fs"), path = require("path");
const raiz = __dirname, porta = +process.argv[2] || 5197;
const pastaProg = path.join(raiz, "progresso");
const arqProg = path.join(pastaProg, "progresso.json");
const arqAnt = path.join(pastaProg, "progresso.anterior.json");
const tipos = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".md": "text/plain; charset=utf-8" };

function api(req, res) {
  if (req.method === "GET") {
    return fs.readFile(arqProg, "utf8", (e, d) => {
      if (e) { res.writeHead(200, { "Content-Type": tipos[".json"], "Cache-Control": "no-store" }); return res.end("null"); }
      res.writeHead(200, { "Content-Type": tipos[".json"], "Cache-Control": "no-store" }); res.end(d);
    });
  }
  if (req.method === "PUT") {
    let corpo = "", tam = 0;
    req.setEncoding("utf8");
    req.on("data", (c) => { tam += c.length; if (tam > 10e6) req.destroy(); else corpo += c; });
    req.on("end", () => {
      let dados;
      try { dados = JSON.parse(corpo); if (!dados || typeof dados.temas !== "object") throw 0; }
      catch { res.writeHead(400); return res.end("json inválido"); }
      try {
        fs.mkdirSync(pastaProg, { recursive: true });
        if (fs.existsSync(arqProg)) fs.copyFileSync(arqProg, arqAnt);
        const tmp = arqProg + ".tmp";
        fs.writeFileSync(tmp, JSON.stringify(dados, null, 2), "utf8");
        fs.renameSync(tmp, arqProg);
        res.writeHead(204); res.end();
      } catch (e) { res.writeHead(500); res.end(String(e.message)); }
    });
    return;
  }
  res.writeHead(405); res.end();
}

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split("?")[0]);
  if (url === "/api/progresso") return api(req, res);
  const rel = url.replace(/^\/+/, "") || "index.html";
  const arq = path.resolve(raiz, rel);
  if (!arq.startsWith(raiz + path.sep) && arq !== raiz) { res.writeHead(403); return res.end(); }
  fs.readFile(arq, (e, d) => {
    if (e) { res.writeHead(404); return res.end("404"); }
    res.writeHead(200, { "Content-Type": tipos[path.extname(arq)] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(d);
  });
}).listen(porta, "127.0.0.1", () => console.log(`Estudando em http://localhost:${porta}  (progresso salvo em ${arqProg})`));
