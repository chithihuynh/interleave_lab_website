// Interleave Lab: shared layout (header + footer)
// Single source of truth for the nav and footer used on every page.
// Edit the markup here once; index.html, blog.html, and any future page
// pick the change up automatically via the <site-header> / <site-footer> tags.
(function () {
  "use strict";

  // On the homepage we can use in-page anchors (#idea); on other pages we need
  // to point back at index.html. The homepage marks itself with <body data-home>.
  var onHome = document.body.hasAttribute("data-home");
  var p = onHome ? "" : "index.html"; // prefix for cross-page anchor links

  // Early-access signup, Google Form. Update this URL in one place.
  var formUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLScISpPWbZ0gmd2XmfxFgFyC6F3LislWAjSDbfSzM6in8OXQ1g/viewform?usp=dialog";

  // TODO: add the Interleave Lab address once that inbox exists.
  // While this is empty, the footer's Contact link is hidden.
  var contactEmail = "";

  // ---- Header --------------------------------------------------------------
  class SiteHeader extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
        <header class="nav" id="top">
          <div class="container nav__inner">
            <a href="/" class="nav__brand">
              <picture>
                <source media="(max-width: 399.98px)" srcset="assets/images/brand/svg/interleave-lab-icon.svg" />
                <img src="assets/images/brand/svg/interleave-lab-wordmark-web-medium.svg" alt="Interleave Lab" class="nav__logo" />
              </picture>
            </a>
            <nav class="nav__links" aria-label="Primary">
              <a href="${p}#idea">The idea</a>
              <a href="${p}#team">Team</a>
              <a href="blog.html">Blog</a>
            </nav>
            <div class="nav__actions">
              <a href="${formUrl}" class="btn btn--primary" target="_blank" rel="noopener">Get early access</a>
            </div>
            <button class="nav__toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
          <nav class="nav__mobile" id="navMobile" aria-label="Mobile">
            <a href="${p}#idea">The idea</a>
            <a href="${p}#team">Team</a>
            <a href="blog.html">Blog</a>
            <a href="${formUrl}" class="btn btn--primary btn--block" target="_blank" rel="noopener">Get early access</a>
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
              <img src="assets/images/brand/svg/interleave-lab-icon.svg" alt="" class="footer__logo" />
              <span class="footer__wordmark">Interleave Lab</span>
              <p>An early-stage idea: precise reasoning about the orderings your tests miss.</p>
            </div>
            <nav class="footer__col">
              <h4>Explore</h4>
              <a href="${p}#idea">The idea</a>
              <a href="${p}#team">Team</a>
              <a href="blog.html">Blog</a>
            </nav>
            <nav class="footer__col">
              <h4>Get in touch</h4>
              <a href="${formUrl}" target="_blank" rel="noopener">Early access</a>
              ${contactEmail ? `<a href="mailto:${contactEmail}">Contact</a>` : ""}
            </nav>
          </div>
          <div class="container footer__bottom">
            <span>&copy 2027 Interleave Lab</span>
          </div>
        </footer>`;
    }
  }

  customElements.define("site-header", SiteHeader);
  customElements.define("site-footer", SiteFooter);
})();
