/* =========================================================
   ARU beauty studio — общий скрипт для всех страниц
   1) Список услуг (меняйте здесь — обновится везде)
   2) Шапка и мобильное меню
   3) Карусель услуг
   4) Прайс
   5) Форма записи
   ========================================================= */

document.documentElement.classList.add("js");

/* ---------- 1. Услуги ---------- */
/* Чтобы поставить своё фото: положите файл в папку images
   и замените ссылку, например: photo: "images/keratin.jpg" */

const SERVICES = [
  {
    id: "keratin",
    category: "Выпрямление и уход",
    name: "Кератиновое выпрямление",
    price: "от 25 000 ₸",
    time: "2,5–3 часа",
    desc: "Гладкие, блестящие и послушные волосы до 4 месяцев. Составы без формальдегида, подбираем под длину и плотность волос.",
    photo: "https://images.unsplash.com/photo-1785456390070-9960e3997066?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "nanoplasty",
    category: "Выпрямление и уход",
    name: "Нанопластика",
    price: "от 30 000 ₸",
    time: "3–4 часа",
    desc: "Мягкое выпрямление на кислотной основе без запаха. Волосы становятся ровными и плотными, а натуральный цвет не меняется.",
    photo: "https://images.unsplash.com/photo-1634449571017-5fecfd26ad76?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "botox",
    category: "Выпрямление и уход",
    name: "Ботокс для волос",
    price: "от 18 000 ₸",
    time: "2 часа",
    desc: "Глубокое восстановление пористых и осветлённых волос. Возвращает мягкость, плотность и блеск по всей длине.",
    photo: "https://images.unsplash.com/photo-1717160675489-7779f2c91999?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "polish",
    category: "Выпрямление и уход",
    name: "Полировка волос",
    price: "от 7 000 ₸",
    time: "1 час",
    desc: "Аккуратно убираем секущиеся кончики по всей длине без потери длины. Волосы выглядят гладкими и ухоженными.",
    photo: "https://images.unsplash.com/photo-1602549179763-ce6c9df961b7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "color",
    category: "Окрашивание",
    name: "Окрашивание в один тон",
    price: "от 20 000 ₸",
    time: "2–3 часа",
    desc: "Ровный глубокий цвет и закрашивание седины. Используем бережные красители и подбираем оттенок под тон кожи.",
    photo: "https://images.unsplash.com/photo-1554519934-e32b1629d9ee?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "airtouch",
    category: "Окрашивание",
    name: "Airtouch и балаяж",
    price: "от 40 000 ₸",
    time: "4–6 часов",
    desc: "Мягкие, естественные переходы цвета и эффект выгоревших на солнце волос. Отрастает красиво, без резкой границы.",
    photo: "https://images.unsplash.com/photo-1605980766335-d3a41c7332a1?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "haircut",
    category: "Стрижки и укладки",
    name: "Женская стрижка",
    price: "от 8 000 ₸",
    time: "1 час",
    desc: "Стрижка по форме лица и структуре волос, мытьё и укладка. Консультация мастера по уходу входит в стоимость.",
    photo: "https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "styling",
    category: "Стрижки и укладки",
    name: "Укладка",
    price: "от 6 000 ₸",
    time: "45 минут",
    desc: "Объёмная укладка на брашинг, голливудские волны или лёгкие локоны. Держится весь день.",
    photo: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "updo",
    category: "Стрижки и укладки",
    name: "Вечерняя причёска",
    price: "от 12 000 ₸",
    time: "1,5 часа",
    desc: "Собранные причёски для свадьбы, выпускного или праздника. Пробный вариант можно сделать заранее.",
    photo: "https://images.unsplash.com/photo-1774660810725-fb04e002003d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "extensions",
    category: "Наращивание",
    name: "Наращивание волос",
    price: "от 60 000 ₸",
    time: "3–5 часов",
    desc: "Капсульное и ленточное наращивание славянскими волосами. Подбираем цвет и длину так, чтобы граница была незаметна.",
    photo: "https://images.unsplash.com/photo-1785456463151-623876d5b7af?auto=format&fit=crop&w=800&q=80",
  },
];

/* Если фото не загрузилось — показываем мягкий градиент вместо «битой» картинки */
function guardImage(img) {
  const fail = () => img.parentElement.classList.add("no-photo");
  if (img.complete && img.naturalWidth === 0) fail();
  img.addEventListener("error", fail);
}

/* ---------- 2. Шапка и меню ---------- */

function initHeader() {
  const header = document.querySelector(".header");
  if (!header) return;

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 30);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = document.querySelector(".burger");
  if (burger) {
    burger.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      burger.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    document.querySelectorAll(".nav a").forEach((link) =>
      link.addEventListener("click", () => {
        document.body.classList.remove("nav-open");
        document.body.style.overflow = "";
      })
    );
  }
}

