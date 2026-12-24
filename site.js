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
      .replace(/\[BUFF\]/g, '<span class="tag tag-buff">BUFF</span>')
      .replace(/\[NERF\]/g, '<span class="tag tag-nerf">NERF</span>')
      .replace(/\[AJUSTE\]/g, '<span class="tag tag-ajuste">AJUSTE</span>')
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/(^|[\s(])\*([^*]+)\*/g, "$1<em>$2</em>")
      .replace(/(^|[\s(])_([^_]+)_/g, "$1<em>$2</em>");
  }
  // Markdown simples das notas (títulos, listas, negrito, código e selos [BUFF]/[NERF]/[AJUSTE]).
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

  function addCollapseIfTall(art) {
    var notes = art.querySelector(".versao-notas");
    if (notes && notes.scrollHeight > 320) {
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
  }

  function showReleases(list) {
    var box = document.getElementById("novidades-lista");
    var releases = list.filter(function (r) { return !r.draft && r.tag_name !== "atualizacao"; });
    if (!releases.length) {
      box.innerHTML = '<p class="carregando">Nenhuma versão publicada ainda.</p>';
      return;
    }
    // A mais nova pode ser só atualização automática (sem APK): os botões usam a última que tem arquivos.
    var latest = releases.filter(function (r) { return r.assets.length; })[0] || releases[0];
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

    var versionText = releases[0].name + " · " + dataBR(releases[0].published_at);
    document.getElementById("capa-versao").textContent = "Versão atual: " + versionText;
    document.getElementById("baixar-versao").textContent =
      "Versão atual: " + versionText + ". Depois de instalado, o jogo se atualiza sozinho.";

    function buildReleaseCard(r, isCurrent) {
      var body = r.body || "Sem notas.";
      var hasBalance = /balance\s*patch|\[BUFF\]|\[NERF\]|\[AJUSTE\]/i.test(body);
      var art = document.createElement("article");
      art.className = "versao";
      art.innerHTML =
        '<div class="versao-cabeca"><h3>' + escapeHtml(r.name || r.tag_name) +
        (isCurrent ? '<span class="versao-selo">ATUAL</span>' : "") +
        (hasBalance ? '<span class="versao-selo versao-selo-balance">BALANCE</span>' : "") +
        '</h3><span class="versao-data">' + dataBR(r.published_at) + "</span></div>" +
        '<div class="versao-notas">' + renderNotes(body) + "</div>";
      return art;
    }

    // Aba principal: limita às 2 últimas atualizações para manter a página enxuta.
    box.innerHTML = "";
    releases.slice(0, 2).forEach(function (r, i) {
      var art = buildReleaseCard(r, i === 0);
      box.appendChild(art);
      addCollapseIfTall(art);
    });

    // Aba Histórico: lista todas as atualizações passadas (a partir da 3ª ou todas se <= 2).
    var histBox = document.getElementById("historico-lista");
    if (histBox) {
      var past = releases.slice(2);
      if (!past.length) {
        histBox.innerHTML = '<p class="carregando">Todas as versões publicadas já estão visíveis em Notas de Atualização.</p>';
      } else {
        histBox.innerHTML = "";
        past.forEach(function (r) {
          var art = buildReleaseCard(r, false);
          histBox.appendChild(art);
          addCollapseIfTall(art);
        });
      }
    }
  }

  function showBalance(md) {
    var box = document.getElementById("balance-lista");
    if (!box) return;
    var entries = [];
    var current = null;
    md.replace(/\r/g, "").split("\n").forEach(function (line) {
      var m = line.match(/^##\s+(.*)$/);
      if (m) {
        current = { title: m[1].trim(), date: "", lines: [] };
        entries.push(current);
        return;
      }
      if (!current) return;
      var dm = !current.date && current.lines.length === 0 && line.trim().match(/^_([^_]+)_$/);
      if (dm) { current.date = dm[1].trim(); return; }
      current.lines.push(line);
    });
    if (!entries.length) {
      box.innerHTML = '<p class="carregando">Nenhum balance patch publicado ainda.</p>';
      return;
    }
    box.innerHTML = "";
    entries.forEach(function (e, i) {
      var art = document.createElement("article");
      art.className = "versao versao-balance";
      art.innerHTML =
        '<div class="versao-cabeca"><h3>' + escapeHtml(e.title) +
        (i === 0 ? '<span class="versao-selo versao-selo-balance">MAIS RECENTE</span>' : "") +
        '</h3><span class="versao-data">' + escapeHtml(e.date) + "</span></div>" +
        '<div class="versao-notas">' + renderNotes(e.lines.join("\n")) + "</div>";
      box.appendChild(art);
      addCollapseIfTall(art);
    });
  }

  // Abas da seção Novidades (Notas de Atualização / Balance Patch)
  each(".novidades-abas .aba", function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-aba");
      each(".novidades-abas .aba", function (b) {
        var on = b === btn;
        b.classList.toggle("ativa", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      var up = document.getElementById("novidades-lista");
      var bal = document.getElementById("balance-lista");
      var hist = document.getElementById("historico-lista");
      if (up) up.classList.toggle("oculto", target !== "atualizacoes");
      if (bal) bal.classList.toggle("oculto", target !== "balance");
      if (hist) hist.classList.toggle("oculto", target !== "historico");
    });
  });

  fetch("balance.md")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(showBalance)
    .catch(function () {
      var box = document.getElementById("balance-lista");
      if (box) box.innerHTML = '<p class="carregando">Não foi possível carregar as notas de balanceamento agora.</p>';
    });

  if (!repo) {
    document.getElementById("novidades-lista").innerHTML =
      '<p class="carregando">Os downloads aparecem aqui quando a primeira versão for publicada.</p>';
    return;
  }

  // Mesmo se a busca abaixo falhar, estes links já baixam a versão mais nova.
  Object.keys(FILES).forEach(function (kind) {
    setLink(kind, "https://github.com/" + repo + "/releases/latest/download/" + FILES[kind]);
  });

  fetch("https://api.github.com/repos/" + repo + "/releases?per_page=30", { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(showReleases)
    .catch(function () {
      document.getElementById("novidades-lista").innerHTML =
        '<p class="carregando">Não deu para carregar as novidades agora. Os botões de download continuam funcionando.</p>';
    });
})();

// Ampliar os prints do jogo ao tocar.
(function () {
  "use strict";
  var figures = document.querySelectorAll(".prints figure");
  if (!figures.length) return;
  var box = document.createElement("div");
  box.className = "lupa";
  box.innerHTML = '<img alt=""><p></p>';
  document.body.appendChild(box);
  function close() { box.classList.remove("aberta"); }
  box.onclick = close;
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  Array.prototype.forEach.call(figures, function (f) {
    f.onclick = function () {
      var img = f.querySelector("img");
      box.querySelector("img").src = img.getAttribute("data-grande") || img.src;
      box.querySelector("p").textContent = f.querySelector("figcaption").textContent;
      box.classList.add("aberta");
    };
  });
})();
