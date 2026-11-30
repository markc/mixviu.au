/* mixviu.au scroll reveals. Loaded with defer. It hides only what is below the fold when
   it starts, then fades each piece in as it scrolls into view (the CSS is in site.css
   under "motion"). If this file never runs, nothing is ever hidden. */
(function () {
  "use strict";
  if (!("IntersectionObserver" in window) || !window.matchMedia || !document.documentElement.classList) { return; }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }

  var TARGETS = ".sec-head, .items li, .plate, .prose, .narrow, .after, .table-wrap, .sheet.compact, " +
    ".ticks li, .callout, .card-sheet div, .foot-grid > div, .fine";
  var CLEAN_MS = 1700; /* longest stagger + transition + rivets, with room to spare */
  var view = window.innerHeight || document.documentElement.clientHeight;

  function done(el) {
    el.classList.remove("rv", "in", "d1", "d2", "d3", "d4", "d5");
  }
  function show(el) {
    el.classList.add("in");
    /* Drop the reveal classes afterwards so hover transitions are not delayed by them. */
    window.setTimeout(function () { done(el); }, CLEAN_MS);
  }

  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        io.unobserve(entries[i].target);
        show(entries[i].target);
      }
    }
  /* rootMargin stays 0: percentage margins resolve against the viewport WIDTH, so on wide
     screens a negative bottom margin left the footer fine print unreachable and invisible
     (Astra review, 2026-11-30). */
  }, { rootMargin: "0px", threshold: 0.01 });

  var els = document.querySelectorAll(TARGETS);
  for (var i = 0; i < els.length; i++) {
    var el = els[i];
    /* Already on screen (or above it, after a reload part-way down): leave it visible. */
    if (el.getBoundingClientRect().top < view) { continue; }
    var n = 0;
    var sib = el.previousElementSibling;
    while (sib && n < 5) { n++; sib = sib.previousElementSibling; }
    el.classList.add("rv");
    if (n > 0) { el.classList.add("d" + n); }
    io.observe(el);
  }
})();
