// Petit utilitaire : n'exécute le code que si l'élément existe
const $ = id => document.getElementById(id);

// ===== Mode clair / mode sombre noir et rouge =====
const root = document.documentElement;
const themeBtn = $("themeToggle");
function applyTheme(theme) {
  root.dataset.theme = theme;
  if (themeBtn) {
    const dark = theme === "dark";
    themeBtn.querySelector(".theme-label").textContent = dark ? "Mode clair" : "Mode sombre";
    themeBtn.setAttribute("aria-label", dark ? "Passer en mode clair" : "Passer en mode sombre");
  }
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch {}
applyTheme(saved === "dark" ? "dark" : "light");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch {}
  });
}

// ===== Menu mobile =====
const burger = $("burger");
const navLinks = $("navLinks");
if (burger && navLinks) {
  burger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  navLinks.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    })
  );
}

// ===== Bordure de la barre de navigation au défilement =====
const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 10), { passive: true });

// ===== Menu déroulant des CV =====
const cvBtn = $("cvBtn");
const cvMenu = $("cvMenu");
if (cvBtn && cvMenu) {
  cvBtn.addEventListener("click", e => {
    e.stopPropagation();
    const open = cvMenu.classList.toggle("open");
    cvBtn.setAttribute("aria-expanded", open);
  });
  document.addEventListener("click", () => {
    cvMenu.classList.remove("open");
    cvBtn.setAttribute("aria-expanded", "false");
  });
}

// ===== Titre qui alterne =====
const roleEl = $("roleRotate");
if (roleEl) {
  const roles = ["Data Analyst", "AI Engineer", "Data Engineer"];
  let i = 0;
  setInterval(() => {
    roleEl.classList.add("swap");
    setTimeout(() => {
      i = (i + 1) % roles.length;
      roleEl.textContent = roles[i];
      roleEl.classList.remove("swap");
    }, 300);
  }, 2800);
}

// ===== Compteurs des chiffres clés =====
document.querySelectorAll("[data-count]").forEach(el => {
  const target = +el.dataset.count;
  const start = performance.now() + 400;
  const tick = now => {
    const p = Math.max(0, Math.min((now - start) / 1400, 1));
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  setTimeout(() => { el.textContent = target; }, 2000); // valeur finale garantie
});

// ===== Apparition des blocs au défilement =====
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// ===== Lien actif dans la navigation =====
if (navLinks) {
  const links = [...navLinks.querySelectorAll("a")];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main [id]").forEach(s => spy.observe(s));
}

// ===== Copier l'e-mail =====
const toast = $("toast");
const copyBtn = $("copyMail");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    let msg = "Adresse copiée ✔";
    try { await navigator.clipboard.writeText(copyBtn.dataset.mail); }
    catch { msg = copyBtn.dataset.mail; }
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  });
}

// ===== Année du pied de page =====
const year = $("year");
if (year) year.textContent = new Date().getFullYear();
