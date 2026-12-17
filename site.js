// Un-Souls — site. Busca a versão mais nova direto nas "Releases" do GitHub,
// então o site nunca precisa ser editado à mão quando sai versão nova.
(function () {
  "use strict";

  var cfg = window.UNSOULS || {};
  var repo = cfg.repo || "";
  // Nomes fixos dos arquivos em toda versão: o link ".../latest/download/<nome>" sempre aponta para a mais nova.
  var FILES = { apk: "UnSouls.apk", instalador: "UnSouls_Instalador_PC.exe", zip: "UnSouls_PC.zip" };

  function $(sel) { return document.querySelectorAll(sel); }
  function each(sel, fn) { Array.prototype.forEach.call($(sel), fn); }

  function megas(bytes) { return (bytes / 1048576).toFixed(0) + " MB"; }
  function dataBR(iso) {
    return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
  }

  function setLink(kind, url) {
    each('[data-download="' + kind + '"]', function (a) { a.href = url; });
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function inline(s) {
    return escapeHtml(s)
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/(^|[\s(])\*([^*]+)\*/g, "$1<em>$2</em>");
  }
  // Markdown simples das notas (títulos, listas, negrito e código).
  function renderNotes(md) {
    var html = [], inList = false, para = [];
    function flushPara() { if (para.length) { html.push("<p>" + inline(para.join(" ")) + "</p>"); para = []; } }
    function closeList() { if (inList) { html.push("</ul>"); inList = false; } }
    md.replace(/\r/g, "").split("\n").forEach(function (line) {
      var t = line.trim();
      var m;
      if (!t || /^-{3,}$/.test(t)) { flushPara(); closeList(); return; }
      if ((m = t.match(/^#{1,6}\s+(.*)$/))) { flushPara(); closeList(); html.push("<h4>" + inline(m[1]) + "</h4>"); return; }
      if ((m = t.match(/^[-*]\s+(.*)$/))) {
        flushPara();
        if (!inList) { html.push("<ul>"); inList = true; }
        html.push("<li>" + inline(m[1]) + "</li>");
        return;
      }
      closeList();
      para.push(t);
    });
    flushPara(); closeList();
    return html.join("");
  }

  function showReleases(list) {
    var box = document.getElementById("novidades-lista");
    var releases = list.filter(function (r) { return !r.draft; });
    if (!releases.length) {
      box.innerHTML = '<p class="carregando">Nenhuma versão publicada ainda.</p>';
      return;
    }
    var latest = releases[0];
    var assets = {};
    latest.assets.forEach(function (a) { assets[a.name] = a; });

    Object.keys(FILES).forEach(function (kind) {
      var a = assets[FILES[kind]];
      if (!a) return;
      setLink(kind, a.browser_download_url);
      each('[data-info="' + kind + '"]', function (el) { el.textContent = "(" + megas(a.size) + ")"; });
      each('[data-info-full="' + kind + '"]', function (el) {
        el.textContent = a.name + " · " + megas(a.size) + " · versão " + latest.name.replace(/^Un-Souls\s*/, "");
      });
    });
    each('.capa-botoes [data-info="apk"]', function (el) { el.textContent = "APK · " + (assets[FILES.apk] ? megas(assets[FILES.apk].size) : ""); });
    each('.capa-botoes [data-info="instalador"]', function (el) { el.textContent = "Windows · " + (assets[FILES.instalador] ? megas(assets[FILES.instalador].size) : ""); });
    // Sem instalador nesta versão? O botão de PC baixa o .zip.
    if (!assets[FILES.instalador] && assets[FILES.zip]) setLink("instalador", assets[FILES.zip].browser_download_url);

    var versionText = latest.name + " · " + dataBR(latest.published_at);
    document.getElementById("capa-versao").textContent = "Versão atual: " + versionText;
    document.getElementById("baixar-versao").textContent =
      "Versão atual: " + versionText + ". Depois de instalado, o jogo se atualiza sozinho.";

    box.innerHTML = "";
    releases.forEach(function (r, i) {
      var art = document.createElement("article");
      art.className = "versao";
      art.innerHTML =
        '<div class="versao-cabeca"><h3>' + escapeHtml(r.name || r.tag_name) +
        (i === 0 ? '<span class="versao-selo">ATUAL</span>' : "") +
        '</h3><span class="versao-data">' + dataBR(r.published_at) + "</span></div>" +
        '<div class="versao-notas">' + renderNotes(r.body || "Sem notas.") + "</div>";
      box.appendChild(art);
      var notes = art.querySelector(".versao-notas");
      if (notes.scrollHeight > 320) {
        notes.classList.add("recolhida");
        var btn = document.createElement("button");
        btn.className = "versao-mais";
        btn.textContent = "Ver tudo";
        btn.onclick = function () {
          var closed = notes.classList.toggle("recolhida");
          btn.textContent = closed ? "Ver tudo" : "Mostrar menos";
        };
        art.appendChild(btn);
      }
    });
  }

  if (!repo) {
    document.getElementById("novidades-lista").innerHTML =
      '<p class="carregando">Os downloads aparecem aqui quando a primeira versão for publicada.</p>';
    return;
  }

  // Mesmo se a busca abaixo falhar, estes links já baixam a versão mais nova.
  Object.keys(FILES).forEach(function (kind) {
    setLink(kind, "https://github.com/" + repo + "/releases/latest/download/" + FILES[kind]);
  });

  fetch("https://api.github.com/repos/" + repo + "/releases?per_page=8", { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(showReleases)
    .catch(function () {
      document.getElementById("novidades-lista").innerHTML =
        '<p class="carregando">Não deu para carregar as novidades agora. Os botões de download continuam funcionando.</p>';
    });
})();
