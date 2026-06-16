# ⚖ Лекс·Защита — лендинг юридической фирмы

Строгий, «премиальный» лендинг для юриста/юрфирмы: тёмно-синий hero с латунным
акцентом, типографика с засечками (Lora), **калькулятор стоимости услуги**,
фирменная секция **«Как мы ведём дело» (таймлайн)**, команда юристов, блок
**документов (PDF)**, отзывы и форма заявки с отправкой через **Web3Forms** и
всплывашкой «перезвоним за 15 минут».

> Стек: **HTML5 + CSS3 (Custom Properties, Grid/Flex) + vanilla JS** · Google Fonts (Lora/Inter).

![Превью](assets/img/og-cover.png)

## ✨ Особенности (изюминка отрасли)
- 🎩 Премиальный тёмно-синий hero + латунный (`#b8964f`) акцент, засечки в заголовках — доверие и солидность.
- 🧭 **Таймлайн «этапы дела»** (консультация → договор → работа → результат) — фирменный элемент консалтинга.
- 🧮 Калькулятор стоимости: услуга × сложность + срочность (vanilla JS).
- 📄 Блок документов: реальные **PDF** (договор-оферта, согласие на ПДн по 152-ФЗ, прайс) — скачиваются.
- 📈 Trust-бар с метриками (выигранных дел, лет практики, % успеха).
- ✉️ Форма через **Web3Forms** (без бэкенда) + резервный mailto; модалка «перезвоним за 15 минут».
- 🔍 SEO: OG, JSON-LD `LegalService`, sitemap, robots, manifest. Google Analytics — заготовка в `<head>` (раскомментировать).
- ♿ Доступность WCAG 2.2, адаптив mobile-first.

## 📨 Подключение формы (Web3Forms — бесплатно, без сервера)
1. Зайдите на [web3forms.com](https://web3forms.com), введите свой email → получите **Access Key**.
2. Вставьте ключ в `js/form.js`:
   ```js
   const ACCESS_KEY = "ваш-ключ-сюда";
   ```
3. Готово — заявки приходят на вашу почту. Бесплатно до 250 заявок/мес, без карты.
   Если сервис недоступен, форма откроет почтовый клиент (резервный mailto).

## 📊 Google Analytics
В `<head>` лежит закомментированный сниппет GA4. Раскомментируйте и замените
`G-XXXXXXXXXX` на ваш Measurement ID.

## 🚀 Деплой на GitHub Pages
```powershell
cd "путь\к\legal-consult-landing"
git init && git add . && git commit -m "Initial commit: лендинг юрфирмы"
git branch -M main
git remote add origin https://github.com/bladsvytro/legal-consult-landing.git
git push -u origin main
```
Затем **Settings → Pages → Source: GitHub Actions**. Сайт:
`https://bladsvytro.github.io/legal-consult-landing/`. Подробная пошаговая
инструкция (для нулевого опыта) — в README проекта `construction-landing`.

## 🧪 Локально
```powershell
python -m http.server 5500   # http://localhost:5500
```

## 📝 Заменить под клиента
- Название фирмы, телефон, email, адрес и координаты карты.
- Цены в калькуляторе и прайс-PDF, состав команды, тексты отзывов.
- `ACCESS_KEY` (Web3Forms) и `G-XXXXXXXXXX` (GA).

## 📄 Лицензия
MIT — см. [LICENSE](LICENSE).
