/* ==========================================================================
   MIBOT VENTURES — SHARED GLOBAL NAVIGATION & FOOTER
   ========================================================================== */

(function () {
  /* ------------------------------------------------------------------
     Each page now lives in its own folder with its own URL:
       /            Home
       /solutions/  Solutions
       /outcomes/   Outcomes
       /Usecases/  Usecases
       /about/      About Us
       /contact/    Contact
     ROOT is the site root, worked out from where nav.js itself is loaded,
     so links work at any folder depth and in a sub-folder deployment.
     ------------------------------------------------------------------ */
  const scriptEl =
    document.currentScript ||
    document.querySelector('script[src*="nav.js"]');
  const ROOT = scriptEl
    ? new URL(".", scriptEl.src).href
    : new URL("./", window.location.href).href;

  // Which page are we on? "" for home, otherwise the folder name.
  const currentPath = (function () {
    const here = window.location.href.split("#")[0].split("?")[0];
    const rel = here.indexOf(ROOT) === 0 ? here.slice(ROOT.length) : "";
    return rel.replace(/index\.html$/, "").replace(/\/$/, "").split("/")[0];
  })();

  window.MIBOT_ROOT = ROOT;

  // Show clean addresses: /solutions/ -> /solutions, /about/index.html -> /about
  try {
    if (/^https?:$/.test(window.location.protocol) && window.history.replaceState) {
      const rootPath = new URL(ROOT).pathname;
      const clean = window.location.pathname.replace(/index\.html$/, "").replace(/\/+$/, "");
      if (clean.length >= rootPath.length && clean + "/" !== rootPath && clean !== window.location.pathname) {
        window.history.replaceState(null, document.title, clean + window.location.search + window.location.hash);
      }
    }
  } catch (err) {}

  const isActive = (page) => (currentPath === page ? "active" : "");

  // Build a page URL from the site root ("" = home, "solutions/miris" = a section).
  const url = (page, hash) => ROOT + (page ? page + "/" : "") + (hash ? "#" + hash : "");

  const savedTheme = localStorage.getItem("mbot_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  // Global Navigation Template
  const navTemplate = `
    <style>
      /* Hide the top navbar contact button on mobile to save space */
      @media (max-width: 992px) {
        .nav-top-cta { display: none !important; }
        
        /* Mobile Drawer Fixes: Safe height & internal scrolling */
        .mobile-drawer {
          height: 100dvh !important; /* Fixes bottom cutoff on mobile browsers */
          max-height: 100%;
          padding: 1.5rem !important;
        }
        .drawer-links {
          overflow-y: auto;
          flex-grow: 1;
          padding-bottom: 1.5rem;
        }
        .drawer-footer {
          margin-top: auto;
          padding-top: 1rem;
          padding-bottom: env(safe-area-inset-bottom, 1rem); /* iPhone safe area */
          flex-shrink: 0;
          background: var(--bg-surface); /* Prevents links from scrolling through the button */
        }
      }
    </style>
    <div class="nav-floating-wrapper">
      <header class="navbar-pill">
        
        <!-- Brand Logo (Compact for Nav Pill) -->
        <a href="${url('')}" class="nav-brand" aria-label="MiBOT Home">
          <img class="brand-full-logo" src="${ROOT}assets/images/navlogo.png" alt="MiBOT" width="112" height="45" loading="eager" decoding="async">
        </a>

        <!-- Desktop Navigation Links -->
        <nav class="nav-center-links">
          <a href="${url('')}" class="nav-link ${isActive('')}">Home</a>
          
          <!-- Solutions Dropdown -->
          <div class="dropdown-root">
            <a href="${url('solutions')}" class="nav-link ${isActive('solutions')}">
              Solutions ▾
            </a>
            <div class="dropdown-bubble">
              <a href="${url('solutions/miris')}" class="drop-item">
                <div class="drop-icon-raw">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0066FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>
                  </svg>
                </div>
                <div class="drop-text-col">
                  <strong>MiRiS</strong>
                  <span class="drop-sub-mono">CCTV AI Vision Intelligence </span>
                </div>
              </a>

              <a href="${url('solutions/minav')}" class="drop-item">
                <div class="drop-icon-raw">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0066FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polygon points="3 11 22 2 13 21 11 13 3 11"/>
                  </svg>
                </div>
                <div class="drop-text-col">
                  <strong>MiNAV</strong>
                  <span class="drop-sub-mono">Autonomous Vision Intelligence </span>
                </div>
              </a>

              <a href="${url('solutions/miboxx')}" class="drop-item">
                <div class="drop-icon-raw">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0066FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M16.5 9.4 7.55 4.24a1.78 1.78 0 0 0-2.5 1.55v12.42a1.78 1.78 0 0 0 2.5 1.55L16.5 14.6a1.78 1.78 0 0 0 0-3.2z"/><path d="m21 16-9 5-9-5V8l9-5 9 5v8z"/>
                  </svg>
                </div>
                <div class="drop-text-col">
                  <strong>MiBOXX</strong>
                  <span class="drop-sub-mono">Portable AI Vision Intelligence </span>
                </div>
              </a>
            </div>
          </div>

          <a href="${url('outcomes')}" class="nav-link ${isActive('outcomes')}">Outcomes</a>
          <a href="${url('Usecases')}" class="nav-link ${isActive('Usecases')}">Use Cases</a>
          <a href="${url('about')}" class="nav-link ${isActive('about')}">About Us</a>
        </nav>

        <!-- Nav Tools: Theme Slider & Single Contact Action Button -->
        <div class="nav-tools">
          <div class="theme-slider-switch" id="globalThemeToggle" title="Toggle Light / Dark Mode" role="button" tabindex="0">
            <div class="slider-knob">
              <svg class="sun-icon-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0066FF" stroke-width="2.5" stroke-linecap="round">
                <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
              </svg>
              <svg class="moon-icon-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0066FF" stroke-width="2.5" stroke-linecap="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
              </svg>
            </div>
          </div>

          <a href="${url('contact')}" class="btn-pill-cta nav-top-cta">Contact →</a>
          
          <button id="globalMobileBtn" class="mobile-hamburger-btn" aria-label="Open Mobile Menu">
            <span></span><span></span><span></span>
          </button>
        </div>

      </header>
    </div>

    <!-- Mobile Slide-out Menu -->
    <aside id="globalMobileDrawer" class="mobile-drawer">
      <div class="drawer-header">
        <a href="${url('')}" class="nav-brand" aria-label="MiBOT Home">
          <img class="brand-full-logo" src="${ROOT}assets/images/navlogo.png" alt="MiBOT" style="height: 34px; width: auto; object-fit: contain;">
        </a>
        <button id="closeDrawerBtn" class="close-drawer-btn" aria-label="Close Mobile Menu">✕</button>
      </div>
      <div class="drawer-links">
        <a href="${url('')}" class="d-link">Home</a>
        
        <div style="padding: 0.6rem 0; font-family: var(--font-mono); font-size: 0.72rem; color: var(--accent-blue); font-weight: 700;">SOLUTIONS</div>
        <a href="${url('solutions/miris')}" class="d-link" style="padding-left:1.5rem; font-size:0.95rem;">• MiRiS AI Stack</a>
        <a href="${url('solutions/minav')}" class="d-link" style="padding-left:1.5rem; font-size:0.95rem;">• MiNAV Fleet (Indoor &amp; Outdoor AMR)</a>
        <a href="${url('solutions/miboxx')}" class="d-link" style="padding-left:1.5rem; font-size:0.95rem;">• MiBOXX</a>
        
        <div style="height:1px; background:rgba(255,255,255,0.08); margin:0.8rem 0;"></div>
        <a href="${url('outcomes')}" class="d-link">Outcomes</a>
        <a href="${url('Usecases')}" class="d-link">Use Cases</a>
        <a href="${url('about')}" class="d-link">About Us</a>
        <a href="${url('contact')}" class="d-link">Contact</a>
      </div>
      <div class="drawer-footer">
        <a href="${url('contact')}" class="btn-pill-cta full-width">Contact →</a>
      </div>
    </aside>
  `;

  // Global Footer Template
  const footerTemplate = `
    <footer class="site-footer">
      <div class="main-shell">
        <div class="footer-glass-deck">
          
          <div class="footer-grid">
            <!-- Brand & Institutional Credentials -->
            <div class="footer-brand-col">
              <a href="${url('')}" class="nav-brand" style="margin-bottom: 1.25rem; display: inline-block;">
                <img class="footer-brand-logo" src="${ROOT}assets/images/navlogo.png" alt="MiBOT" width="150" height="60" loading="lazy" decoding="async">
              </a>
              <p class="footer-desc">
                Engineering Intelligence to your Industries
              </p>
            </div>

            <!-- Fast Navigation Links -->
            <div class="footer-col">
              <h5>NAVIGATION</h5>
              <ul class="footer-link-list">
                <li><a href="${url('')}">Home</a></li>
                <li><a href="${url('solutions')}">Solutions</a></li>
                <li><a href="${url('outcomes')}">Outcomes</a></li>
                <li><a href="${url('Usecases')}">Use Cases</a></li>
                <li><a href="${url('about')}">About Us</a></li>
                <li><a href="${url('contact')}">Contact</a></li>
              </ul>
            </div>

            <!-- Core Solutions Architecture -->
            <div class="footer-col">
              <h5>SOLUTIONS</h5>
              <ul class="footer-link-list">
                <li><a href="${url('solutions/miris')}">MiRiS AI Vision</a></li>
                <li><a href="${url('solutions/minav')}">MiNAV Autonomy Fleet</a></li>
                <li style="padding-left:0.85rem;"><a href="${url('solutions/indoor-amr')}" style="font-size:0.82rem; opacity:0.85;">↳ Indoor AMR</a></li>
                <li style="padding-left:0.85rem;"><a href="${url('solutions/outdoor-amr')}" style="font-size:0.82rem; opacity:0.85;">↳ Outdoor AMR</a></li>
                <li><a href="${url('solutions/miboxx')}">MiBOXX Portable AI</a></li>
                <li><a href="${url('solutions/dashboard')}">Unified Dashboard</a></li>
              </ul>
            </div>

            <!-- Global Operations by Country per Document -->
            <div class="footer-col footer-presence-col">
              <h5>GLOBAL PRESENCE</h5>
              <div class="presence-chips-grid">
                <div class="presence-chip">
                  <div><strong>India</strong></div>
                </div>

                <div class="presence-chip">
                  <div><strong>Americas</strong></div>
                </div>

                <div class="presence-chip">
                  <div><strong>South Korea</strong></div>
                </div>

                <div class="presence-chip">
                  <div><strong>Malaysia</strong></div>
                </div>

                <div class="presence-chip">
                  <div><strong>UAE</strong></div>
                </div>
              </div>

              <!-- Quick Dispatch Actions -->
              <div class="footer-quick-touch">
                <a href="mailto:info@mi-bot.com" class="footer-touch-link">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  info@mi-bot.com
                </a>
              </div>
            </div>
          </div>

          <!-- Bottom Telemetry Bar -->
          <div class="footer-deck-bottom">
            <div class="deck-copyright">
              <span class="live-status-pulse"></span>
              © 2026 MiBOT Ventures. All Rights Reserved.
            </div>
          </div>

        </div>
      </div>
    </footer>
  `;

  function renderLayout() {
    document.body.insertAdjacentHTML("afterbegin", navTemplate);

    const master = document.getElementById("pageMaster");
    if (master) {
      master.insertAdjacentHTML("beforeend", footerTemplate);
    } else {
      document.body.insertAdjacentHTML("beforeend", footerTemplate);
    }

    if (window.location.protocol === "file:") fixLocalFileLinks();

    attachGlobalHandlers();
  }

  // When the site is opened by double-clicking a file (file://), browsers
  // show a folder listing for "about/" — point those links at index.html.
  function fixLocalFileLinks() {
    document.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (/^(https?:|mailto:|tel:|#|javascript:)/i.test(href) && !href.startsWith(ROOT)) return;
      a.setAttribute("href", href.replace(/\/(#.*)?$/, "/index.html$1").replace(/^\.\/(#.*)?$/, "./index.html$1").replace(/^(\.\.\/)(#.*)?$/, "$1index.html$2"));
    });
  }

  function attachGlobalHandlers() {
    const themeSlider = document.getElementById("globalThemeToggle");
    if (themeSlider) {
      themeSlider.addEventListener("click", () => {
        const active = document.documentElement.getAttribute("data-theme") || "dark";
        const next = active === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("mbot_theme", next);
      });
      themeSlider.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          themeSlider.click();
        }
      });
    }

    const mobileBtn = document.getElementById("globalMobileBtn");
    const mobileDrawer = document.getElementById("globalMobileDrawer");
    const closeBtn = document.getElementById("closeDrawerBtn");

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => mobileDrawer.classList.add("open"));
      if (closeBtn) closeBtn.addEventListener("click", () => mobileDrawer.classList.remove("open"));

      document.querySelectorAll(".d-link").forEach((link) => {
        link.addEventListener("click", () => {
          mobileDrawer.classList.remove("open");
        });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderLayout);
  } else {
    renderLayout();
  }
})();