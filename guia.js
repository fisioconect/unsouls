// Guia de classes: monta a página a partir de dados/classes.json (gerado do jogo pelo tools/site_gerar.gd).
(function () {
  "use strict";

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function num(n) { return Number(n).toLocaleString("pt-BR"); }
  function seconds(s) { return (Math.round(s * 10) / 10).toString().replace(".", ",") + " s"; }

  function skillCard(s, extra) {
    return '<div class="hab' + (s.supreme ? " hab-suprema" : "") + '">' +
      (s.icon ? '<img src="' + esc(s.icon) + '" alt="" loading="lazy" width="56" height="56">' : '<span class="hab-sem-icone"></span>') +
      '<div><h4>' + (s.supreme ? "★ " : "") + esc(s.name) + "</h4>" +
      "<p>" + esc(s.description.replace(/^\[2ª Classe\]\s*/, "")) + "</p>" +
      '<p class="hab-custo">' + (s.mana ? s.mana + " de mana · " : "") + "recarga " + seconds(s.cooldown) +
      (extra ? " · " + esc(extra) : "") + "</p></div></div>";
  }

  function renderClass(c, data) {
    var name = c.name_m === c.name_f ? c.name_m : c.name_m + " / " + c.name_f;
    var html = [];
    html.push('<div class="guia-cabeca" style="--cor:' + esc(c.color) + '">');
    html.push('<img class="guia-arte" src="' + esc(c.image) + '" alt="' + esc(name) + '">');
    html.push('<div class="guia-resumo"><h2>' + esc(name) + '</h2><p class="classe-mentor">Mentor: ' + esc(c.mentor) + "</p>");
    html.push('<p class="guia-papel">' + esc(c.role) + "</p>");
    html.push('<dl class="guia-ficha">');
    html.push("<dt>Arma</dt><dd>" + esc(c.weapons.join(", ")) + (c.offhand.length ? " + " + esc(c.offhand.join(", ")) : "") + "</dd>");
    html.push("<dt>Bônus da classe</dt><dd>" + esc(c.passive) + "</dd>");
    html.push("<dt>Atributos</dt><dd>" + esc(c.stat_guide) + "</dd>");
    html.push("</dl></div></div>");

    html.push('<h3 class="guia-sub">Habilidades da classe</h3><div class="habs">');
    c.skills.forEach(function (s) { html.push(skillCard(s)); });
    html.push("</div>");

    // Árvore: um bloco por ramo, nós em ordem de nível.
    var t = c.tree;
    if (t && t.branches && t.branches.length) {
      html.push('<h3 class="guia-sub">Árvore de talentos</h3><div class="arvore">');
      t.branches.forEach(function (b, bi) {
        html.push('<div class="ramo"><h4>' + esc(b) + "</h4><ol>");
        t.nodes.filter(function (n) { return n.branch === bi; })
          .sort(function (a, b2) { return a.tier - b2.tier; })
          .forEach(function (n) {
            html.push('<li class="' + (n.skill ? (n.skill.supreme ? "no no-suprema" : "no no-hab") : "no") + '">' +
              (n.skill && n.skill.icon ? '<img src="' + esc(n.skill.icon) + '" alt="" loading="lazy" width="40" height="40">' : "") +
              "<div><b>" + esc(n.name) + "</b> <small>até " + n.max_rank + "</small><p>" + esc(n.desc) + "</p></div></li>");
          });
        html.push("</ol></div>");
      });
      html.push("</div>");
      var unlocks = t.nodes.filter(function (n) { return n.skill; });
      if (unlocks.length) {
        html.push('<h3 class="guia-sub">Habilidades liberadas pela árvore</h3><div class="habs">');
        unlocks.forEach(function (n) { html.push(skillCard(n.skill, "talento " + n.name)); });
        html.push("</div>");
      }
    }

    if (c.second_classes.length) {
      html.push('<h3 class="guia-sub">2ª Classe: escolha um dos caminhos</h3><div class="segundas">');
      c.second_classes.forEach(function (s2) {
        var n2 = s2.name_m === s2.name_f ? s2.name_m : s2.name_m + " / " + s2.name_f;
        html.push('<article class="segunda" style="--cor:' + esc(s2.color) + '">');
        if (s2.image) html.push('<img src="' + esc(s2.image) + '" alt="' + esc(n2) + '" loading="lazy">');
        html.push('<div class="segunda-texto"><h4>' + esc(n2) + '</h4><p class="guia-papel">' + esc(s2.role) + "</p>");
        html.push('<p class="segunda-bonus">' + esc(s2.passive) + "</p>");
        s2.skills.forEach(function (s) { html.push(skillCard(s)); });
        html.push("</div></article>");
      });
      html.push("</div>");
    }
    return html.join("");
  }

  function fill(sel, text) {
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) { el.textContent = text; });
  }

  fetch("dados/classes.json")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      var rb = data.rebirth, sc = data.second_class;
      fill('[data-dado="min_level"]', rb.min_level);
      fill('[data-dado="stat_points"]', rb.stat_points);
      fill('[data-dado="class_change"]', rb.class_change_rebirths + "º");
      fill('[data-dado="second"]', "R" + sc.min_rebirths + " e Nv " + sc.min_level);

      var table = ['<thead><tr><th>Renascimento</th><th>Ouro</th><th>Cristais do Eco</th><th>Selos</th><th>Fenda exigida</th></tr></thead><tbody>'];
      rb.costs.forEach(function (r) {
        table.push("<tr><td>" + r.rebirth + "º</td><td>" + num(r.gold) + "</td><td>" + r.crystals + "</td><td>" + r.seals +
          "</td><td>" + (r.rift_tier ? "Nível " + r.rift_tier : "—") + "</td></tr>");
      });
      table.push("</tbody>");
      document.getElementById("tabela-renascer").innerHTML = table.join("");

      var tabs = document.getElementById("guia-abas");
      var box = document.getElementById("guia-classe");
      function show(id, push) {
        var c = data.classes.filter(function (x) { return x.id === id; })[0] || data.classes[0];
        box.innerHTML = renderClass(c, data);
        Array.prototype.forEach.call(tabs.children, function (b) {
          b.setAttribute("aria-selected", b.dataset.id === c.id ? "true" : "false");
        });
        if (push) history.replaceState(null, "", "#" + c.id);
      }
      data.classes.forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.role = "tab";
        b.dataset.id = c.id;
        b.style.setProperty("--cor", c.color);
        b.innerHTML = '<img src="' + esc(c.image) + '" alt=""><span>' + esc(c.label || c.name_m) + "</span>";
        b.onclick = function () { show(c.id, true); };
        tabs.appendChild(b);
      });
      show(location.hash.replace("#", ""), false);
    })
    .catch(function () {
      document.getElementById("guia-classe").innerHTML = '<p class="carregando">Não deu para carregar o guia agora.</p>';
    });
})();
