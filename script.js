// ── Задача 01: Карточки фруктов ───────────────────────────────

var fruits   = ["🍎 Яблоко", "🍌 Банан", "🍊 Апельсин", "🍇 Виноград"];
var t2Cards  = document.getElementById("t2-cards");
var t2Output = document.getElementById("t2-output");

function drawFruits() {
  t2Cards.innerHTML = "";

  fruits.forEach(function (fruit) {
    var el = document.createElement("div");
    el.className = "fruit-card";
    el.textContent = fruit;

    el.addEventListener("click", function () {
      document.querySelectorAll("#t2-cards .fruit-card").forEach(function (c) {
        c.classList.remove("active");
      });
      el.classList.add("active");
      t2Output.textContent = "Выбрано: " + fruit;
    });

    t2Cards.appendChild(el);
  });
}

drawFruits();


// ── Задача 02: Три кнопки — один счётчик ─────────────────────

var t3Count   = 0;
var t3Display = document.getElementById("t3-display");

function updateCounter() {
  t3Display.textContent = t3Count;
}

document.getElementById("t3-p1").addEventListener("click", function () {
  t3Count += 1;
  updateCounter();
});

document.getElementById("t3-p5").addEventListener("click", function () {
  t3Count += 5;
  updateCounter();
});

document.getElementById("t3-p10").addEventListener("click", function () {
  t3Count += 10;
  updateCounter();
});

document.getElementById("t3-reset").addEventListener("click", function () {
  t3Count = 0;
  updateCounter();
});


// ── Задача 03: Тёмный режим карточки ─────────────────────────

var t4Card = document.getElementById("t4-card");
var t4Text = document.getElementById("t4-text");

t4Card.addEventListener("click", function () {
  t4Card.classList.toggle("dark");
  if (t4Card.classList.contains("dark")) {
    t4Text.textContent = "🌙 Тёмная — нажми ещё раз";
  } else {
    t4Text.textContent = "☀️ Светлая — нажми меня";
  }
});


// ── Задача 04: Список с кнопкой удаления ─────────────────────

var t5Tasks = [
  { id: 1, text: "Решить задачи 1–4" },
  { id: 2, text: "Повторить preventDefault" },
  { id: 3, text: "Разобрать stopPropagation" },
];

var t5List = document.getElementById("t5-list");
var t5Log  = document.getElementById("t5-log");

function drawT5() {
  t5List.innerHTML = "";

  t5Tasks.forEach(function (task) {
    var row  = document.createElement("div");
    var span = document.createElement("span");
    var btn  = document.createElement("button");

    row.className  = "task-row";
    btn.className  = "del-btn";
    span.textContent = task.text;
    btn.textContent  = "✕";

    btn.addEventListener("click", function (e) {
      e.stopPropagation();                               // не всплываем до row
      t5Tasks = t5Tasks.filter(function (t) { return t.id !== task.id; });
      t5Log.textContent = "🗑 Удалено: " + task.text;
      drawT5();
    });

    row.addEventListener("click", function () {
      t5Log.textContent = "✅ Выбрана задача: " + task.text;
    });

    row.appendChild(span);
    row.appendChild(btn);
    t5List.appendChild(row);
  });
}

drawT5();


// ── Задача 05: Палитра цветов ─────────────────────────────────

var colors     = ["#b55e3c", "#4a7c59", "#5060c0", "#d4a017", "#555555"];
var t7Swatches = document.getElementById("t7-swatches");
var t7Preview  = document.getElementById("t7-preview");

colors.forEach(function (color) {
  var el = document.createElement("div");
  el.className  = "swatch";
  el.style.background = color;

  el.addEventListener("click", function () {
    document.querySelectorAll(".swatch").forEach(function (s) {
      s.classList.remove("active");
    });
    el.classList.add("active");
    t7Preview.style.background = color;
    t7Preview.textContent = color;
  });

  t7Swatches.appendChild(el);
});


// ── Задача 06: Добавить в список ─────────────────────────────

var t8Items = ["Первый элемент"];
var t8Form  = document.getElementById("t8-form");
var t8Input = document.getElementById("t8-input");
var t8List  = document.getElementById("t8-list");

function drawT8() {
  t8List.innerHTML = "";
  t8Items.forEach(function (item) {
    var el = document.createElement("div");
    el.className  = "item-row";
    el.textContent = item;
    t8List.appendChild(el);
  });
}

