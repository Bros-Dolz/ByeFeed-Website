// ByeFeed website, FAQ page only: the search box. It hides the questions whose
// topic, title and answer do not contain the words typed; clearing it brings everything back. Without
// this file the box is not shown and every question is on the page.
(function () {
  "use strict";
  var box = document.getElementById("faq-q");
  if (!box) return;
  var items = [].slice.call(document.querySelectorAll(".faq-group .faq-item"));
  var groups = [].slice.call(document.querySelectorAll(".faq-group"));
  var tiles = document.querySelector(".topic-tiles");
  var count = document.querySelector(".faq-count");
  var plain = function (s) { return s.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " "); };
  var text = items.map(function (el) { return plain(el.closest(".faq-group").querySelector("h2").textContent + " " + el.textContent); });

  function run() {
    var words = plain(box.value).trim().split(" ").filter(Boolean);
    var found = 0;
    items.forEach(function (el, i) {
      var hit = words.every(function (w) { return text[i].indexOf(w) !== -1; });
      el.hidden = !hit;
      if (hit) found++;
    });
    groups.forEach(function (g) { g.hidden = !g.querySelector(".faq-item:not([hidden])"); });
    tiles.hidden = words.length > 0;
    count.hidden = !words.length;
    count.textContent = !words.length ? "" : found === 0
      ? "Nothing found. Try another word, or email us below."
      : found === 1 ? "1 question found" : found + " questions found";
  }
  box.addEventListener("input", run);
  // A link to one answer must work while a search is on.
  window.addEventListener("hashchange", function () { if (box.value) { box.value = ""; run(); } });
  if (box.value) run();
})();