/* Плавное появление блоков при прокрутке */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- 3. Карусель услуг ---------- */

function initCarousel() {
  const root = document.querySelector("[data-carousel]");
  if (!root) return;

  const stage = root.querySelector(".carousel__stage");
  const dotsWrap = root.querySelector(".c-dots");
  const info = document.querySelector(".c-info");
  const total = SERVICES.length;
  let active = 0;
  let timer = null;

  // Создаём круги и точки
  const items = SERVICES.map((s, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "c-item";
    btn.setAttribute("aria-label", s.name);
    btn.innerHTML = `<img src="${s.photo}" alt="${s.name}" loading="lazy"><span class="c-item__name">${s.name}</span>`;
    btn.addEventListener("click", () => go(i));
    stage.appendChild(btn);
    guardImage(btn.querySelector("img"));
    return btn;
  });

  const dots = SERVICES.map((s, i) => {
    const d = document.createElement("button");
    d.type = "button";
    d.className = "c-dot";
    d.setAttribute("aria-label", `Услуга ${i + 1}: ${s.name}`);
    d.addEventListener("click", () => go(i));
    dotsWrap.appendChild(d);
    return d;
  });

  // Раскладка кругов: центр большой, по бокам — меньше и темнее
  function layout() {
    const w = stage.clientWidth;
    const mobile = w < 700;
    const pos = mobile ? [0, 0.44, 0.8] : [0, 0.27, 0.46];
    const scale = mobile ? [1, 0.6, 0.42] : [1, 0.62, 0.44];

    items.forEach((el, i) => {
      let o = i - active;
      if (o > total / 2) o -= total;
      if (o < -total / 2) o += total;
      const a = Math.abs(o);
      const step = Math.min(a, 2);
      const visible = mobile ? a <= 1 : a <= 2;
      const x = Math.sign(o) * pos[step] * w;
      const s = a > 2 ? 0.3 : scale[step];

      el.style.transform = `translate(-50%, -50%) translateX(${x}px) scale(${s})`;
      el.style.opacity = visible ? (a === 0 ? 1 : a === 1 ? 0.9 : 0.6) : 0;
      el.style.zIndex = 10 - a;
      el.style.pointerEvents = visible ? "auto" : "none";
      el.tabIndex = visible ? 0 : -1;
      el.classList.toggle("is-active", a === 0);
    });

    dots.forEach((d, i) => d.classList.toggle("is-active", i === active));
  }

  // Текст под каруселью меняется с мягкой анимацией
  function updateInfo(instant) {
    const s = SERVICES[active];
    const fill = () => {
      info.querySelector(".c-info__meta").textContent = `${s.category} · ${s.price} · ${s.time}`;
      info.querySelector(".c-info__title").textContent = s.name;
      info.querySelector(".c-info__desc").textContent = s.desc;
      info.querySelector(".c-info__link").href = `booking.html?service=${s.id}`;
    };
    if (instant) return fill();
    info.classList.add("is-changing");
    setTimeout(() => {
      fill();
      info.classList.remove("is-changing");
    }, 380);
  }

  function go(i, instant) {
    active = (i + total) % total;
    layout();
    updateInfo(instant);
  }

  const next = () => go(active + 1);
  const prev = () => go(active - 1);

  root.querySelector(".c-arrow--next").addEventListener("click", () => { next(); restart(); });
  root.querySelector(".c-arrow--prev").addEventListener("click", () => { prev(); restart(); });

  // Стрелки клавиатуры
  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { next(); restart(); }
    if (e.key === "ArrowLeft") { prev(); restart(); }
  });

  // Свайп на телефоне
  let startX = null;
  stage.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) {
      dx < 0 ? next() : prev();
      restart();
    }
    startX = null;
  });

  // Автоперелистывание каждые 5 секунд (пауза при наведении)
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function start() {
    if (reduce) return;
    stop();
    timer = setInterval(next, 5000);
  }
  function stop() {
    clearInterval(timer);
  }
  function restart() {
    start();
  }
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);

  window.addEventListener("resize", layout);
  go(0, true);
  start();
}

/* ---------- 4. Прайс (страница «Услуги») ---------- */

function initPrice() {
  const wrap = document.querySelector("[data-price]");
  if (!wrap) return;

  const groups = [...new Set(SERVICES.map((s) => s.category))];
  wrap.innerHTML = groups
    .map(
      (g) => `
      <div class="price__group reveal">
        <h3>${g}</h3>
        ${SERVICES.filter((s) => s.category === g)
          .map(
            (s) => `
          <a class="price__row" href="booking.html?service=${s.id}">
            <span class="price__name">${s.name}</span>
            <span class="price__cost">${s.price}</span>
            <span class="price__time">${s.time}</span>
          </a>`
          )
          .join("")}
      </div>`
    )
    .join("");
}

