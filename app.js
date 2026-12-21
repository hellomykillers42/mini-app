const tg = window.Telegram.WebApp;

// Инициализация
tg.ready();
tg.expand();

// Данные пользователя
const user = tg.initDataUnsafe?.user;
const userNameEl = document.getElementById("user-name");
if (user) {
  const name = [user.first_name, user.last_name].filter(Boolean).join(" ");
  userNameEl.textContent = name || user.username || "Пользователь";
} else {
  userNameEl.textContent = "Гость";
}

// Тема
const themeInfoEl = document.getElementById("theme-info");
themeInfoEl.textContent = tg.colorScheme === "dark" ? "Тёмная" : "Светлая";

// Счётчик
let count = 0;
const counterEl = document.getElementById("counter");
const incrementBtn = document.getElementById("increment-btn");

incrementBtn.addEventListener("click", () => {
  count += 1;
  counterEl.textContent = count;
  tg.HapticFeedback.impactOccurred("light");
});

// Закрытие
const closeBtn = document.getElementById("close-btn");
closeBtn.addEventListener("click", () => {
  tg.close();
});
