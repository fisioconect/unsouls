// Guia do jogo: marca no índice o assunto que está na tela e amplia as fotos ao tocar.
(function () {
  "use strict";
  var index = document.getElementById("tut-indice");
  var links = Array.prototype.slice.call(index.querySelectorAll("a"));
  var articles = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
  var current = -1;

  function mark() {
    var line = window.innerHeight * 0.35;
    var found = 0;
    articles.forEach(function (el, i) { if (el.getBoundingClientRect().top <= line) found = i; });
    if (found === current) return;
    current = found;
    links.forEach(function (a, i) {
      a.classList.toggle("atual", i === found);
      if (i === found) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    // No celular o índice é uma faixa: traz o assunto atual para a vista, sem mexer na página.
    var a = links[found];
    index.scrollLeft = a.offsetLeft - (index.clientWidth - a.offsetWidth) / 2;
  }
  window.addEventListener("scroll", mark, { passive: true });
  window.addEventListener("resize", mark);
  mark();

  var box = document.createElement("div");
  box.className = "lupa";
  box.innerHTML = '<img alt=""><p></p>';
  document.body.appendChild(box);
  function close() { box.classList.remove("aberta"); }
  box.onclick = close;
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  Array.prototype.forEach.call(document.querySelectorAll(".tut-foto"), function (f) {
    f.onclick = function () {
      var img = f.querySelector("img");
      box.querySelector("img").src = img.src;
      box.querySelector("img").alt = img.alt;
      box.querySelector("p").textContent = f.querySelector("figcaption").textContent;
      box.classList.add("aberta");
    };
  });
})();
