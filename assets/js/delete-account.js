// ByeFeed website, Delete account page only: shows the steps for the one row
// the visitor sees in Settings. Without this file all three are on the page.
(function () {
  "use strict";
  var tabs = [].slice.call(document.querySelectorAll('.chooser-tabs [role="tab"]'));
  if (!tabs.length) return;
  var panel = function (t) { return document.getElementById(t.getAttribute("aria-controls")); };

  function pick(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      panel(t).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    var p = panel(t);
    p.setAttribute("role", "tabpanel");
    p.setAttribute("aria-labelledby", t.id);
    t.addEventListener("click", function () { pick(t); });
    t.addEventListener("keydown", function (e) {
      var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      var next = tabs[(i + step + tabs.length) % tabs.length];
      pick(next);
      next.focus();
    });
  });

  // Links such as #google or #no-email open the right panel first.
  function fromHash(scroll) {
    var el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    var p = el && el.closest(".chooser-panel");
    if (!p) return false;
    tabs.forEach(function (t) { if (panel(t) === p) pick(t); });
    if (scroll) el.scrollIntoView();
    return true;
  }
  if (!fromHash(true)) pick(tabs[0]);
  window.addEventListener("hashchange", function () { fromHash(true); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a && a.getAttribute("href") === location.hash) fromHash(true);
  });
})();
