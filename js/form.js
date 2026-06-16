/* form.js — заявка на консультацию через Web3Forms (бесплатно, без бэкенда).
 *
 * Web3Forms (https://web3forms.com): получите бесплатный Access Key (вводите свой
 * email — придёт ключ), вставьте его в ACCESS_KEY ниже. Заявки приходят на почту.
 * Бесплатный тариф: 250 заявок/мес, без привязки карты. Спам-защита (honeypot + hCaptcha опц.).
 *
 * После отправки показываем модалку «перезвоним за 15 минут». Без перезагрузки (fetch).
 */
"use strict";

const ACCESS_KEY = "YOUR-WEB3FORMS-ACCESS-KEY"; // ← вставьте ключ с web3forms.com

const form = document.getElementById("lead-form");
const modal = document.getElementById("thanks-modal");
const modalClose = document.getElementById("thanks-close");

function showError(field, show) {
  const wrap = field.closest(".field");
  const err = wrap?.querySelector(".field__err");
  if (wrap) wrap.toggleAttribute("data-invalid", show);
  if (err) err.hidden = !show;
  field.toggleAttribute("aria-invalid", show);
}
const validPhone = (v) => { const d = v.replace(/\D/g, ""); return d.length >= 10 && d.length <= 15; };
function openModal() { if (typeof modal?.showModal === "function") modal.showModal(); else alert("Заявка принята! Перезвоним в течение 15 минут."); }
modalClose?.addEventListener("click", () => modal.close());
modal?.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = form.elements.name, phone = form.elements.phone;
  let ok = true;
  if (!name.value.trim()) { showError(name, true); ok = false; } else showError(name, false);
  if (!validPhone(phone.value)) { showError(phone, true); ok = false; } else showError(phone, false);
  if (form.elements.botcheck?.checked) { openModal(); return; } // honeypot
  if (!ok) { (name.value ? phone : name).focus(); return; }

  const btn = form.querySelector("button[type=submit]");
  const original = btn.textContent; btn.disabled = true; btn.textContent = "Отправляем…";

  const payload = {
    access_key: ACCESS_KEY,
    subject: "Заявка на консультацию — Лекс·Защита",
    from_name: "Сайт Лекс·Защита",
    name: name.value,
    phone: phone.value,
    question: form.elements.question.value || "—",
  };

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message || "error");
    form.reset();
    openModal();
  } catch (err) {
    // Резервный канал: почта, чтобы заявка не потерялась
    const body = encodeURIComponent(`Имя: ${name.value}\nТелефон: ${phone.value}\nВопрос: ${form.elements.question.value || "—"}`);
    window.location.href = `mailto:info@leks-zashita.ru?subject=${encodeURIComponent("Заявка на консультацию")}&body=${body}`;
  } finally {
    btn.disabled = false; btn.textContent = original;
  }
});
