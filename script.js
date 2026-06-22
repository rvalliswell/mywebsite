/* ===========================================================
   POONAM SANON — PORTFOLIO SCRIPTS
   Vanilla JS, no dependencies beyond Font Awesome (CSS only).
   =========================================================== */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -----------------------------------------------------------
     1. PRELOADER
     Hides once the page has fully loaded (or immediately for
     users who prefer reduced motion).
  ----------------------------------------------------------- */
  const preloader = document.getElementById("preloader");
  function hidePreloader() {
    if (!preloader) return;
    preloader.classList.add("is-hidden");
    setTimeout(() => preloader.remove(), 700);
  }
  if (reduceMotion) {
    hidePreloader();
  } else {
    window.addEventListener("load", () => setTimeout(hidePreloader, 600));
    // Safety net in case 'load' fires very late on a slow connection
    setTimeout(hidePreloader, 4000);
  }

  /* -----------------------------------------------------------
     2. THEME TOGGLE (dark / light)
     Note: state is kept in memory only (no localStorage) so the
     toggle works reliably inside sandboxed preview environments.
     For a live deployment you can persist the choice with
     localStorage if you want it remembered across visits.
  ----------------------------------------------------------- */
  const body = document.body;
  const themeToggle = document.getElementById("themeToggle");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (prefersDark) body.setAttribute("data-theme", "dark");

  themeToggle?.addEventListener("click", () => {
    const next = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
    body.setAttribute("data-theme", next);
  });

  /* -----------------------------------------------------------
     3. STICKY NAVBAR + MOBILE MENU
  ----------------------------------------------------------- */
  const navbar = document.getElementById("navbar");
  const navLinksEl = document.getElementById("navLinks");
  const burger = document.getElementById("navBurger");
  const navAnchors = document.querySelectorAll(".nav-link");

  function onScrollNav() {
    navbar.classList.toggle("is-scrolled", window.scrollY > 30);
  }
  document.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  burger?.addEventListener("click", () => {
    const isOpen = navLinksEl.classList.toggle("is-open");
    burger.classList.toggle("is-open", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
  });

  navAnchors.forEach((link) => {
    link.addEventListener("click", () => {
      navLinksEl.classList.remove("is-open");
      burger?.classList.remove("is-open");
      navAnchors.forEach((a) => a.classList.remove("active"));
      link.classList.add("active");
    });
  });

  /* Highlight the nav link matching the section in view */
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  /* -----------------------------------------------------------
     4. TYPING ANIMATION (hero role line)
  ----------------------------------------------------------- */
  const roles = [
    "Technical Support Assistant",
    "Systems Troubleshooter",
    "End-User Support Specialist",
    "IT Helpdesk Professional",
  ];
  const typedEl = document.getElementById("typedRole");

  if (typedEl) {
    if (reduceMotion) {
      typedEl.textContent = roles[0];
    } else {
      let roleIndex = 0;
      let charIndex = 0;
      let deleting = false;

      function tick() {
        const current = roles[roleIndex];

        if (!deleting) {
          charIndex++;
          typedEl.textContent = current.slice(0, charIndex);
          if (charIndex === current.length) {
            deleting = true;
            return setTimeout(tick, 1800);
          }
          return setTimeout(tick, 65);
        } else {
          charIndex--;
          typedEl.textContent = current.slice(0, charIndex);
          if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            return setTimeout(tick, 400);
          }
          return setTimeout(tick, 35);
        }
      }
      tick();
    }
  }

  /* -----------------------------------------------------------
     5. CONSOLE LOG ANIMATION (hero signature panel)
  ----------------------------------------------------------- */
  const consoleBody = document.getElementById("consoleBody");
  const logLines = [
    { text: "$ initiating diagnostic scan...", cls: "line-muted" },
    { text: "$ checking system health... OK", cls: "" },
    { text: "$ ticket #4521 received", cls: "line-muted" },
    { text: "$ applying fix... done", cls: "" },
    { text: "$ status: RESOLVED", cls: "line-ok" },
  ];

  function typeConsole() {
    if (!consoleBody) return;
    consoleBody.innerHTML = "";
    let i = 0;

    function nextLine() {
      if (i >= logLines.length) {
        return setTimeout(() => {
          consoleBody.innerHTML = "";
          i = 0;
          nextLine();
        }, 2200);
      }
      const lineData = logLines[i];
      const p = document.createElement("div");
      p.className = lineData.cls;
      consoleBody.appendChild(p);

      let c = 0;
      const interval = setInterval(() => {
        c++;
        p.textContent = lineData.text.slice(0, c);
        if (c === lineData.text.length) {
          clearInterval(interval);
          i++;
          setTimeout(nextLine, 350);
        }
      }, 28);
    }
    nextLine();
  }

  if (reduceMotion && consoleBody) {
    consoleBody.innerHTML = logLines
      .map((l) => `<div class="${l.cls}">${l.text}</div>`)
      .join("");
  } else {
    typeConsole();
  }

  /* -----------------------------------------------------------
     6. ANIMATED COUNTERS
  ----------------------------------------------------------- */
  const counters = document.querySelectorAll(".stat-card__value");

  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-count"), 10) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => counterObserver.observe(c));

  /* -----------------------------------------------------------
     7. SKILL BARS
  ----------------------------------------------------------- */
  const skillCards = document.querySelectorAll(".skill-card");
  const skillObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target.querySelector(".skill-bar__fill");
          const percent = entry.target.getAttribute("data-percent") || "0";
          if (fill) fill.style.width = percent + "%";
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  skillCards.forEach((c) => skillObserver.observe(c));

  /* -----------------------------------------------------------
     8. SCROLL REVEAL
  ----------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  /* -----------------------------------------------------------
     9. SCROLL TO TOP BUTTON
  ----------------------------------------------------------- */
  const scrollTopBtn = document.getElementById("scrollTop");
  document.addEventListener(
    "scroll",
    () => {
      scrollTopBtn?.classList.toggle("is-visible", window.scrollY > 480);
    },
    { passive: true }
  );
  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* -----------------------------------------------------------
     10. CONTACT FORM (front-end only simulation)
  ----------------------------------------------------------- */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      formStatus.textContent = "Please fill in all fields before sending.";
      formStatus.style.color = "#E2574C";
      return;
    }
    const name = contactForm.querySelector("#cf-name").value.trim();
    formStatus.style.color = "";
    formStatus.textContent = `Thanks${name ? ", " + name : ""}! Your message has been noted. I'll get back to you soon.`;
    contactForm.reset();
  });

  /* -----------------------------------------------------------
     11. FOOTER YEAR
  ----------------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
