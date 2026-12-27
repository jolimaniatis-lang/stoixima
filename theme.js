"use strict";
// Μέρα, νύχτα ή αυτόματα. Φορτώνει πριν από τη σελίδα, ώστε να μην αναβοσβήνει λάθος χρώμα.
(() => {
  const T = { light: ["Μέρα", '<path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" />'], dark: ["Νύχτα", '<path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" />'], auto: ["Αυτόματα", '<path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M6 6h3.5l2.5 -2.5l2.5 2.5h3.5v3.5l2.5 2.5l-2.5 2.5v3.5h-3.5l-2.5 2.5l-2.5 -2.5h-3.5v-3.5l-2.5 -2.5l2.5 -2.5l0 -3.5" /><path d="M10 14.5v-3.5a2 2 0 1 1 4 0v3.5" /><path d="M10 13h4" />'] }, root = document.documentElement;
  let now = "auto"; try { now = localStorage.theme; } catch { } if (!Object.hasOwn(T, now || "")) now = "auto";
  const paint = () => { if (now === "auto") delete root.dataset.theme; else root.dataset.theme = now; };
  paint();
  document.addEventListener("DOMContentLoaded", () => {
    const box = document.getElementById("theme"), btn = box.querySelector("button"), menu = box.querySelector("div"), svg = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${T[k][1]}</svg>`;
    const draw = () => {
      btn.innerHTML = svg(now); btn.setAttribute("aria-label", `Εμφάνιση: ${T[now][0]}`);
      menu.innerHTML = Object.keys(T).map(k => `<button role="menuitemradio" aria-checked="${k === now}" data-theme-set="${k}">${svg(k)}${T[k][0]}</button>`).join("");
    };
    const open = on => { menu.hidden = !on; btn.setAttribute("aria-expanded", on); };
    draw();
    btn.addEventListener("click", () => { open(menu.hidden); if (!menu.hidden) menu.querySelector('[aria-checked="true"]').focus(); });
    menu.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; now = b.dataset.themeSet; try { localStorage.theme = now; } catch { } paint(); draw(); open(false); btn.focus({ preventScroll: true }); });
    document.addEventListener("click", e => { if (!box.contains(e.target) && e.target.isConnected) open(false); });
    box.addEventListener("keydown", e => {
      if (e.key === "Escape") { open(false); btn.focus(); }
      const d = { ArrowDown: 1, ArrowUp: -1 }[e.key], B = [...menu.children]; if (d && !menu.hidden) { e.preventDefault(); B[(B.indexOf(document.activeElement) + d + 3) % 3].focus(); }
    });
    addEventListener("hashchange", () => open(false));
  });
})();