t8Form.addEventListener("submit", function (e) {
  e.preventDefault();
  var val = t8Input.value.trim();
  if (val === "") return;
  t8Items.push(val);
  t8Input.value = "";
  drawT8();
});

drawT8();


// ── Задача 07: Одинарный и двойной клик ──────────────────────

var t9Notes = [
  { id: 1, text: "📌 Первая заметка" },
  { id: 2, text: "📌 Вторая заметка" },
  { id: 3, text: "📌 Третья заметка" },
  { id: 4, text: "📌 Четвёртая заметка" },
];

var t9List = document.getElementById("t9-list");

function drawT9() {
  t9List.innerHTML = "";

  t9Notes.forEach(function (note) {
    var el = document.createElement("div");
    el.className  = "task-row";
    el.textContent = note.text;

    el.addEventListener("click", function () {
      document.querySelectorAll("#t9-list .task-row").forEach(function (r) {
        r.classList.remove("selected");
      });
      el.classList.add("selected");
    });

    el.addEventListener("dblclick", function () {
      t9Notes = t9Notes.filter(function (n) { return n.id !== note.id; });
      drawT9();
    });

    t9List.appendChild(el);
  });
}

drawT9();


// ── Задача 08: Безопасные ссылки ─────────────────────────────

var safeLinks = [
  { name: "Google",    href: "https://google.com" },
  { name: "YouTube",   href: "https://youtube.com" },
  { name: "Wikipedia", href: "https://wikipedia.org" },
];

var t10Cards = document.getElementById("t10-cards");
var t10Log   = document.getElementById("t10-log");

safeLinks.forEach(function (link) {
  var card = document.createElement("div");
  var a    = document.createElement("a");

  card.className = "link-card";
  a.href         = link.href;
  a.textContent  = link.name;

  a.addEventListener("click", function (e) {
    e.preventDefault();
    t10Log.textContent = "🚫 Переход заблокирован: " + link.href;
  });

  card.appendChild(a);
  t10Cards.appendChild(card);
});


// ── Задача 09: Выпадающее меню ────────────────────────────────

var menuItems    = ["Профиль", "Настройки", "Помощь", "Выйти"];
var t11Toggle    = document.getElementById("t11-toggle");
var t11Menu      = document.getElementById("t11-menu");
var t11Selected  = document.getElementById("t11-selected");

menuItems.forEach(function (item) {
  var el = document.createElement("div");
  el.className  = "dropdown-item";
  el.textContent = item;

  el.addEventListener("click", function () {
    t11Selected.textContent = "Выбрано: " + item;
    t11Menu.classList.remove("open");
  });

  t11Menu.appendChild(el);
});

t11Toggle.addEventListener("click", function (e) {
  e.stopPropagation();
  t11Menu.classList.toggle("open");
});

t11Menu.addEventListener("click", function (e) {
  e.stopPropagation();                                   // пункты закрывают сами себя выше
});

document.addEventListener("click", function () {
  t11Menu.classList.remove("open");
});


// ── Задача 10: Карточки стран с деталями ─────────────────────

var countries = [
  { id: 1, name: "🇰🇿 Казахстан", capital: "Астана",  population: "19 млн" },
  { id: 2, name: "🇷🇺 Россия",     capital: "Москва",  population: "144 млн" },
  { id: 3, name: "🇩🇪 Германия",   capital: "Берлин",  population: "83 млн" },
  { id: 4, name: "🇯🇵 Япония",     capital: "Токио",   population: "125 млн" },
];

var t12SelectedId = null;
var t12Cards  = document.getElementById("t12-cards");
var t12Detail = document.getElementById("t12-detail");

function drawCountries() {
  t12Cards.innerHTML = "";

  countries.forEach(function (country) {
    var el = document.createElement("div");
    el.className  = "country-card" + (country.id === t12SelectedId ? " active" : "");
    el.textContent = country.name;

    el.addEventListener("click", function () {
      t12SelectedId = country.id;
      drawCountries();
      t12Detail.innerHTML =
        "<strong>" + country.name + "</strong><br>" +
        "🏙 Столица: " + country.capital + "<br>" +
        "👥 Население: " + country.population;
    });

    t12Cards.appendChild(el);
  });
}

drawCountries();
