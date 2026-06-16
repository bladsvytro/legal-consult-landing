/* main.js — навигация, калькулятор стоимости, reveal-анимации. */
"use strict";

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("nav-menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) { menu.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); } });
}

/* Калькулятор: базовая цена услуги × коэффициент сложности + срочность */
const calcForm = document.getElementById("calc-form");
if (calcForm) {
  const fmt = new Intl.NumberFormat("ru-RU");
  const totalEl = document.getElementById("calc-total");
  const recalc = () => {
    const base = Number(calcForm.service.value) || 0;
    const k = Number(calcForm.complexity.value) || 1;
    const urgent = Number(calcForm.urgent.value) || 0;
    totalEl.textContent = `${fmt.format(Math.round(base * k + urgent))} ₽`;
  };
  calcForm.addEventListener("input", recalc);
  recalc();
}

/* Reveal on scroll */
const reveals = document.querySelectorAll("[data-reveal]");
if (reveals.length && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((entries, obs) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); }
  }, { threshold: 0.12, rootMargin: "0px 0px -10% 0px" });
  reveals.forEach((el) => io.observe(el));
} else { reveals.forEach((el) => el.classList.add("is-visible")); }
