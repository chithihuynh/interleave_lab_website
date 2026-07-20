// Lenticular Lab — minimal interactions
(function () {
  "use strict";

  // Note: the mobile nav toggle is wired up inside the shared <site-header>
  // component (layout.js), so it lives with the markup it controls.

  // Reveal sections on scroll
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document
      .querySelectorAll(".card, .step, .plan, .stat, .quote, .member")
      .forEach(function (el) {
        el.classList.add("reveal");
        io.observe(el);
      });
  }
})();
