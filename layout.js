// Code Caliper — shared layout (header + footer)
// Single source of truth for the nav and footer used on every page.
// Edit the markup here once; index.html, blog.html, and any future page
// pick the change up automatically via the <site-header> / <site-footer> tags.
(function () {
  "use strict";

  // On the homepage we can use in-page anchors (#features); on other pages we
  // need to point back at index.html. Detect by a section that only exists on
  // the homepage.
  var onHome = !!document.getElementById("features");
  var p = onHome ? "" : "index.html"; // prefix for cross-page anchor links

  // ---- Header --------------------------------------------------------------
  class SiteHeader extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
        <header class="nav" id="top">
          <div class="container nav__inner">
            <a href="${p}#top" class="nav__brand" aria-label="Code Caliper home">
              <img src="ccBranding/exports/svg/logo-horizontal-for-light-bg.svg" alt="Code Caliper" class="nav__logo" />
            </a>
            <nav class="nav__links" aria-label="Primary">
              <!--
              <a href="${p}#features">Features</a>
              <a href="${p}#workflow">How it works</a>
              <a href="${p}#pricing">Pricing</a>
              <a href="${p}#docs">Docs</a>
              -->
              <a href="blog.html">Blog</a>
            </nav>
            <div class="nav__actions">
              <a href="#" class="btn btn--ghost">Sign in</a>
              <a href="${p}#cta" class="btn btn--primary">Start free</a>
            </div>
            <button class="nav__toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
          <nav class="nav__mobile" id="navMobile" aria-label="Mobile">
            <a href="${p}#features">Features</a>
            <a href="${p}#workflow">How it works</a>
            <a href="${p}#pricing">Pricing</a>
            <a href="${p}#docs">Docs</a>
            <a href="blog.html">Blog</a>
            <a href="${p}#cta" class="btn btn--primary btn--block">Start free</a>
          </nav>
        </header>`;

      // Wire up the mobile menu toggle for this header instance.
      var toggle = this.querySelector("#navToggle");
      var mobile = this.querySelector("#navMobile");
      if (toggle && mobile) {
        toggle.addEventListener("click", function () {
          var open = mobile.classList.toggle("open");
          toggle.setAttribute("aria-expanded", open ? "true" : "false");
        });
        mobile.querySelectorAll("a").forEach(function (link) {
          link.addEventListener("click", function () {
            mobile.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
          });
        });
      }
    }
  }

  // ---- Footer --------------------------------------------------------------
  class SiteFooter extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
        <footer class="footer" id="docs">
          <div class="container footer__inner">
            <div class="footer__brand">
              <img src="ccBranding/exports/svg/logo-horizontal-for-light-bg.svg" alt="Code Caliper" class="footer__logo" />
              <p>Precision tooling for modern codebases.</p>
            </div>
            <!--
            <nav class="footer__col">
              <h4>Product</h4>
              <a href="${p}#features">Features</a>
              <a href="${p}#workflow">How it works</a>
              <a href="${p}#pricing">Pricing</a>
              <a href="#">Changelog</a>
            </nav>
            -->
            <!--
            <nav class="footer__col">
              <h4>Developers</h4>
              <a href="#">Documentation</a>
              <a href="#">CLI reference</a>
              <a href="#">API</a>
              <a href="#">Status</a>
            </nav>
            -->
            <nav class="footer__col">
              <h4>Company</h4>
              <a href="#">About</a>
              <a href="blog.html">Blog</a>
              <a href="#">Careers</a>
              <a href="#">Contact</a>
            </nav>
          </div>
          <div class="container footer__bottom">
            <span>© 2026 Code Caliper, Inc. All rights reserved.</span>
            <!-- <div class="footer__legal">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Security</a>
            </div> -->
          </div>
        </footer>`;
    }
  }

  customElements.define("site-header", SiteHeader);
  customElements.define("site-footer", SiteFooter);
})();