/* ---------- 5. Форма записи ---------- */

function initBooking() {
  const form = document.querySelector("#booking-form");
  if (!form) return;

  const select = form.querySelector("#service");
  const hint = form.querySelector(".service-hint");
  const dateInput = form.querySelector("#date");
  const timeSelect = form.querySelector("#time");
  const phone = form.querySelector("#phone");
  const success = document.querySelector(".success");

  // Список услуг по группам
  const groups = [...new Set(SERVICES.map((s) => s.category))];
  select.innerHTML =
    `<option value="">Выберите услугу</option>` +
    groups
      .map(
        (g) =>
          `<optgroup label="${g}">${SERVICES.filter((s) => s.category === g)
            .map((s) => `<option value="${s.id}">${s.name}</option>`)
            .join("")}</optgroup>`
      )
      .join("");

  // Если пришли со страницы услуг — услуга уже выбрана
  const fromUrl = new URLSearchParams(location.search).get("service");
  if (fromUrl && SERVICES.some((s) => s.id === fromUrl)) select.value = fromUrl;

  const showHint = () => {
    const s = SERVICES.find((x) => x.id === select.value);
    hint.textContent = s ? `${s.price} · ${s.time}` : "";
  };
  select.addEventListener("change", showHint);
  showHint();

  // Дата: не раньше сегодняшнего дня
  const today = new Date();
  const iso = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  dateInput.min = iso(today);

  // Время: с 10:00 до 20:00, прошедшие часы сегодня недоступны
  function fillTimes() {
    const isToday = dateInput.value === iso(new Date());
    const nowH = new Date().getHours() + new Date().getMinutes() / 60;
    let html = `<option value="">Выберите время</option>`;
    for (let h = 10; h <= 20; h += 0.5) {
      const label = `${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`;
      const disabled = isToday && h <= nowH + 1;
      html += `<option value="${label}" ${disabled ? "disabled" : ""}>${label}</option>`;
    }
    timeSelect.innerHTML = html;
  }
  dateInput.addEventListener("change", fillTimes);
  fillTimes();

  // Маска телефона: +7 (777) 123-45-67
  phone.addEventListener("input", () => {
    let d = phone.value.replace(/\D/g, "");
    if (d.startsWith("8")) d = "7" + d.slice(1);
    if (!d.startsWith("7")) d = "7" + d;
    d = d.slice(0, 11);
    let out = "+7";
    if (d.length > 1) out += " (" + d.slice(1, 4);
    if (d.length >= 4) out += ")";
    if (d.length > 4) out += " " + d.slice(4, 7);
    if (d.length > 7) out += "-" + d.slice(7, 9);
    if (d.length > 9) out += "-" + d.slice(9, 11);
    phone.value = out;
  });

  // Проверка полей
  const rules = {
    name: (v) => (v.trim().length >= 2 ? "" : "Введите имя"),
    phone: (v) => (v.replace(/\D/g, "").length === 11 ? "" : "Введите номер полностью"),
    service: (v) => (v ? "" : "Выберите услугу"),
    date: (v) => (v ? "" : "Выберите дату"),
    time: (v) => (v ? "" : "Выберите время"),
  };

  function check(id) {
    const input = form.querySelector("#" + id);
    const field = input.closest(".field");
    const msg = rules[id](input.value);
    field.classList.toggle("has-error", !!msg);
    field.querySelector(".field__error").textContent = msg;
    return !msg;
  }

  Object.keys(rules).forEach((id) =>
    form.querySelector("#" + id).addEventListener("blur", () => check(id))
  );

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = Object.keys(rules).map(check).every(Boolean);
    const agree = form.querySelector("#agree");
    agree.closest(".check").style.color = agree.checked ? "" : "#f0a58f";
    if (!ok || !agree.checked) return;

    const s = SERVICES.find((x) => x.id === select.value);
    const date = new Date(dateInput.value).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      weekday: "long",
    });

    /* Здесь заявку можно отправить в Telegram-бота или на почту.
       Сейчас она только показывается на экране. */

    success.querySelector("[data-s-name]").textContent = form.querySelector("#name").value.trim();
    success.querySelector("[data-s-service]").textContent = s.name;
    success.querySelector("[data-s-date]").textContent = `${date}, ${timeSelect.value}`;
    success.querySelector("[data-s-phone]").textContent = phone.value;

    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.querySelector("[data-new-booking]").addEventListener("click", () => {
    form.reset();
    showHint();
    fillTimes();
    success.hidden = true;
    form.hidden = false;
  });
}

/* ---------- Запуск ---------- */

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initCarousel();
  initPrice();
  initBooking();
  initReveal();
  document.querySelectorAll(".about__photo img, .booking__circle img").forEach(guardImage);
});
