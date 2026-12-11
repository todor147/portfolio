/**
 * Site-wide enhancements that layer on top of the page once it's painted.
 * They respect prefers-reduced-motion and degrade gracefully without JS.
 */

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ───────────────── Smooth in-page anchor scrolling ───────────────── */

function initSmoothAnchors() {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      // Another handler (e.g. the experience page's capture listener) already took this click.
      if (e.defaultPrevented) return;
      const id = a.getAttribute("href")?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
      // Update hash without page jump
      if (history.replaceState) history.replaceState(null, "", `#${id}`);
    });
  });
}

/* ───────────────── Konami code easter egg ───────────────── */

function initKonami() {
  const sequence = [
    "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
    "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
    "b", "a",
  ];
  let pos = 0;

  document.addEventListener("keydown", (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === sequence[pos]) {
      pos++;
      if (pos === sequence.length) {
        void import("./konami").then((m) => m.triggerKonami());
        pos = 0;
      }
    } else {
      pos = key === sequence[0] ? 1 : 0;
    }
  });
}

/* ───────────────── Boot ───────────────── */

function boot() {
  initSmoothAnchors();
  initKonami();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
