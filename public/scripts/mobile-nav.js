(() => {
  "use strict";

  const header = document.querySelector("header.official-nav");
  if (!header) return;
  const toggle = header.querySelector(".official-menu-toggle");
  const menu = header.querySelector(".official-links");
  if (!toggle || !menu) return;

  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };

  toggle.addEventListener("click", () => setOpen(!isOpen()));
  header.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    event.preventDefault();
    setOpen(false);
    toggle.focus();
  });
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) setOpen(false);
  });
  header.addEventListener("focusout", (event) => {
    if (!header.contains(event.relatedTarget)) setOpen(false);
  });
  menu.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
  });
  new ResizeObserver(() => {
    if (getComputedStyle(toggle).display === "none") setOpen(false);
  }).observe(header.parentElement);

  header.setAttribute("data-mobile-menu", "");
  toggle.hidden = false;
})();
