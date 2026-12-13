// HabitFlow · key scenario prototype.
// Guest onboarding -> Today (one-tap check-in, Undo 5 s, grace day) -> Stats -> Partner -> Profile (theme, language).
// Same logic and tokens as the Figma Variables prototype (page 07).
(() => {
  const I = {
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    chart: '<path d="M3 3v18h18"/><path d="M8 17v-6M13 17V7M18 17v-4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    more: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
    study: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    water: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    gym: '<path d="M3 10v4M6.5 7v10M17.5 7v10M21 10v4M6.5 12h11"/>',
    walk: '<path d="M13 4a1 1 0 1 0 2 0 1 1 0 1 0-2 0M10 22l2-7 3 3v4M7 13l2-4 4-1 3 3 3 1"/>',
    sleep: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'
  };
  const svg = (n, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

  const S = {
    en: {
      locale: "en-GB", name: "Aruzhan",
      welcome: "Small habits, every day", welcomeSub: "Track up to three habits with one tap a day. No account needed to start.",
      chooseLang: "Choose your language", start: "Get started", next: "Continue", back: "Back", skip: "Skip",
      step: (n) => `Step ${n} of 3`,
      pickTitle: "Pick 1 to 3 habits", pickSub: "Start small. Research shows a new habit takes about 66 days to feel automatic, so fewer habits stick better.",
      picked: (n) => `${n} of 3 selected`,
      remindTitle: "When should we remind you?", remindSub: "One gentle reminder a day. You can change it later.",
      noRemind: "No reminder",
      morning: "Good morning", afternoon: "Good afternoon", evening: "Good evening",
      today: "Today", habitsDone: "habits done", of: (n, t) => `${n} of ${t} done`, streak: (n) => `${n}-day streak`,
      allDone: "All done for today!", allDoneSub: "Great job. See you tomorrow.", yourHabits: "Your habits",
      marked: "Marked as done", undo: "Undo", skipped: "Grace day used", days: (n) => `${n} days`, daily: "Every day",
      graceChip: "Grace day", options: (h) => `Options for ${h}`,
      graceTitle: "Skip today without losing the streak?", graceText: (n) => `You have ${n} grace day left this week. Your streak stays.`,
      graceNone: "No grace days left this week. Missing one day still won't erase your progress.",
      useGrace: "Use grace day", notNow: "Not now",
      tabs: ["Today", "Stats", "Partner", "Profile"],
      stats: "Stats", week: "Week", month: "Month", completion: "Completion", best: "Best streak", grace: "Grace days",
      last7: "Last 7 days", last4: "Last 4 weeks", legendDone: "Done", legendAll: "All done", legendGrace: "Grace day",
      perHabit: "By habit", wk: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], weeks: (n) => `W${n}`,
      partner: "Partner", noPartner: "Habits stick better together", noPartnerSub: "Invite one friend. They only see the habits you share and this week's progress.",
      invite: "Invite a partner", inviteSent: "Dana accepted your invite",
      partnerName: "Dana", partnerWeek: "This week: 15 of 18 check-ins", shared: "Shared habits", you: "You",
      cheer: "Send a cheer", cheerSent: "Cheer sent", leave: "Leave partnership",
      profile: "Profile", darkTheme: "Dark theme", language: "Language", reminder: "Reminder", privacy: "Shared with partner",
      privacyVal: "Only shared habits", reset: "Restart demo", guest: "Guest mode",
      habit: { study: "Study 1 hour", water: "Drink 8 glasses", gym: "Gym 3 times a week", walk: "Walk 20 minutes", sleep: "Sleep by 23:00" },
      sub: { study: "Every day", water: "Every day", gym: "3 times a week", walk: "Every day", sleep: "Every day" }
    },
    ru: {
      locale: "ru-RU", name: "Аружан",
      welcome: "Маленькие привычки каждый день", welcomeSub: "Отмечайте до трёх привычек одним нажатием в день. Начать можно без аккаунта.",
      chooseLang: "Выберите язык", start: "Начать", next: "Продолжить", back: "Назад", skip: "Пропустить",
      step: (n) => `Шаг ${n} из 3`,
      pickTitle: "Выберите от 1 до 3 привычек", pickSub: "Начните с малого. По исследованиям, новой привычке нужно около 66 дней, чтобы стать автоматической, поэтому меньше привычек приживается лучше.",
      picked: (n) => `Выбрано ${n} из 3`,
      remindTitle: "Когда напомнить?", remindSub: "Одно мягкое напоминание в день. Время можно поменять позже.",
      noRemind: "Без напоминания",
      morning: "Доброе утро", afternoon: "Добрый день", evening: "Добрый вечер",
      today: "Сегодня", habitsDone: "привычек выполнено", of: (n, t) => `${n} из ${t} выполнено`, streak: (n) => `Серия ${n} дн.`,
      allDone: "Всё готово на сегодня!", allDoneSub: "Отлично. До завтра.", yourHabits: "Мои привычки",
      marked: "Отмечено", undo: "Отменить", skipped: "Использован день отдыха", days: (n) => `${n} дн.`, daily: "Каждый день",
      graceChip: "День отдыха", options: (h) => `Действия: ${h}`,
      graceTitle: "Пропустить сегодня и сохранить серию?", graceText: (n) => `На этой неделе осталось дней отдыха: ${n}. Серия сохранится.`,
      graceNone: "Дни отдыха на этой неделе закончились. Один пропуск всё равно не обнулит прогресс.",
      useGrace: "Взять день отдыха", notNow: "Не сейчас",
      tabs: ["Сегодня", "Статистика", "Партнёр", "Профиль"],
      stats: "Статистика", week: "Неделя", month: "Месяц", completion: "Выполнено", best: "Лучшая серия", grace: "Дни отдыха",
      last7: "Последние 7 дней", last4: "Последние 4 недели", legendDone: "Выполнено", legendAll: "Всё выполнено", legendGrace: "День отдыха",
      perHabit: "По привычкам", wk: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"], weeks: (n) => `Н${n}`,
      partner: "Партнёр", noPartner: "Вместе привычки держатся лучше", noPartnerSub: "Пригласите одного друга. Он увидит только общие привычки и прогресс за неделю.",
      invite: "Пригласить партнёра", inviteSent: "Дана приняла приглашение",
      partnerName: "Дана", partnerWeek: "На этой неделе: 15 из 18 отметок", shared: "Общие привычки", you: "Вы",
      cheer: "Поддержать", cheerSent: "Поддержка отправлена", leave: "Выйти из партнёрства",
      profile: "Профиль", darkTheme: "Тёмная тема", language: "Язык", reminder: "Напоминание", privacy: "Видно партнёру",
      privacyVal: "Только общие привычки", reset: "Начать демо заново", guest: "Гостевой режим",
      habit: { study: "Учёба 1 час", water: "Выпить 8 стаканов", gym: "Спортзал 3 раза в неделю", walk: "Прогулка 20 минут", sleep: "Сон до 23:00" },
      sub: { study: "Каждый день", water: "Каждый день", gym: "3 раза в неделю", walk: "Каждый день", sleep: "Каждый день" }
    },
    kk: {
      locale: "kk-KZ", name: "Аружан",
      welcome: "Күн сайын шағын әдеттер", welcomeSub: "Күніне бір рет басу арқылы үш әдетке дейін белгілеңіз. Бастау үшін аккаунт қажет емес.",
      chooseLang: "Тілді таңдаңыз", start: "Бастау", next: "Жалғастыру", back: "Артқа", skip: "Өткізу",
      step: (n) => `3 қадамның ${n}-қадамы`,
      pickTitle: "1-ден 3-ке дейін әдет таңдаңыз", pickSub: "Шағыннан бастаңыз. Зерттеулерге сәйкес жаңа әдет автоматты болуы үшін шамамен 66 күн керек, сондықтан әдет аз болса, жақсы орнығады.",
      picked: (n) => `3-тен ${n} таңдалды`,
      remindTitle: "Қашан еске салайық?", remindSub: "Күніне бір жұмсақ еске салу. Уақытты кейін өзгертуге болады.",
      noRemind: "Еске салусыз",
      morning: "Қайырлы таң", afternoon: "Қайырлы күн", evening: "Қайырлы кеш",
      today: "Бүгін", habitsDone: "әдет орындалды", of: (n, t) => `${t}-тен ${n} орындалды`, streak: (n) => `${n} күндік серия`,
      allDone: "Бүгінге бәрі орындалды!", allDoneSub: "Керемет. Ертеңге дейін.", yourHabits: "Менің әдеттерім",
      marked: "Белгіленді", undo: "Болдырмау", skipped: "Демалыс күні қолданылды", days: (n) => `${n} күн`, daily: "Күн сайын",
      graceChip: "Демалыс күні", options: (h) => `Әрекеттер: ${h}`,
      graceTitle: "Серияны сақтап, бүгінді өткізу керек пе?", graceText: (n) => `Осы аптада ${n} демалыс күні қалды. Серия сақталады.`,
      graceNone: "Осы аптаның демалыс күндері бітті. Бір күн өткізу бәрібір прогресті өшірмейді.",
      useGrace: "Демалыс күнін алу", notNow: "Қазір емес",
      tabs: ["Бүгін", "Статистика", "Серіктес", "Профиль"],
      stats: "Статистика", week: "Апта", month: "Ай", completion: "Орындалды", best: "Ең ұзақ серия", grace: "Демалыс күндері",
      last7: "Соңғы 7 күн", last4: "Соңғы 4 апта", legendDone: "Орындалды", legendAll: "Бәрі орындалды", legendGrace: "Демалыс күні",
      perHabit: "Әдеттер бойынша", wk: ["Дс", "Сс", "Ср", "Бс", "Жм", "Сн", "Жс"], weeks: (n) => `${n}-ап.`,
      partner: "Серіктес", noPartner: "Бірге әдет оңай орнығады", noPartnerSub: "Бір досыңызды шақырыңыз. Ол тек ортақ әдеттер мен апталық прогресті көреді.",
      invite: "Серіктес шақыру", inviteSent: "Дана шақыруды қабылдады",
      partnerName: "Дана", partnerWeek: "Осы аптада: 18-ден 15 белгі", shared: "Ортақ әдеттер", you: "Сіз",
      cheer: "Қолдау жіберу", cheerSent: "Қолдау жіберілді", leave: "Серіктестіктен шығу",
      profile: "Профиль", darkTheme: "Қараңғы тақырып", language: "Тіл", reminder: "Еске салу", privacy: "Серіктеске көрінеді",
      privacyVal: "Тек ортақ әдеттер", reset: "Демоны қайта бастау", guest: "Қонақ режимі",
      habit: { study: "1 сағат оқу", water: "8 стақан су ішу", gym: "Аптасына 3 рет спортзал", walk: "20 минут серуен", sleep: "23:00-ге дейін ұйықтау" },
      sub: { study: "Күн сайын", water: "Күн сайын", gym: "Аптасына 3 рет", walk: "Күн сайын", sleep: "Күн сайын" }
    }
  };
  const TEMPLATES = ["study", "water", "gym", "walk", "sleep"];
  const STREAK = { study: 12, water: 5, gym: 2, walk: 3, sleep: 7 };
  const WEEK = [3, 2, 3, 1, 3, 2, 0];             // done count per day, last = today (live); 1 grace day per week
  const MONTH = [82, 76, 90, 0];                  // % per week, last = this week (live)
  const KEY = "habitflow-make-v1";

  const saved = JSON.parse(localStorage.getItem(KEY) || "null");
  const fresh = () => ({ route: "onb1", lang: "en", theme: "light", picks: [], remind: "20:00", done: {}, grace: {}, graceLeft: 1, partner: false, cheer: false, period: "week" });
  let st = Object.assign(fresh(), saved || {});
  let lastUndo = null, snackTimer = null, lastFocus = null;

  const $ = (s) => document.querySelector(s);
  const screen = $("#screen"), tabbar = $("#tabbar"), sheet = $("#sheet"), scrim = $("#scrim"), snackbar = $("#snackbar");
  const t = () => S[st.lang];
  const save = () => localStorage.setItem(KEY, JSON.stringify(st));
  const habits = () => (st.picks.length ? st.picks : ["study", "water", "gym"]);
  const doneCount = () => habits().filter((h) => st.done[h] || st.grace[h]).length;
  const go = (route) => { st.route = route; save(); render(); screen.focus(); };

  /* ---------- screens ---------- */
  function onb1() {
    const L = t();
    return `<div class="onb">
      <div class="logo">${svg("check")}</div>
      <div><h1 class="onb__title">${L.welcome}</h1><p class="muted" style="margin-top:8px">${L.welcomeSub}</p></div>
      <div class="stack" style="padding:0"><p class="label">${L.chooseLang}</p>
        <div class="options" role="radiogroup" aria-label="${L.chooseLang}">
          ${[["en", "English"], ["ru", "Русский"], ["kk", "Қазақша"]].map(([k, n]) => `
          <button type="button" class="option" role="radio" aria-checked="${st.lang === k}" data-lang="${k}">
            <span class="option__text"><span class="option__name">${n}</span></span><span class="option__mark">${svg("check", "icon icon--sm")}</span></button>`).join("")}
        </div></div>
      <div class="onb__actions"><div class="dots" aria-hidden="true"><span class="on"></span><span></span><span></span></div>
        <button type="button" class="btn btn--primary btn--block" data-go="onb2">${L.start}</button></div>
    </div>`;
  }
  function onb2() {
    const L = t(), n = st.picks.length;
    return `<div class="onb">
      <div><p class="onb__step">${L.step(2)}</p><h1 class="h2" style="margin-top:8px">${L.pickTitle}</h1><p class="muted" style="margin-top:8px">${L.pickSub}</p></div>
      <div class="options">
        ${TEMPLATES.map((k) => { const on = st.picks.includes(k); const dis = !on && n >= 3;
          return `<button type="button" class="option" aria-pressed="${on}" data-pick="${k}" ${dis ? 'aria-disabled="true"' : ""}>
            <span class="habit__tile">${svg(k)}</span>
            <span class="option__text"><span class="option__name">${L.habit[k]}</span><span class="option__sub">${L.sub[k]}</span></span>
            <span class="option__mark">${svg("check", "icon icon--sm")}</span></button>`; }).join("")}
      </div>
      <p class="muted" aria-live="polite">${L.picked(n)}</p>
      <div class="onb__actions"><div class="dots" aria-hidden="true"><span></span><span class="on"></span><span></span></div>
        <button type="button" class="btn btn--primary btn--block" data-go="onb3" ${n ? "" : "disabled"}>${L.next}</button>
        <button type="button" class="btn btn--ghost btn--block" data-go="onb1">${L.back}</button></div>
    </div>`;
  }
  function onb3() {
    const L = t();
    return `<div class="onb">
      <div><p class="onb__step">${L.step(3)}</p><h1 class="h2" style="margin-top:8px">${L.remindTitle}</h1><p class="muted" style="margin-top:8px">${L.remindSub}</p></div>
      <div class="times" role="radiogroup" aria-label="${L.reminder}">
        ${["08:00", "13:00", "20:00"].map((v) => `<button type="button" class="time" role="radio" aria-checked="${st.remind === v}" data-remind="${v}">${v}</button>`).join("")}
      </div>
      <button type="button" class="option" role="radio" aria-checked="${st.remind === "off"}" data-remind="off">
        <span class="option__text"><span class="option__name">${L.noRemind}</span></span><span class="option__mark">${svg("check", "icon icon--sm")}</span></button>
      <div class="onb__actions"><div class="dots" aria-hidden="true"><span></span><span></span><span class="on"></span></div>
        <button type="button" class="btn btn--primary btn--block" data-go="today">${L.next}</button>
        <button type="button" class="btn btn--ghost btn--block" data-go="onb2">${L.back}</button></div>
    </div>`;
  }
  function ring(n, total) {
    const C = 2 * Math.PI * 52, off = C * (1 - n / total);
    return `<svg class="ring ${n === total ? "is-complete" : ""}" viewBox="0 0 120 120" aria-hidden="true">
      <circle class="ring__track" cx="60" cy="60" r="52"/>
      <circle class="ring__value" cx="60" cy="60" r="52" style="stroke-dasharray:${C};stroke-dashoffset:${off}"/>
      <text x="60" y="68" class="ring__text">${n}/${total}</text></svg>`;
  }
  function today() {
    const L = t(), hs = habits(), n = doneCount(), total = hs.length, all = n === total;
    const h = new Date().getHours(), greet = h < 12 ? L.morning : h < 18 ? L.afternoon : L.evening;
    const date = new Intl.DateTimeFormat(L.locale, { weekday: "long", day: "numeric", month: "long" }).format(new Date());
    return `<header class="header"><div class="header__text">
        <p class="greeting">${greet}, ${L.name}</p><h1 class="title">${L.today}</h1><p class="date">${date}</p></div></header>
      <div class="stack">
        <section class="progress-card" aria-label="${L.of(n, total)}">${ring(n, total)}
          <div class="progress-card__text"><p class="caption">${L.habitsDone}</p><p class="progress-value" aria-live="polite">${L.of(n, total)}</p>
          <p class="streak">${svg("flame", "icon icon--sm")}<span>${L.streak(12 + (n > 0 ? 1 : 0))}</span></p></div></section>
        ${all ? `<section class="banner"><span class="banner__icon">${svg("flame")}</span><div><p class="banner__title">${L.allDone}</p><p class="banner__sub">${L.allDoneSub}</p></div></section>` : ""}
        <div class="section-header"><h2>${L.yourHabits}</h2><span class="count">${total}</span></div>
        <ul class="habit-list">${hs.map((k) => { const d = !!st.done[k], g = !!st.grace[k];
          const meta = g ? `<span class="chip-skip">${L.graceChip}</span>` : `${svg("flame")}${L.days(STREAK[k] + (d ? 1 : 0))} · ${L.sub[k]}`;
          return `<li class="habit-row"><button type="button" class="habit" aria-pressed="${d || g}" data-habit="${k}" ${g ? "disabled" : ""}>
            <span class="habit__tile">${svg(k)}</span>
            <span class="habit__text"><span class="habit__name">${L.habit[k]}</span><span class="habit__meta">${meta}</span></span>
            <span class="habit__check">${svg("check", "icon icon--sm")}</span></button>
            <button type="button" class="more" data-grace="${k}" aria-label="${L.options(L.habit[k])}" ${d || g ? "disabled" : ""}>${svg("more")}</button></li>`; }).join("")}
        </ul>
      </div>`;
  }
  function stats() {
    const L = t(), hs = habits(), total = hs.length, n = doneCount();
    const isWeek = st.period === "week";
    const week = WEEK.slice(0, 6).concat(n), graceToday = Object.keys(st.grace).length > 0;
    const bars = isWeek
      ? week.map((v, i) => { const g = i === 6 && graceToday, h = Math.max(4, (v / 3) * 100);
          return `<div class="bar"><i class="${g ? "grace" : v >= 3 ? "full" : ""}" style="height:${h}%" title="${g ? L.legendGrace + ", " : ""}${v}/3"></i><span>${L.wk[i]}</span></div>`; }).join("")
      : MONTH.slice(0, 3).concat(Math.round(((14 + n) / (6 * total + total)) * 100)).map((v, i) => `<div class="bar"><i class="${v >= 90 ? "full" : ""}" style="height:${Math.max(4, v)}%" title="${v}%"></i><span>${L.weeks(i + 1)}</span></div>`).join("");
    const pct = isWeek ? Math.round(((14 + n) / 21) * 100) : 84;
    return `<header class="top"><h1>${L.stats}</h1></header>
      <div class="stack">
        <div class="seg" role="radiogroup" aria-label="${L.stats}">
          <button type="button" role="radio" aria-checked="${isWeek}" data-period="week">${L.week}</button>
          <button type="button" role="radio" aria-checked="${!isWeek}" data-period="month">${L.month}</button></div>
        <div class="tiles"><div class="tile"><b>${pct}%</b><span>${L.completion}</span></div>
          <div class="tile"><b>${12 + (n > 0 ? 1 : 0)}</b><span>${L.best}</span></div>
          <div class="tile"><b>${1 - st.graceLeft}/1</b><span>${L.grace}</span></div></div>
        <section class="card"><p class="h3">${isWeek ? L.last7 : L.last4}</p>
          <div class="bars" role="img" aria-label="${isWeek ? L.last7 : L.last4}">${bars}</div>
          <div class="legend" style="margin-top:12px"><span><i style="background:var(--color-bg-primary)"></i>${L.legendDone}</span>
            <span><i style="background:var(--color-bg-accent)"></i>${L.legendAll}</span>
            ${isWeek ? `<span><i style="background:var(--color-bg-info);border:1px dashed var(--color-text-info)"></i>${L.legendGrace}</span>` : ""}</div></section>
        <section class="card"><p class="h3" style="margin-bottom:12px">${L.perHabit}</p><div class="stack" style="padding:0;gap:16px">
          ${hs.map((k, i) => { const p = Math.min(100, [86, 71, 67, 80, 90][i] + (st.done[k] ? 4 : 0));
            return `<div class="prog"><div class="prog__row"><span>${L.habit[k]}</span><b>${p}%</b></div><div class="track"><i style="width:${p}%"></i></div></div>`; }).join("")}
        </div></section>
      </div>`;
  }
  function partner() {
    const L = t(), hs = habits();
    if (!st.partner) return `<header class="top"><h1>${L.partner}</h1></header>
      <div class="stack"><section class="card empty"><span class="empty__icon">${svg("users")}</span>
        <p class="h2">${L.noPartner}</p><p class="muted">${L.noPartnerSub}</p>
        <button type="button" class="btn btn--primary btn--block" id="invite">${svg("plus", "icon icon--sm")}<span>${L.invite}</span></button></section></div>`;
    const mine = Math.round(((14 + doneCount()) / 21) * 100);
    return `<header class="top"><h1>${L.partner}</h1></header>
      <div class="stack"><section class="card"><div class="person"><span class="avatar">Д</span>
        <div class="person__text"><p class="h3">${L.partnerName}</p><p class="muted">${L.partnerWeek}</p></div></div>
        <div class="shared"><p class="label">${L.shared}</p>
          ${hs.slice(0, 2).map((k, i) => `<div class="prog"><div class="prog__row"><span>${L.habit[k]}</span><span class="muted">${L.partnerName} ${[86, 71][i]}% · ${L.you} ${mine}%</span></div><div class="track"><i style="width:${[86, 71][i]}%"></i></div></div>`).join("")}
        </div></section>
        ${st.cheer ? `<p class="cheer-sent" role="status">${svg("heart", "icon icon--sm")}${L.cheerSent}</p>`
          : `<button type="button" class="btn btn--primary btn--block" id="cheer">${svg("heart", "icon icon--sm")}<span>${L.cheer}</span></button>`}
        <button type="button" class="btn btn--ghost btn--block" id="leave">${L.leave}</button></div>`;
  }
  function profile() {
    const L = t();
    return `<header class="top"><h1>${L.profile}</h1></header>
      <div class="stack"><section class="card person"><span class="avatar">А</span><div class="person__text"><p class="h3">${L.name}</p><p class="muted">${L.guest}</p></div></section>
        <div class="list">
          <div class="row">${svg("moon")}<span class="row__label" id="dl">${L.darkTheme}</span><button type="button" class="switch" role="switch" aria-checked="${st.theme === "dark"}" aria-labelledby="dl" id="themeSw"></button></div>
          <div class="row">${svg("bell")}<span class="row__label">${L.reminder}</span><span class="muted">${st.remind === "off" ? L.noRemind : st.remind}</span></div>
          <div class="row">${svg("shield")}<span class="row__label">${L.privacy}</span><span class="muted">${L.privacyVal}</span></div>
        </div>
        <div><p class="label" style="margin-bottom:8px">${L.language}</p>
          <div class="lang lang--wide" role="radiogroup" aria-label="${L.language}">
            ${[["en", "EN"], ["ru", "RU"], ["kk", "KZ"]].map(([k, n]) => `<button type="button" role="radio" aria-checked="${st.lang === k}" data-lang="${k}">${n}</button>`).join("")}</div></div>
        <button type="button" class="btn btn--secondary btn--block" id="reset">${svg("refresh", "icon icon--sm")}<span>${L.reset}</span></button></div>`;
  }
  const VIEWS = { onb1, onb2, onb3, today, stats, partner, profile };
  const TABS = [["today", "calendar"], ["stats", "chart"], ["partner", "users"], ["profile", "user"]];

  /* ---------- render ---------- */
  function render() {
    const L = t();
    document.documentElement.lang = st.lang;
    document.documentElement.dataset.theme = st.theme;
    const onb = st.route.startsWith("onb");
    screen.className = "screen" + (onb ? " screen--bare" : "");
    screen.innerHTML = VIEWS[st.route]();
    tabbar.hidden = onb;
    tabbar.innerHTML = TABS.map(([r, ic], i) => `<button type="button" class="tab ${st.route === r ? "is-active" : ""}" ${st.route === r ? 'aria-current="page"' : ""} data-go="${r}">${svg(ic)}<span>${L.tabs[i]}</span></button>`).join("");
    $("#undoBtn").textContent = L.undo;
  }

  /* ---------- feedback ---------- */
  function snack(text, undoable) {
    $("#snackText").textContent = text;
    $("#undoBtn").hidden = !undoable;
    snackbar.hidden = false;
    clearTimeout(snackTimer);
    snackTimer = setTimeout(() => { snackbar.hidden = true; lastUndo = null; }, 5000);
  }
  function openGrace(k) {
    const L = t();
    lastFocus = document.activeElement;
    sheet.innerHTML = `<span class="sheet__handle" aria-hidden="true"></span><span class="sheet__icon">${svg("shield")}</span>
      <h2 class="h2" id="sheetTitle">${L.graceTitle}</h2>
      <p class="muted">${st.graceLeft > 0 ? L.graceText(st.graceLeft) : L.graceNone}</p>
      <button type="button" class="btn btn--primary btn--block" id="useGrace" data-k="${k}" ${st.graceLeft > 0 ? "" : "disabled"}>${L.useGrace}</button>
      <button type="button" class="btn btn--ghost btn--block" id="closeSheet">${L.notNow}</button>`;
    sheet.hidden = scrim.hidden = false;
    $("#useGrace").disabled ? $("#closeSheet").focus() : $("#useGrace").focus();
  }
  function closeSheet() { sheet.hidden = scrim.hidden = true; if (lastFocus) lastFocus.focus(); }

  /* ---------- events ---------- */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("button");
    if (!el || el.disabled) return;
    const d = el.dataset;
    if (d.go) return go(d.go);
    if (d.lang) { st.lang = d.lang; save(); return render(); }
    if (d.pick) {
      if (el.getAttribute("aria-disabled") === "true") return;
      st.picks = st.picks.includes(d.pick) ? st.picks.filter((x) => x !== d.pick) : st.picks.concat(d.pick);
      save(); render(); return document.querySelector(`[data-pick="${d.pick}"]`).focus();
    }
    if (d.remind) { st.remind = d.remind; save(); return render(); }
    if (d.period) { st.period = d.period; save(); return render(); }
    if (d.habit) {
      const k = d.habit;
      if (st.done[k]) { delete st.done[k]; snackbar.hidden = true; }
      else { st.done[k] = true; lastUndo = k; doneCount() === habits().length ? (snackbar.hidden = true) : snack(t().marked, true); }
      save(); render(); return document.querySelector(`[data-habit="${k}"]`).focus();
    }
    if (d.grace) return openGrace(d.grace);
    switch (el.id) {
      case "undoBtn": if (lastUndo) { delete st.done[lastUndo]; lastUndo = null; save(); render(); } snackbar.hidden = true; break;
      case "useGrace": st.grace[d.k] = true; st.graceLeft -= 1; save(); closeSheet(); render(); snack(t().skipped, false); break;
      case "closeSheet": closeSheet(); break;
      case "invite": st.partner = true; save(); render(); snack(t().inviteSent, false); break;
      case "cheer": st.cheer = true; save(); render(); break;
      case "leave": st.partner = false; st.cheer = false; save(); render(); break;
      case "themeSw": st.theme = st.theme === "dark" ? "light" : "dark"; save(); render(); $("#themeSw").focus(); break;
      case "reset": localStorage.removeItem(KEY); st = fresh(); snackbar.hidden = true; render(); break;
    }
  });
  scrim.addEventListener("click", closeSheet);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) closeSheet(); });

  render();
})();
