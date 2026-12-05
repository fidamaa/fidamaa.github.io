// Menu mobile
function setupMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("menu");
  if (!toggle || !nav) return;

  const setOpen = open => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("menu-open", open);
    if (open) nav.querySelector("a")?.focus();
  };

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", e => {
    if (!nav.classList.contains("open")) return;
    if (e.key === "Escape") { setOpen(false); toggle.focus(); }
    if (e.key === "Tab") {
      const controls = [toggle, ...nav.querySelectorAll("a")];
      const index = controls.indexOf(document.activeElement);
      if (e.shiftKey && index === 0) { e.preventDefault(); controls.at(-1).focus(); }
      else if (!e.shiftKey && index === controls.length - 1) { e.preventDefault(); toggle.focus(); }
    }
  });
  window.matchMedia("(max-width: 760px)").addEventListener("change", () => setOpen(false));
}

// Destaca no menu a seção que está na tela
function setupActiveLink() {
  const links = document.querySelectorAll(".nav a");
  const sections = [...links].map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => observer.observe(s));
}

document.addEventListener("DOMContentLoaded", () => {
  setupMenu();
  setupActiveLink();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
