/* mixviu.au theme switch. Loaded blocking in <head> so the stored choice applies before
   first paint. Without a stored choice (or without JavaScript) the CSS follows the system. */
(function () {
  "use strict";
  var KEY = "mixviu-theme";
  var PAPER = { light: "#f5f0e6", dark: "#1e1b18" };
  var root = document.documentElement;
  var fadeTimer = 0;

  function stored() {
    try {
      var v = window.localStorage.getItem(KEY);
      return v === "light" || v === "dark" ? v : null;
    } catch (e) {
      return null;
    }
  }
  function save(v) {
    try {
      if (v) { window.localStorage.setItem(KEY, v); } else { window.localStorage.removeItem(KEY); }
    } catch (e) { /* private mode or storage blocked: the choice lasts for this page only */ }
  }
  function system() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function current() {
    return root.getAttribute("data-theme") || system();
  }
  function paint() {
    var forced = root.getAttribute("data-theme");
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) {
      var own = metas[i].getAttribute("data-scheme");
      metas[i].setAttribute("content", PAPER[forced || own] || PAPER.light);
    }
    var btn = document.querySelector(".theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", current() === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
  }
  function apply(v) {
    if (v) { root.setAttribute("data-theme", v); } else { root.removeAttribute("data-theme"); }
    paint();
  }

  root.className = (root.className ? root.className + " " : "") + "js";
  apply(stored());

  document.addEventListener("click", function (ev) {
    var t = ev.target;
    var btn = t && t.closest ? t.closest(".theme-toggle") : null;
    if (!btn) { return; }
    var next = current() === "dark" ? "light" : "dark";
    /* An explicit choice always sticks, even when it matches the system today, so a later
       OS theme change can't override it (Astra review, 2026-11-30). The system theme
       applies only while nothing has been chosen. */
    save(next);
    /* Cross-fade the colours for this switch only (site.css, "motion"). */
    root.classList.add("theme-fade");
    apply(next);
    window.clearTimeout(fadeTimer);
    fadeTimer = window.setTimeout(function () { root.classList.remove("theme-fade"); }, 450);
  });
  document.addEventListener("DOMContentLoaded", paint);
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) { mq.addEventListener("change", paint); }
  }
})();
