// ByeFeed website, home page only: the demo phone, the nine-app picker and the
// modes. Everything reads correctly without this file; it only makes them move.
(function () {
  "use strict";

  function press(buttons, active) {
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute("aria-pressed", buttons[i] === active ? "true" : "false");
  }

  // ---- The demo phone ------------------------------------------------------
  // It plays itself once (Go back, then Reels again) and then belongs to the
  // visitor. The headlines are the ones the app picks from.
  var demo = document.querySelector(".demo");
  if (demo) {
    var LINES = ["This can wait.", "Your time is yours.", "Take your time back.", "Nice try."];
    var line = 0;
    var title = demo.querySelector("[data-demo-title]");
    var mark = demo.querySelector(".bs-mark");
    var reels = demo.querySelector('[data-demo="reels"]');
    var back = demo.querySelector('[data-demo="back"]');
    var chat = demo.querySelector(".chat");
    var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var timers = [];

    var show = function (state) {
      demo.setAttribute("data-state", state);
      chat.inert = state === "blocked";
      if (state === "blocked") {
        line = (line + 1) % LINES.length;
        title.textContent = LINES[line];
        mark.classList.remove("wave");
        void mark.getBoundingClientRect();
        mark.classList.add("wave");
      }
    };
    chat.inert = true;

    var after = function (ms, fn) { timers.push(setTimeout(fn, ms)); };
    var stop = function () {
      while (timers.length) clearTimeout(timers.pop());
      demo.classList.remove("pressing");
    };
    var tap = function (state) {
      demo.classList.add("pressing");
      after(420, function () { demo.classList.remove("pressing"); show(state); });
    };

    demo.addEventListener("click", function (e) {
      var b = e.target.closest("[data-demo]");
      if (!b) return;
      stop();
      if (b === reels) { show("blocked"); back.focus({ preventScroll: true }); }
      if (b === back) { show("chat"); reels.focus({ preventScroll: true }); }
    });
    demo.addEventListener("pointerdown", stop);
    demo.addEventListener("focusin", stop);

    if (!still) {
      after(3400, function () { tap("chat"); });
      after(6000, function () { tap("blocked"); });
    }
  }

  // ---- Nine apps -------------------------------------------------------------
  var feedShot = document.getElementById("feed-shot");
  var feeds = document.querySelectorAll("[data-feed]");
  Array.prototype.forEach.call(feeds, function (b) {
    b.addEventListener("click", function () {
      press(feeds, b);
      feedShot.src = "assets/img/screens/feed-" + b.getAttribute("data-feed") + ".webp";
      feedShot.alt = "ByeFeed's options for " + b.textContent.trim();
    });
  });

  // ---- Modes -------------------------------------------------------------------
  var modes = document.querySelectorAll("[data-mode]");
  var modeName = document.querySelector("[data-mode-name]");
  var modeTime = document.querySelector("[data-mode-time]");
  var bar = document.querySelector(".mode-bar i");
  Array.prototype.forEach.call(modes, function (b) {
    b.addEventListener("click", function () {
      press(modes, b);
      modeName.textContent = b.getAttribute("data-mode");
      modeTime.textContent = b.getAttribute("data-time");
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "";
    });
  });
})();
