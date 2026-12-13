// HabitFlow · web version of the Figma prototype (file "HabitFlow", pages 06 Screens and 07 Prototype).
// Plain JavaScript, no build step: works straight from GitHub Pages or by opening index.html.
// Flow: Welcome (language pills) -> Step 1 Pick habits -> Step 2 Reminder -> Today
//       Tabs: Today · Habits (habit detail) · Stats · Profile (settings). Also: notifications, grace day sheet,
//       new habit with validation and the 3-habit limit, sign up, invite partner, partner view.
(() => {
  "use strict";
  const STR = window.HF_STRINGS;
  const KEY = "habitflow-web-v2";

  /* ---------- icons (24px stroke icons, same set as the Figma UI kit) ---------- */
  const I = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    dumbbell: '<path d="M3 10v4M6.5 7v10M17.5 7v10M21 10v4M6.5 12h11"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    walk: '<circle cx="13" cy="4" r="1.5"/><path d="M10 22l2-7 3 3v4M7 13l2-4 4-1 3 3 3 1"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="m5.7 5.7 12.6 12.6"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    chart: '<path d="M6 20V10M12 20V4M18 20v-6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'
  };
  const svg = (n, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n] || ""}</svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- habit catalogue (the 9 chips on "Pick habits") ---------- */
  const TPL = {
    study:    { icon: "book",     freq: "daily", streak: 12, pct: 100 },
    water:    { icon: "droplet",  freq: "daily", streak: 5,  pct: 86 },
    gym:      { icon: "dumbbell", freq: "week",  times: 3, weekDone: 2, streak: 4, pct: 67 },
    read:     { icon: "book",     freq: "daily", streak: 4,  pct: 71 },
    sleep:    { icon: "moon",     freq: "daily", streak: 7,  pct: 57 },
    meditate: { icon: "heart",    freq: "daily", streak: 3,  pct: 80 },
    walk:     { icon: "walk",     freq: "daily", streak: 9,  pct: 64 },
    nosugar:  { icon: "ban",      freq: "daily", streak: 2,  pct: 50 },
    journal:  { icon: "pen",      freq: "daily", streak: 6,  pct: 75 }
  };
  const TPL_ORDER = ["study", "water", "gym", "read", "sleep", "meditate", "walk", "nosugar", "journal"];
  const CREATE_ICONS = ["book", "droplet", "dumbbell", "heart", "moon", "flame"];
  const BASE_STREAK = 12;      // the streak shown on the summary card (12, then 13 when all habits are done)
  const MAX_HABITS = 3;

  /* ---------- state ---------- */
  const fresh = () => ({
    lang: "en", theme: "light", onboarded: false,
    picks: ["study", "water", "gym"], reminders: ["20:00"], custom: [],
    done: {}, graceToday: false, graceUsedWeek: false, graceSetting: true,
    partner: false, shared: {}, account: false, period: "week", monthOffset: 0,
    draft: null
  });
  let st;
  try { st = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || "null") || {}); }
  catch (e) { st = fresh(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* private mode */ } };

  const L = () => STR[st.lang] || STR.en;
  const $ = (s, root = document) => root.querySelector(s);
  const app = $("#app"), tabbar = $("#tabbar"), overlay = $("#overlay"), snackbar = $("#snackbar");

  const habits = () => {
    const l = L();
    const fromTpl = st.picks.filter((k) => TPL[k]).map((k) => ({ id: k, name: l.habit[k], ...TPL[k] }));
    const custom = st.custom.map((c) => ({ ...c, streak: 0, pct: 0, weekDone: 0 }));
    return fromTpl.concat(custom);
  };
  const isDone = (id) => !!st.done[id];
  const doneCount = () => habits().filter((h) => isDone(h.id)).length;
  const meta = (h) => {
    const l = L(), d = isDone(h.id);
    if (h.freq === "week") return l.metaWeek(Math.min(h.times, (h.weekDone || 0) + (d ? 1 : 0)), h.times);
    if (h.freq === "days") return `${l.metaDays(h.streak + (d ? 1 : 0))} · ${h.days.map((i) => l.wk[i]).join(" ")}`;
    return `${l.metaDays(h.streak + (d ? 1 : 0))} · ${l.freqDaily}`;
  };

  /* ---------- routing (hash, so the browser Back button and deep links work) ---------- */
  const route = () => {
    const h = location.hash.replace(/^#\/?/, "");
    const [name, arg] = h.split("/");
    return { name: name || (st.onboarded ? "today" : "welcome"), arg };
  };
  const go = (path) => {
    if (location.hash !== `#/${path}`) history.pushState(null, "", `#/${path}`);
    onRoute();
  };

  /* ---------- shared pieces ---------- */
  const topbar = (title, opts = {}) => `
    <header class="topbar">
      ${opts.back !== false ? `<button type="button" class="icon-btn icon-btn--plain" data-back="${opts.back || ""}" aria-label="${L().back}">${svg("back")}</button>` : ""}
      ${opts.step ? `<p class="topbar__step">${opts.step}</p>` : `<h1 class="topbar__title">${title}</h1>`}
      ${opts.right || ""}
    </header>`;
  const pills = () => `
    <div class="pills" role="radiogroup" aria-label="${L().language}">
      ${["en", "ru", "kz"].map((k) => `<button type="button" class="pill" role="radio" aria-checked="${st.lang === k}" data-lang="${k}" lang="${k === "kz" ? "kk" : k}">${STR[k].code}</button>`).join("")}
    </div>`;
  const alertBox = (kind, title, body) => `
    <div class="alert alert--${kind}" role="note">
      ${svg(kind === "warning" ? "alert" : "info")}
      <div><p class="alert__title">${title}</p><p class="alert__body">${body}</p></div>
    </div>`;
  const toggle = (id, on, label) => `<button type="button" class="switch" role="switch" aria-checked="${on}" data-toggle="${id}" aria-label="${label}"><span></span></button>`;
  const ring = (n, total) => {
    const C = 2 * Math.PI * 52, off = total ? C * (1 - n / total) : C;
    return `<div class="ring ${total && n === total ? "is-complete" : ""}" aria-hidden="true">
      <svg viewBox="0 0 120 120"><circle class="ring__track" cx="60" cy="60" r="52"/>
      <circle class="ring__value" cx="60" cy="60" r="52" style="stroke-dasharray:${C.toFixed(2)};stroke-dashoffset:${off.toFixed(2)}"/></svg>
      <span class="ring__label"><b>${n}/${total}</b><small>${L().ringDone}</small></span></div>`;
  };
  const habitCard = (h, opts = {}) => {
    const d = isDone(h.id), grace = st.graceToday && !d;
    const metaHtml = grace ? `<span class="tag tag--grace">${L().graceUsed}</span>` : `${svg("flame", "icon icon--xs")}<span>${esc(meta(h))}</span>`;
    const inner = `
      <span class="habit__tile">${svg(h.icon)}</span>
      <span class="habit__text"><span class="habit__name">${esc(h.name)}</span><span class="habit__meta">${metaHtml}</span></span>
      <span class="habit__check">${svg("check", "icon icon--sm")}</span>`;
    if (opts.readonly) return `<li><div class="habit habit--readonly ${d ? "is-done" : ""}">${inner}</div></li>`;
    return `<li><button type="button" class="habit ${d ? "is-done" : ""}" aria-pressed="${d}" data-check="${esc(h.id)}">${inner}</button></li>`;
  };

  /* ---------- screens ---------- */
  const screens = {};

  screens.welcome = () => {
    const l = L();
    return `<main class="screen screen--center">
      <div class="welcome">
        <div class="logo">${svg("check", "icon icon--xl")}</div>
        <p class="brand">HabitFlow</p>
        <h1 class="welcome__title">${l.welcomeTitle}</h1>
        <p class="welcome__sub">${l.welcomeSub}</p>
        <div class="dots" aria-hidden="true"><span class="on"></span><span></span><span></span></div>
        <p class="welcome__label" id="langLbl">${l.chooseLang}</p>
        ${pills()}
      </div>
      <div class="actions">
        <button type="button" class="btn btn--primary btn--block" data-go="pick">${l.getStarted}</button>
        <button type="button" class="btn btn--link btn--block" data-go="signup">${l.login}</button>
      </div></main>`;
  };

  screens.pick = () => {
    const l = L(), n = st.picks.length;
    return `<main class="screen">
      ${topbar("", { step: l.step1, back: "welcome" })}
      <h1 class="h1">${l.pickTitle}</h1>
      <p class="lead">${l.pickHint}</p>
      <div class="chips" role="group" aria-label="${l.pickTitle}">
        ${TPL_ORDER.map((k) => {
          const on = st.picks.includes(k), dis = !on && n >= MAX_HABITS;
          return `<button type="button" class="chip" aria-pressed="${on}" data-pick="${k}" ${dis ? 'aria-disabled="true"' : ""}>${on ? svg("check", "icon icon--sm") : ""}${l.chip[k]}</button>`;
        }).join("")}
      </div>
      ${alertBox("info", l.graceAvail, l.graceAvailBody)}
      <div class="actions">
        <button type="button" class="btn btn--primary btn--block" data-go="remind" ${n ? "" : "disabled"}>${n ? l.contN(n) : l.cont}</button>
      </div></main>`;
  };

  screens.remind = () => {
    const l = L(), off = st.reminders.length === 0;
    const opt = [["08:00", l.morning], ["13:00", l.afternoon], ["20:00", l.evening]];
    return `<main class="screen">
      ${topbar("", { step: l.step2, back: "pick" })}
      <h1 class="h1">${l.remindTitle}</h1>
      <p class="lead">${l.remindSub}</p>
      <div class="chips" role="group" aria-label="${l.remindTitle}">
        ${opt.map(([v, txt]) => { const on = st.reminders.includes(v);
          return `<button type="button" class="chip" aria-pressed="${on}" data-remind="${v}">${on ? svg("check", "icon icon--sm") : ""}${txt}</button>`; }).join("")}
        <button type="button" class="chip" aria-pressed="${off}" data-remind="off">${off ? svg("check", "icon icon--sm") : ""}${l.noRemind}</button>
      </div>
      ${alertBox("info", l.remindNoteTitle, l.remindNote)}
      <div class="actions">
        <button type="button" class="btn btn--primary btn--block" data-finish-onb>${l.cont}</button>
      </div></main>`;
  };

  screens.today = () => {
    const l = L(), hs = habits(), n = doneCount(), total = hs.length, all = total > 0 && n === total;
    const hr = new Date().getHours(), g = hr < 12 ? "morning" : hr < 18 ? "afternoon" : "evening";
    const today = new Date(), date = l.months ? `${l.wk[(today.getDay() + 6) % 7]}, ${today.getDate()} ${l.months[today.getMonth()]}` : new Intl.DateTimeFormat(l.locale, { weekday: "short", day: "numeric", month: "short" }).format(today);
    return `<main class="screen screen--tabs">
      <header class="today-head">
        <div><p class="greeting">${l.greet[g]}, ${l.name}</p><h1 class="h1">${l.today}</h1><p class="date">${date}</p></div>
        <button type="button" class="icon-btn" data-go="notifications" aria-label="${l.notifications}">${svg("bell")}</button>
      </header>
      <section class="card summary" aria-live="polite">
        ${ring(n, total)}
        <div class="summary__text">
          <p class="caption">${l.habitsDone}</p>
          <p class="summary__value">${l.of(n, total)}</p>
          <p class="tag tag--streak">${svg("flame", "icon icon--xs")}${l.streakBadge(BASE_STREAK + (all ? 1 : 0))}</p>
        </div>
      </section>
      ${all ? `<section class="banner" role="status"><span class="banner__icon">${svg("flame")}</span><div><p class="banner__title">${l.allDone}</p><p class="banner__sub">${l.allDoneSub}</p></div></section>` : ""}
      ${st.graceToday && !all ? alertBox("warning", l.graceUsed, l.graceKept(BASE_STREAK)) : ""}
      <div class="section-head"><h2>${l.yourHabits}</h2><span class="count">${total}</span></div>
      <ul class="habit-list">${hs.map((h) => habitCard(h)).join("")}</ul>
      <button type="button" class="btn btn--secondary btn--block" data-new-habit>${l.newHabit}</button>
    </main>`;
  };

  screens.habit = (arg) => {
    const l = L(), hs = habits();
    const h = hs.find((x) => x.id === arg) || hs[0];
    if (!h) return screens.today();
    const d = isDone(h.id), streak = h.streak + (d ? 1 : 0), pct = Math.round((Math.min(streak, 66) / 66) * 100);
    const now = new Date(), view = new Date(now.getFullYear(), now.getMonth() + st.monthOffset, 1);
    const title = l.months ? `${view.getFullYear()} ж. ${l.months[view.getMonth()]}` : new Intl.DateTimeFormat(l.locale, { month: "long", year: "numeric" }).format(view);
    const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const lead = (view.getDay() + 6) % 7;            // Monday first
    const today0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push('<span class="cal__cell" aria-hidden="true"></span>');
    for (let day = 1; day <= days; day++) {
      const date = new Date(view.getFullYear(), view.getMonth(), day);
      const ago = Math.round((today0 - date) / 864e5);
      let cls = "", label = "";
      if (ago === 0) { cls = d ? "is-done is-today" : "is-today"; label = d ? l.legendDone : ""; }
      else if (ago > 0 && ago <= h.streak) {
        if (ago === 4 && h.streak > 4) { cls = "is-grace"; label = l.legendGrace; }
        else { cls = "is-done"; label = l.legendDone; }
      }
      cells.push(`<span class="cal__cell ${cls}" ${label ? `aria-label="${day}: ${label}"` : ""}>${day}</span>`);
    }
    const t = title.charAt(0).toUpperCase() + title.slice(1);
    return `<main class="screen screen--tabs">
      ${topbar(esc(h.name), { back: "today", right: `<button type="button" class="icon-btn icon-btn--plain topbar__right" data-go="settings" aria-label="${l.settings}">${svg("settings")}</button>` })}
      <section class="card streak-card">
        <span class="streak-card__icon">${svg("flame")}</span>
        <p class="streak-card__num">${streak}</p>
        <p class="streak-card__label">${l.dayStreak}</p>
        <div class="progress-row"><span>${l.dayOf(Math.min(streak, 66))}</span><b>${pct}%</b></div>
        <div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${l.dayOf(Math.min(streak, 66))}"><span style="width:${pct}%"></span></div>
        <p class="note">${l.note66}</p>
      </section>
      <section class="card cal">
        <div class="cal__head"><h2>${t}</h2>
          <div class="cal__nav"><button type="button" class="icon-btn icon-btn--plain" data-month="-1" aria-label="${l.prevMonth}">${svg("back")}</button>
          <button type="button" class="icon-btn icon-btn--plain" data-month="1" aria-label="${l.nextMonth}">${svg("chevron")}</button></div></div>
        <div class="cal__grid">${l.wk.map((w) => `<span class="cal__wd">${w}</span>`).join("")}${cells.join("")}</div>
        <div class="legend"><span><i class="sw sw--done"></i>${l.legendDone}</span><span><i class="sw sw--grace"></i>${l.legendGrace}</span></div>
      </section>
      ${st.reminders.length === 0 ? alertBox("warning", l.remindersOff, l.remindersOffHint) : ""}
      ${hs.length > 1 ? `<div class="chips chips--small" role="group">${hs.map((x) => `<button type="button" class="chip" aria-pressed="${x.id === h.id}" data-go="habit/${esc(x.id)}">${esc(x.name)}</button>`).join("")}</div>` : ""}
    </main>`;
  };

  screens.stats = () => {
    const l = L(), hs = habits(), n = doneCount(), total = Math.max(hs.length, 1), p = st.period;
    const tiles = { week: [86, 12, 21], month: [81, 12, 21], all: [78, 12, 21] }[p];
    let bars = [], title = l.checkinsWeek;
    if (p === "week") {
      const todayIdx = (new Date().getDay() + 6) % 7, past = [3, 2, 3, 3, 1, 3, 2];
      const graceIdx = todayIdx >= 2 ? todayIdx - 1 : -1;
      bars = l.wk.map((w, i) => {
        if (i < todayIdx) return i === graceIdx ? { v: 1, label: w, cls: "is-grace", sr: `${l.wkLong[i]}: ${l.legendGrace}` } : { v: Math.min(past[i], total) / total, label: w, sr: `${l.wkLong[i]}: ${Math.min(past[i], total)}/${total}` };
        if (i === todayIdx) return { v: n / total, label: w, cls: "is-today", sr: `${l.wkLong[i]}: ${n}/${total}` };
        return { v: 0, label: w, cls: "is-future", sr: l.wkLong[i] };
      });
    } else if (p === "month") {
      title = l.checkinsMonth;
      bars = [82, 76, 90, Math.round(50 + 50 * n / total)].map((v, i) => ({ v: v / 100, label: l.weekN(i + 1), sr: `${l.weekN(i + 1)}: ${v}%`, cls: i === 3 ? "is-today" : "" }));
    } else {
      title = l.checkinsAll;
      const now = new Date();
      bars = [64, 71, 75, 80, 83, 78].map((v, i) => {
        const m = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
        const name = l.monthsShort ? l.monthsShort[m.getMonth()] : new Intl.DateTimeFormat(l.locale, { month: "short" }).format(m).replace(".", "");
        return { v: v / 100, label: name, sr: `${name}: ${v}%`, cls: i === 5 ? "is-today" : "" };
      });
    }
    return `<main class="screen screen--tabs">
      <header class="page-head"><h1 class="h1">${l.stats}</h1></header>
      <div class="segmented" role="tablist" aria-label="${l.stats}">
        ${[["week", l.week], ["month", l.month], ["all", l.allTime]].map(([k, txt]) => `<button type="button" role="tab" aria-selected="${p === k}" data-period="${k}">${txt}</button>`).join("")}
      </div>
      <div class="tiles">
        <div class="card tile"><b class="tile__num">${tiles[0]}%</b><span>${l.completion}</span></div>
        <div class="card tile"><b class="tile__num">${tiles[1]}</b><span>${l.current}</span></div>
        <div class="card tile"><b class="tile__num">${tiles[2]}</b><span>${l.best}</span></div>
      </div>
      <section class="card chart">
        <h2>${title}</h2>
        <div class="chart__bars" role="list">
          ${bars.map((b) => `<div class="chart__col ${b.cls || ""}" role="listitem" aria-label="${esc(b.sr)}"><div class="chart__track"><span style="height:${Math.max(b.v * 100, 6)}%"></span></div><span class="chart__lbl">${esc(b.label)}</span></div>`).join("")}
        </div>
      </section>
      <section class="card byhabit">
        ${hs.map((h) => `<div class="byhabit__row">${svg(h.icon)}<div class="byhabit__main"><div class="byhabit__top"><span>${esc(h.name)}</span><b>${h.pct}%</b></div><div class="bar"><span style="width:${h.pct}%"></span></div></div></div>`).join("")}
      </section>
    </main>`;
  };

  screens.settings = () => {
    const l = L();
    return `<main class="screen screen--tabs">
      <header class="page-head"><h1 class="h1">${l.settings}</h1></header>
      <button type="button" class="card profile" data-go="${st.account ? "settings" : "signup"}">
        <span class="avatar">AS</span>
        <span class="profile__text"><b>${l.fullName}</b><small>${l.email}</small></span>
        ${svg("chevron")}
      </button>
      <p class="group-label">${l.preferences}</p>
      <div class="card list">
        <div class="row">${svg("globe")}<span class="row__label">${l.language}</span>${pills()}</div>
        <div class="row">${svg("moon")}<span class="row__label">${l.darkTheme}</span>${toggle("theme", st.theme === "dark", l.darkTheme)}</div>
        <button type="button" class="row" data-go="remind">${svg("bell")}<span class="row__label">${l.dailyReminder}</span><span class="row__value">${st.reminders[0] || l.noRemind}</span>${svg("chevron", "icon icon--sm")}</button>
      </div>
      <p class="group-label">${l.habitsSec}</p>
      <div class="card list">
        <div class="row">${svg("heart")}<span class="row__label">${l.graceDay}</span>${toggle("grace", st.graceSetting, l.graceDay)}</div>
        <div class="row">${svg("calendar")}<span class="row__label">${l.weekStarts}</span><span class="row__value">${l.monday}</span></div>
      </div>
      <p class="group-label">${l.accountability}</p>
      <div class="card list">
        <button type="button" class="row" data-go="${st.partner ? "partner" : "invite"}">${svg("users")}<span class="row__label">${l.partner}</span><span class="row__value">${st.partner ? l.partnerName : l.none}</span>${svg("chevron", "icon icon--sm")}</button>
        <button type="button" class="row" data-about>${svg("info")}<span class="row__label">${l.about}</span><span class="row__value">${l.version}</span>${svg("chevron", "icon icon--sm")}</button>
      </div>
    </main>`;
  };

  screens.notifications = () => {
    const l = L();
    const rows = [["heart", l.nCheer, l.nCheerT, st.partner ? "partner" : "invite"], ["bell", l.nRemind, l.nRemindT, "today"],
      ["flame", l.nGrace, l.nGraceT, "grace"], ["chart", l.nWeek, l.nWeekT, "stats"]];
    return `<main class="screen screen--tabs">
      ${topbar(l.notifications, { back: "today" })}
      <div class="card list">
        ${rows.map(([ic, txt, time, to]) => `<button type="button" class="row row--notif" ${to === "grace" ? "data-grace-open" : `data-go="${to}"`}>${svg(ic)}<span class="row__label">${txt}</span><span class="row__value">${time}</span>${svg("chevron", "icon icon--sm")}</button>`).join("")}
      </div>
    </main>`;
  };

  screens.create = () => {
    const l = L(), dr = st.draft || (st.draft = { name: "", icon: "book", freq: "week", times: 3, days: [0, 2, 4], reminder: true, grace: true, error: false });
    return `<main class="screen">
      ${topbar(l.createTitle, { back: "today", right: `<button type="button" class="icon-btn icon-btn--plain topbar__right" data-back="today" aria-label="${l.close}">${svg("close")}</button>` })}
      <form class="form" id="createForm" novalidate>
        <label class="field ${dr.error ? "has-error" : ""}">
          <span class="field__label">${l.habitName}</span>
          <input class="input" id="habitName" name="name" maxlength="40" autocomplete="off" placeholder="${l.namePh}" value="${esc(dr.name)}" aria-invalid="${dr.error}" aria-describedby="nameHint">
          <span class="field__hint" id="nameHint">${dr.error ? l.nameError : l.nameHint}</span>
        </label>
        <div class="field"><span class="field__label" id="iconLbl">${l.icon}</span>
          <div class="icon-pick" role="radiogroup" aria-labelledby="iconLbl">
            ${CREATE_ICONS.map((ic) => `<button type="button" class="icon-opt" role="radio" aria-checked="${dr.icon === ic}" data-icon="${ic}" aria-label="${ic}">${svg(ic)}</button>`).join("")}
          </div></div>
        <div class="field"><span class="field__label">${l.howOften}</span>
          <div class="segmented" role="tablist">
            ${[["daily", l.everyDay], ["week", l.xWeek], ["days", l.byDays]].map(([k, txt]) => `<button type="button" role="tab" aria-selected="${dr.freq === k}" data-freq="${k}">${txt}</button>`).join("")}
          </div>
          ${dr.freq === "week" ? `<div class="nums" role="radiogroup" aria-label="${l.timesWeek}">${[1, 2, 3, 4, 5, 6].map((i) => `<button type="button" class="num" role="radio" aria-checked="${dr.times === i}" data-times="${i}">${dr.times === i ? svg("check", "icon icon--sm") : ""}${i}</button>`).join("")}</div><p class="field__hint">${l.timesWeek}</p>` : ""}
          ${dr.freq === "days" ? `<div class="nums" role="group">${l.wk.map((w, i) => `<button type="button" class="num" aria-pressed="${dr.days.includes(i)}" data-day="${i}" aria-label="${l.wkLong[i]}">${w}</button>`).join("")}</div>` : ""}
        </div>
        <div class="card list">
          <div class="row row--tall">${svg("bell")}<span class="row__label">${l.reminder}<small>${l.reminderVal}</small></span>${toggle("d-reminder", dr.reminder, l.reminder)}</div>
          <div class="row row--tall">${svg("heart")}<span class="row__label">${l.graceDay}<small>${l.graceHint}</small></span>${toggle("d-grace", dr.grace, l.graceDay)}</div>
        </div>
        <div class="actions"><button type="submit" class="btn btn--primary btn--block">${l.save}</button></div>
      </form>
    </main>`;
  };

  screens.signup = () => {
    const l = L(), f = st.form || (st.form = { name: l.name, email: l.email, terms: false, emailError: false });
    return `<main class="screen">
      ${topbar("", { back: st.onboarded ? "settings" : "welcome" })}
      <h1 class="h1">${l.signupTitle}</h1>
      <p class="lead">${l.signupBody}</p>
      <button type="button" class="btn btn--secondary btn--block" data-social>${l.apple}</button>
      <button type="button" class="btn btn--secondary btn--block" data-social>${l.google}</button>
      <p class="divider">${l.or}</p>
      <form class="form" id="signupForm" novalidate>
        <label class="field"><span class="field__label">${l.nameLbl}</span>
          <input class="input" name="name" autocomplete="name" value="${esc(f.name)}"><span class="field__hint">${l.nameLblHint}</span></label>
        <label class="field ${f.emailError ? "has-error" : ""}"><span class="field__label">${l.emailLbl}</span>
          <input class="input" name="email" type="email" autocomplete="email" value="${esc(f.email)}" aria-invalid="${f.emailError}" aria-describedby="emailHint">
          <span class="field__hint" id="emailHint">${f.emailError ? l.emailError : l.emailHint}</span></label>
        <label class="check"><input type="checkbox" name="terms" ${f.terms ? "checked" : ""}><span class="check__box">${svg("check", "icon icon--sm")}</span><span>${l.terms}</span></label>
        <div class="actions"><button type="submit" class="btn btn--primary btn--block" ${f.terms ? "" : "disabled"}>${l.createAccount}</button>
        <button type="button" class="btn btn--link btn--block" data-login>${l.haveAccount}</button></div>
      </form>
    </main>`;
  };

  screens.invite = () => {
    const l = L(), hs = habits();
    hs.forEach((h) => { if (!(h.id in st.shared)) st.shared[h.id] = h.id !== "water"; });
    return `<main class="screen">
      ${topbar(l.invTop, { back: "settings" })}
      <div class="duo" aria-hidden="true"><span class="avatar avatar--lg">AS</span><span class="avatar avatar--lg avatar--accent">?</span></div>
      <h1 class="h1 center">${l.invTitle}</h1>
      <p class="lead center">${l.invBody}</p>
      <section class="card share"><p class="share__title">${l.share}</p>
        ${hs.map((h) => `<label class="check"><input type="checkbox" data-share="${esc(h.id)}" ${st.shared[h.id] ? "checked" : ""}><span class="check__box">${svg("check", "icon icon--sm")}</span><span>${esc(h.name)}</span></label>`).join("")}
      </section>
      <div class="linkbox"><span>habitflow.app/i/AS-7Q2K</span><button type="button" class="btn btn--link" data-copy>${l.copy}</button></div>
      <div class="actions"><button type="button" class="btn btn--primary btn--block" data-invite>${l.invite}</button></div>
    </main>`;
  };

  screens.partner = () => {
    const l = L(), shared = habits().filter((h) => st.shared[h.id] !== false);
    const todayIdx = (new Date().getDay() + 6) % 7;
    const week = l.wk.map((w, i) => {
      let cls = i < todayIdx ? (i === 1 ? "is-grace" : "is-done") : i === todayIdx ? (shared.length && shared.every((h) => isDone(h.id)) ? "is-done" : "is-today") : "";
      return `<span class="wk ${cls}"><i></i>${w}</span>`;
    }).join("");
    return `<main class="screen">
      ${topbar(l.partnerTitle, { back: "settings" })}
      <section class="card profile profile--static">
        <span class="avatar">AS</span>
        <span class="profile__text"><b>${l.fullName}</b><span class="tag tag--streak">${svg("flame", "icon icon--xs")}${l.streakBadge(BASE_STREAK)}</span></span>
      </section>
      <p class="hint">${svg("info", "icon icon--xs")}${l.viewOnly(shared.length)}</p>
      <h2 class="h2">${l.today}</h2>
      <ul class="habit-list">${shared.map((h) => habitCard(h, { readonly: true })).join("")}</ul>
      <section class="card week"><h2 class="week__title">${l.thisWeek}</h2><div class="week__row">${week}</div></section>
      <div class="actions"><button type="button" class="btn btn--accent btn--block" data-cheer>${l.cheer}</button></div>
    </main>`;
  };

  /* ---------- overlays ---------- */
  let lastFocus = null;
  function openSheet(html, kind = "sheet") {
    lastFocus = document.activeElement;
    overlay.innerHTML = `<div class="scrim" data-close></div><div class="${kind}" role="dialog" aria-modal="true" aria-labelledby="dlgTitle">${html}</div>`;
    overlay.hidden = false;
    const first = overlay.querySelector(".btn");
    if (first) first.focus();
  }
  function closeSheet() {
    overlay.hidden = true; overlay.innerHTML = "";
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  function graceSheet() {
    const l = L(), can = st.graceSetting && !st.graceUsedWeek;
    openSheet(`<span class="sheet__grab" aria-hidden="true"></span>
      <h2 class="sheet__title" id="dlgTitle">${l.graceSheetTitle}</h2>
      <p class="sheet__body">${can ? l.graceSheetBody(BASE_STREAK) : l.graceNone}</p>
      ${can ? `<button type="button" class="btn btn--primary btn--block" data-grace-use>${l.useGrace}</button>` : ""}
      <button type="button" class="btn btn--link btn--block" data-close>${l.notNow}</button>`);
  }
  function limitDialog() {
    const l = L();
    openSheet(`<span class="dialog__icon">${svg("alert")}</span>
      <h2 class="sheet__title" id="dlgTitle">${l.limitTitle}</h2>
      <p class="sheet__body">${l.limitBody}</p>
      <div class="dialog__actions"><button type="button" class="btn btn--secondary" data-close>${l.cancel}</button>
      <button type="button" class="btn btn--primary" data-archive>${l.archiveOne}</button></div>`, "dialog");
  }
  function aboutSheet() {
    const l = L();
    openSheet(`<span class="sheet__grab" aria-hidden="true"></span>
      <h2 class="sheet__title" id="dlgTitle">HabitFlow ${l.version}</h2>
      <p class="sheet__body">${l.aboutBody}</p>
      <button type="button" class="btn btn--secondary btn--block" data-reset>${l.restart}</button>
      <button type="button" class="btn btn--link btn--block" data-close>${l.close}</button>`);
  }

  let snackTimer = null, undoFn = null;
  function snack(text, action) {
    clearTimeout(snackTimer);
    $("#snackText").textContent = text;
    const btn = $("#snackAction");
    undoFn = action ? action.fn : null;
    btn.hidden = !action; btn.textContent = action ? action.label : "";
    snackbar.hidden = false;
    snackTimer = setTimeout(() => { snackbar.hidden = true; undoFn = null; }, 5000);
  }

  /* ---------- actions ---------- */
  function addDraftHabit() {
    const dr = st.draft;
    st.custom.push({ id: "c" + Date.now().toString(36), name: dr.name.trim(), icon: dr.icon, freq: dr.freq, times: dr.times, days: dr.days.slice().sort() });
    st.draft = null; save();
    go("today");
    snack(L().habitAdded);
  }
  function addPick(k) {
    const i = st.picks.indexOf(k);
    if (i >= 0) st.picks.splice(i, 1);
    else if (st.picks.length < MAX_HABITS) st.picks.push(k);
    save(); render();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, [data-close]");
    if (!t) return;
    const d = t.dataset;
    if ("close" in d) return closeSheet();
    if (d.go !== undefined) return go(d.go);
    if (d.back !== undefined) { if (d.back === "today" && st.draft) st.draft = null; return history.length > 1 && route().name !== "create" ? history.back() : go(d.back || "today"); }
    if (d.lang) { st.lang = d.lang; st.form = null; save(); return render(); }
    if (d.pick) { if (t.getAttribute("aria-disabled") === "true") return; return addPick(d.pick); }
    if (d.remind) {
      if (d.remind === "off") st.reminders = [];
      else { const i = st.reminders.indexOf(d.remind); i >= 0 ? st.reminders.splice(i, 1) : st.reminders.push(d.remind); st.reminders.sort(); }
      save(); return render();
    }
    if ("finishOnb" in d) { st.onboarded = true; save(); return go("today"); }
    if (d.check) {
      const id = d.check, was = isDone(id);
      st.done[id] = !was; save(); render();
      if (!was) snack(L().marked, { label: L().undo, fn: () => { st.done[id] = false; save(); render(); } });
      else snackbar.hidden = true;
      return;
    }
    if ("newHabit" in d) { st.draft = null; return go("create"); }
    if (d.icon) { st.draft.icon = d.icon; return render(); }
    if (d.freq) { st.draft.freq = d.freq; return render(); }
    if (d.times) { st.draft.times = +d.times; return render(); }
    if (d.day) { const i = +d.day, a = st.draft.days, j = a.indexOf(i); j >= 0 ? (a.length > 1 && a.splice(j, 1)) : a.push(i); return render(); }
    if (d.toggle) {
      if (d.toggle === "theme") { st.theme = st.theme === "dark" ? "light" : "dark"; }
      if (d.toggle === "grace") st.graceSetting = !st.graceSetting;
      if (d.toggle === "d-reminder") st.draft.reminder = !st.draft.reminder;
      if (d.toggle === "d-grace") st.draft.grace = !st.draft.grace;
      save(); return render();
    }
    if (d.period) { st.period = d.period; save(); return render(); }
    if (d.month) { st.monthOffset += +d.month; return render(); }
    if ("graceOpen" in d) { go("today"); return setTimeout(graceSheet, 0); }
    if ("graceUse" in d) { st.graceToday = true; st.graceUsedWeek = true; save(); closeSheet(); render(); return snack(L().graceUsed); }
    if ("archive" in d) {
      // archive the oldest habit to make room, then save the new one
      if (st.picks.length) st.picks.shift(); else st.custom.shift();
      closeSheet(); return addDraftHabit();
    }
    if ("about" in d) return aboutSheet();
    if ("reset" in d) { const lang = st.lang; st = fresh(); st.lang = lang; save(); closeSheet(); return go("welcome"); }
    if ("social" in d) { st.account = true; st.onboarded = true; save(); go("today"); return snack(L().accountCreated); }
    if ("login" in d) { st.onboarded = true; save(); return go("today"); }
    if ("copy" in d) {
      const done = () => snack(L().copied);
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText("https://habitflow.app/i/AS-7Q2K").then(done, done); else done();
      return;
    }
    if ("invite" in d) { st.partner = true; save(); return go("partner"); }
    if ("cheer" in d) { go("today"); return snack(L().cheerSent); }
    if (t.id === "snackAction" && undoFn) { const f = undoFn; undoFn = null; snackbar.hidden = true; return f(); }
  });

  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset && el.dataset.share) { st.shared[el.dataset.share] = el.checked; save(); return; }
    if (el.form && el.form.id === "signupForm" && el.name === "terms") { st.form.terms = el.checked; render(); }
  });
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (el.id === "habitName" && st.draft) {
      st.draft.name = el.value;
      if (st.draft.error && el.value.trim()) { st.draft.error = false; const f = el.closest(".field"); f.classList.remove("has-error"); el.setAttribute("aria-invalid", "false"); $("#nameHint").textContent = L().nameHint; }
    }
    if (el.form && el.form.id === "signupForm" && st.form && (el.name === "name" || el.name === "email")) st.form[el.name] = el.value;
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    if (f.id === "createForm") {
      if (!st.draft.name.trim()) { st.draft.error = true; render(); return $("#habitName").focus(); }
      if (habits().length >= MAX_HABITS) return limitDialog();
      return addDraftHabit();
    }
    if (f.id === "signupForm") {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(st.form.email.trim());
      st.form.emailError = !ok;
      if (!ok) { render(); return $('input[name="email"]').focus(); }
      st.account = true; st.onboarded = true; st.form = null; save(); go("today"); snack(L().accountCreated);
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !overlay.hidden) closeSheet(); });

  /* ---------- render ---------- */
  const TAB_ROUTES = { today: "today", habit: "habits", stats: "stats", settings: "profile", notifications: "profile" };
  function render() {
    const r = route(), l = L();
    const fn = screens[r.name] || screens.today;
    document.documentElement.lang = st.lang === "kz" ? "kk" : st.lang;
    document.documentElement.dataset.theme = st.theme;
    app.innerHTML = fn(r.arg);
    const active = TAB_ROUTES[r.name];
    tabbar.hidden = !active;
    if (active) {
      const tabs = [["today", "calendar", "today"], ["habits", "list", "habit"], ["stats", "chart", "stats"], ["profile", "user", "settings"]];
      tabbar.innerHTML = tabs.map(([k, ic, to]) => `<button type="button" class="tab ${active === k ? "is-active" : ""}" data-go="${to}" ${active === k ? 'aria-current="page"' : ""}>${svg(ic)}<span>${l.tabs[k]}</span></button>`).join("");
    }
    $("#device").classList.toggle("has-tabs", !!active);
    document.title = `HabitFlow · ${({ welcome: l.welcomeTitle, today: l.today, stats: l.stats, settings: l.settings, notifications: l.notifications, create: l.createTitle, signup: l.signupTitle, invite: l.invTitle, partner: l.partnerTitle, habit: l.tabs.habits, pick: l.pickTitle, remind: l.remindTitle })[r.name] || l.today}`;
  }
  let lastRoute = "";
  function onRoute() {
    const r = route().name;
    if (r !== "habit") st.monthOffset = 0;
    render();
    if (r !== lastRoute) { app.scrollTop = 0; window.scrollTo(0, 0); const h = app.querySelector("h1, h2"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } }
    lastRoute = r;
  }
  window.addEventListener("hashchange", onRoute);
  if (new URLSearchParams(location.search).has("reset")) { st = fresh(); save(); }
  render();
  lastRoute = route().name;
  window.HabitFlow = { state: () => st, render };   // for the tests
})();
