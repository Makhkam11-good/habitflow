// HabitFlow · Today screen. Mirrors the Figma prototype logic:
// done1..3 -> habit.done, doneCount -> count, showUndo -> snackbar, allDone -> banner + amber ring.
(() => {
  const STR = {
    en: { greetMorning: "Good morning, Aruzhan", greetDay: "Good afternoon, Aruzhan", greetEvening: "Good evening, Aruzhan",
      title: "Today", progressLabel: "habits done", of: (n, t) => `${n} of ${t} done`, streak: n => `${n}-day streak`,
      allDone: "All done for today!", allDoneSub: "Great job. See you tomorrow.", yourHabits: "Your habits",
      addHabit: "New habit", marked: "Marked as done", undo: "Undo", theme: "Dark theme",
      tabToday: "Today", tabHabits: "Habits", tabStats: "Stats", tabProfile: "Profile",
      days: n => `${n} days`, daily: "Every day", week: (n, t) => `${n} of ${t} this week`,
      habits: { study: "Study 1 hour", water: "Drink 8 glasses", gym: "Gym" }, locale: "en-GB" },
    ru: { greetMorning: "Доброе утро, Аружан", greetDay: "Добрый день, Аружан", greetEvening: "Добрый вечер, Аружан",
      title: "Сегодня", progressLabel: "привычек выполнено", of: (n, t) => `${n} из ${t} выполнено`, streak: n => `Серия ${n} дн.`,
      allDone: "Всё готово на сегодня!", allDoneSub: "Отлично. До завтра.", yourHabits: "Мои привычки",
      addHabit: "Новая привычка", marked: "Отмечено", undo: "Отменить", theme: "Тёмная тема",
      tabToday: "Сегодня", tabHabits: "Привычки", tabStats: "Статистика", tabProfile: "Профиль",
      days: n => `${n} дн.`, daily: "Каждый день", week: (n, t) => `${n} из ${t} на этой неделе`,
      habits: { study: "Учёба 1 час", water: "Выпить 8 стаканов", gym: "Спортзал" }, locale: "ru-RU" },
    kk: { greetMorning: "Қайырлы таң, Аружан", greetDay: "Қайырлы күн, Аружан", greetEvening: "Қайырлы кеш, Аружан",
      title: "Бүгін", progressLabel: "әдет орындалды", of: (n, t) => `${t}-тен ${n} орындалды`, streak: n => `${n} күндік серия`,
      allDone: "Бүгінге бәрі орындалды!", allDoneSub: "Керемет. Ертеңге дейін.", yourHabits: "Менің әдеттерім",
      addHabit: "Жаңа әдет", marked: "Белгіленді", undo: "Болдырмау", theme: "Қараңғы тақырып",
      tabToday: "Бүгін", tabHabits: "Әдеттер", tabStats: "Статистика", tabProfile: "Профиль",
      days: n => `${n} күн`, daily: "Күн сайын", week: (n, t) => `Осы аптада ${t}-тен ${n}`,
      habits: { study: "1 сағат оқу", water: "8 стақан су ішу", gym: "Спортзал" }, locale: "kk-KZ" }
  };
  const ICONS = {
    study: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    water: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    gym: '<path d="M3 10v4M6.5 7v10M17.5 7v10M21 10v4M6.5 12h11"/>'
  };
  const FLAME = '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>';
  const CHECK = '<path d="M20 6 9 17l-5-5"/>';

  // Seed data matches the Figma screens: streaks before today's check-in.
  const HABITS = [
    { id: "study", streak: 12, type: "daily" },
    { id: "water", streak: 5, type: "daily" },
    { id: "gym", weekDone: 2, weekTarget: 3, type: "weekly" }
  ];
  const BASE_STREAK = 12;
  const KEY = "habitflow-today-v1";
  const today = new Date().toISOString().slice(0, 10);

  const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
  const state = {
    lang: saved.lang || (navigator.language || "en").slice(0, 2).replace("kz", "kk"),
    theme: saved.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
    done: saved.date === today ? saved.done : {},
    last: null
  };
  if (!STR[state.lang]) state.lang = "en";

  const $ = s => document.querySelector(s);
  const list = $("#habitList"), snackbar = $("#snackbar");
  let snackTimer;

  const save = () => localStorage.setItem(KEY, JSON.stringify({ lang: state.lang, theme: state.theme, date: today, done: state.done }));
  const count = () => HABITS.filter(h => state.done[h.id]).length;

  function renderHabits(t) {
    list.innerHTML = "";
    for (const h of HABITS) {
      const done = !!state.done[h.id];
      const meta = h.type === "daily"
        ? `${t.days(h.streak + (done ? 1 : 0))} · ${t.daily}`
        : t.week(h.weekDone + (done ? 1 : 0), h.weekTarget);
      const li = document.createElement("li");
      li.innerHTML = `
        <button type="button" class="habit" aria-pressed="${done}" data-id="${h.id}">
          <span class="habit__tile"><svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[h.id]}</svg></span>
          <span class="habit__text">
            <span class="habit__name">${t.habits[h.id]}</span>
            <span class="habit__meta"><svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon" viewBox="0 0 24 24" aria-hidden="true">${FLAME}</svg>${meta}</span>
          </span>
          <span class="habit__check"><svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true">${CHECK}</svg></span>
        </button>`;
      list.appendChild(li);
    }
  }

  function render() {
    const t = STR[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dataset.theme = state.theme;
    const h = new Date().getHours();
    const map = { greeting: h < 12 ? t.greetMorning : h < 18 ? t.greetDay : t.greetEvening,
      title: t.title, progressLabel: t.progressLabel, allDone: t.allDone, allDoneSub: t.allDoneSub,
      yourHabits: t.yourHabits, addHabit: t.addHabit, marked: t.marked, undo: t.undo, theme: t.theme,
      tabToday: t.tabToday, tabHabits: t.tabHabits, tabStats: t.tabStats, tabProfile: t.tabProfile };
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = map[el.dataset.i18n]; });
    $("#date").textContent = new Intl.DateTimeFormat(t.locale, { weekday: "short", day: "numeric", month: "long" }).format(new Date());
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-checked", String(b.dataset.lang === state.lang)));
    $("#themeBtn").setAttribute("aria-pressed", String(state.theme === "dark"));

    const n = count(), total = HABITS.length, all = n === total;
    const C = 2 * Math.PI * 52;
    const ring = $("#ringValue");
    ring.style.strokeDasharray = C;
    ring.style.strokeDashoffset = C * (1 - n / total);
    $(".ring").classList.toggle("is-complete", all);
    $("#ringText").textContent = `${n}/${total}`;
    $("#progressValue").textContent = t.of(n, total);
    $("#streakText").textContent = t.streak(BASE_STREAK + (n > 0 ? 1 : 0));
    $("#habitCount").textContent = total;
    $("#banner").hidden = !all;
    renderHabits(t);
  }

  function showUndo(id) {
    state.last = id;
    snackbar.hidden = false;
    clearTimeout(snackTimer);
    snackTimer = setTimeout(hideUndo, 5000);
  }
  function hideUndo() { snackbar.hidden = true; state.last = null; }

  list.addEventListener("click", e => {
    const btn = e.target.closest(".habit");
    if (!btn) return;
    const id = btn.dataset.id;
    if (state.done[id]) { delete state.done[id]; hideUndo(); }          // tap again = undo (same as prototype)
    else { state.done[id] = true; count() === HABITS.length ? hideUndo() : showUndo(id); }
    save(); render();
    list.querySelector(`[data-id="${id}"]`).focus();
  });
  $("#undoBtn").addEventListener("click", () => {
    if (state.last) { delete state.done[state.last]; save(); }
    hideUndo(); render();
  });
  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => { state.lang = b.dataset.lang; save(); render(); }));
  $("#themeBtn").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; save(); render(); });
  document.querySelectorAll("[data-soon]").forEach(a => a.addEventListener("click", e => e.preventDefault()));
  $("#newHabit").addEventListener("click", () => {});

  render();
})();
