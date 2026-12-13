const { JSDOM } = require('jsdom');
const fs = require('fs'); const path = require('path');
const dir = process.argv[2] || path.join(__dirname, '..');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8').replace(/<script src="[^"]+"><\/script>/g, '').replace(/<link[^>]+>/g,'');
const dom = new JSDOM(html, { url: 'https://example.test/habitflow/', runScripts: 'outside-only', pretendToBeVisual: true });
const w = dom.window, d = w.document; w.scrollTo = () => {};
w.eval(fs.readFileSync(path.join(dir, 'i18n.js'), 'utf8'));
// key parity
const S = w.HF_STRINGS; const fails = [];
const keys = (o, p='') => Object.entries(o).flatMap(([k,v]) => (v && typeof v==='object' && !Array.isArray(v)) ? keys(v, p+k+'.') : [p+k]);
const en = keys(S.en).sort();
for (const l of ['ru','kz']) { const k = keys(S[l]).sort(); const miss = en.filter(x=>!k.includes(x)), extra=k.filter(x=>!en.includes(x) && !['months','monthsShort'].includes(x)); if (miss.length||extra.length) fails.push(`${l} keys miss=${miss} extra=${extra}`); }
w.eval(fs.readFileSync(path.join(dir, 'app.js'), 'utf8'));
const HF = w.HabitFlow; const st = () => HF.state();
const $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
const click = el => { if (!el) throw new Error('missing element'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
const go = r => { w.location.hash = '#/' + r; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
const ok = (c, m) => { if (!c) fails.push(m); };
const noUndef = (tag) => { const t = d.body.innerHTML; ok(!/undefined|NaN|\[object/.test(t), `${tag}: has undefined/NaN`); };
// 1 welcome
ok($('.welcome'), 'welcome shown first');
ok($$('.pill').length === 3, '3 pills');
click($('[data-lang="kz"]')); ok($('.welcome__title').textContent === 'Күн сайын шағын әдеттер', 'KZ welcome title');
ok($('.btn--primary').textContent === 'Бастау', 'KZ get started');
click($('[data-lang="ru"]')); ok($('[data-lang="ru"]').getAttribute('aria-checked')==='true', 'RU pill active');
click($('[data-lang="en"]'));
// 2 pick
click($('[data-go="pick"]')); ok($('.topbar__step').textContent === 'Step 1 of 2', 'step 1 of 2');
ok($$('.chip').length === 9, '9 chips');
ok($('.btn--primary').textContent === 'Continue (3)', 'continue (3) with defaults');
ok($('[data-pick="read"]').getAttribute('aria-disabled')==='true', '4th disabled at 3');
click($('[data-pick="gym"]')); click($('[data-pick="read"]'));
ok(st().picks.join()==='study,water,read', 'swap gym->read: '+st().picks);
click($('[data-pick="read"]')); click($('[data-pick="gym"]'));
// 3 remind
click($('[data-go="remind"]')); ok($('.topbar__step').textContent === 'Step 2 of 2', 'step 2 of 2');
click($('[data-remind="08:00"]')); ok(st().reminders.join()==='08:00,20:00', 'multi reminders');
click($('[data-remind="off"]')); ok(st().reminders.length===0, 'no reminders');
click($('[data-remind="20:00"]'));
click($('[data-finish-onb]'));
// 4 today
ok($('.summary'), 'today shown'); ok(!$('#tabbar').hidden, 'tabbar visible');
ok($$('.tab').map(t=>t.textContent).join('|')==='Today|Habits|Stats|Profile', 'tabs EN');
ok($('.summary__value').textContent==='0 of 3 done', '0 of 3');
click($('[data-check="study"]')); ok($('.summary__value').textContent==='1 of 3 done', '1 of 3');
ok(!$('#snackbar').hidden && $('#snackAction').textContent==='Undo', 'undo snackbar');
click($('#snackAction')); ok($('.summary__value').textContent==='0 of 3 done', 'undo works');
['study','water','gym'].forEach(k=>click($(`[data-check="${k}"]`)));
ok($('.banner'), 'all done banner'); ok($('.ring.is-complete'), 'ring complete'); ok(/13-day streak/.test($('.tag--streak').textContent), '13-day streak');
ok(/3 of 3 this week/.test($('[data-check="gym"]').textContent), 'gym 3 of 3 this week');
noUndef('today EN');
// KZ today texts
st().lang='kz'; HF.render();
ok($('.summary__value').textContent==='3-тен 3 орындалды', 'KZ 3 of 3: '+$('.summary__value').textContent);
ok($$('.tab').map(t=>t.textContent).join('|')==='Бүгін|Әдеттер|Статистика|Профиль', 'tabs KZ');
st().lang='ru'; HF.render(); ok(/Серия 13 дней/.test($('.tag--streak').textContent), 'RU streak plural');
st().lang='en';
// uncheck one for grace
click($('[data-check="gym"]')); HF.render();
// 5 notifications -> grace
go('notifications'); ok($$('.row--notif').length===4, '4 notifications');
click($('[data-grace-open]'));
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  await sleep(20);
  ok(!$('#overlay').hidden && /Skip today/.test($('#overlay').textContent), 'grace sheet open');
  click($('[data-grace-use]'));
  ok(st().graceToday && $('#overlay').hidden, 'grace used');
  ok($('.tag--grace'), 'grace tag on unchecked habit');
  ok($('.alert--warning'), 'grace alert shown');
  go('notifications'); click($('[data-grace-open]')); await sleep(20);
  ok(!$('[data-grace-use]') && /used this week/.test($('#overlay').textContent), 'second grace not possible');
  click($('#overlay .btn[data-close]'));
  // 6 create habit: limit
  click($('[data-new-habit]')); ok($('#createForm'), 'create shown');
  $('#createForm').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
  ok($('.has-error') && $('#nameHint').textContent === 'Enter a habit name', 'empty name error');
  const inp = $('#habitName'); inp.value = 'Read 20 pages'; inp.dispatchEvent(new w.Event('input', { bubbles: true }));
  ok(!$('.has-error'), 'error clears on input');
  click($('[data-freq="days"]')); ok($$('.num').length === 7, 'by days shows 7');
  click($('[data-freq="week"]')); click($('[data-times="4"]')); ok(st().draft.times === 4, 'times 4');
  click($('[data-toggle="d-reminder"]')); ok(st().draft.reminder === false, 'toggle reminder');
  $('#createForm').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
  ok(/You already have 3 habits/.test($('#overlay').textContent), 'limit dialog');
  click($('[data-archive]'));
  ok(st().picks.join() === 'water,gym' && st().custom.length === 1, 'archived one, added custom: ' + st().picks);
  ok(/Read 20 pages/.test($('.habit-list').textContent), 'custom habit on today');
  { const g = st().graceToday; st().graceToday = false; HF.render(); ok(/0 of 4 this week/.test($('.habit-list').textContent), 'custom meta2'); st().graceToday = g; HF.render(); }
  ok(/Grace day used|0 of 4 this week/.test($('.habit-list').textContent), 'custom meta: ' + $('.habit-list').textContent.replace(/\s+/g, ' '));
  noUndef('today after create');
  // 7 habits tab -> detail
  click($$('.tab')[1]); ok($('.streak-card'), 'detail shown'); ok($$('.cal__cell').length >= 28, 'calendar');
  ok($('.cal__cell.is-today'), 'today marked'); ok($('.cal__cell.is-grace'), 'grace cell');
  click($('[data-month="-1"]')); ok(st().monthOffset === -1, 'prev month');
  noUndef('detail');
  // 8 stats
  click($$('.tab')[2]); ok($$('.chart__col').length === 7, '7 bars week');
  click($('[data-period="month"]')); ok($$('.chart__col').length === 4, '4 bars month');
  click($('[data-period="all"]')); ok($$('.chart__col').length === 6, '6 bars all');
  noUndef('stats');
  // 9 settings: language + theme
  click($$('.tab')[3]); ok($('.profile'), 'settings');
  click($('.row [data-lang="kz"]')); ok($('.page-head h1').textContent === 'Баптаулар', 'settings KZ');
  ok($$('.tab').map(t => t.textContent).join('|') === 'Бүгін|Әдеттер|Статистика|Профиль', 'tabs KZ after switch');
  click($('[data-toggle="theme"]')); ok(d.documentElement.dataset.theme === 'dark', 'dark theme');
  click($('[data-toggle="theme"]')); ok(d.documentElement.dataset.theme === 'light', 'light theme back');
  click($('.row [data-lang="en"]'));
  // 10 invite -> partner -> cheer
  click($('[data-go="invite"]')); ok($('.share'), 'invite');
  click($('[data-copy]')); await sleep(10); ok(/Link copied/.test($('#snackText').textContent), 'copy snack');
  click($('[data-invite]')); ok($('.week'), 'partner view'); ok($$('.wk').length === 7, 'week dots');
  noUndef('partner');
  click($('[data-cheer]')); ok(/Cheer sent/.test($('#snackText').textContent), 'cheer sent');
  // 11 signup with email validation
  go('signup'); const em = $('input[name="email"]'); em.value = 'bad'; em.dispatchEvent(new w.Event('input', { bubbles: true }));
  const term = $('input[name="terms"]'); term.checked = true; term.dispatchEvent(new w.Event('change', { bubbles: true }));
  ok(!$('#signupForm [type=submit]').disabled, 'submit enabled after terms');
  $('#signupForm').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
  ok($('.has-error') && /valid email/.test($('#emailHint').textContent), 'email error');
  const em2 = $('input[name="email"]'); em2.value = 'a@mail.kz'; em2.dispatchEvent(new w.Event('input', { bubbles: true }));
  $('#signupForm').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
  ok(st().account && $('.summary'), 'account created -> today');
  // 12 every screen x language has no undefined
  for (const lang of ['en', 'ru', 'kz']) { st().lang = lang; for (const r of ['welcome', 'pick', 'remind', 'today', 'habit', 'stats', 'settings', 'notifications', 'create', 'signup', 'invite', 'partner']) { go(r); noUndef(r + ' ' + lang); } }
  // 13 about -> reset
  st().lang = 'en'; go('settings'); click($('[data-about]')); ok(/Restart demo/.test($('#overlay').textContent), 'about sheet');
  click($('[data-reset]')); ok($('.welcome') && !st().onboarded, 'reset to welcome');
  console.log(fails.length ? 'FAIL\n- ' + fails.join('\n- ') : 'ALL PASS');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.log('ERROR', e.stack, '\n', fails.join('\n')); process.exit(1); });
