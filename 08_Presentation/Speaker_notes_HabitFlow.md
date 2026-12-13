# HabitFlow — сценарий защиты (14 декабря 2026)

Слайды: Figma-файл HabitFlow, страница **09 Presentation**, режим Present → flow «Defense slides»
(https://www.figma.com/design/UswduLK5bzz2XRm3AuYVAU). Клик или стрелка → следующий слайд.
PDF для сдачи: в Figma на странице 09 выделить все 15 слайдов → File → Export frames to PDF
(из облачной среды выгрузить PDF не удалось, это нужно сделать в Figma самим).

Ссылки: живая версия https://makhkam11-good.github.io/habitflow/ · код https://github.com/Makhkam11-good/habitflow
(папка 07_Code/habitflow-web).

Время: около 12 минут + 5 минут вопросов. M = Makhkambek (UX), S = Shakhruz (UI).

Перед защитой открыть заранее во вкладках:
1. Figma, страница 07 Prototype → Present, flow «1 Onboarding → Today» (для демо 1).
2. Живая версия https://makhkam11-good.github.io/habitflow/?reset во весь экран (для демо 2).
   Запасной вариант без интернета: 07_Code/habitflow-web/index.html.
3. Figma, страница 02 User Flows и 06b Screens — Desktop (на случай вопроса).

| # | Слайд | Кто | Время |
|---|---|---|---|
| 1 | Title | M | 0:30 |
| 2 | Problem | M | 1:00 |
| 3 | Users | M | 0:45 |
| 4 | Brief v2.0 | M | 1:00 |
| 5 | JTBD | M | 1:00 |
| 6 | User flows | M | 0:45 |
| 7 | UI kit | S | 1:00 |
| 8 | UI design | S | 0:45 |
| 9 | States and desktop | S | 0:45 |
| 10 | Variables | S | 0:30 |
| 11 | Prototype + **демо 1** | S | 2:00 |
| 12 | Design to code + **демо 2** | M | 1:30 |
| 13 | Quality | S | 0:30 |
| 14 | AI tools, next steps | M + S | 0:30 |
| 15 | Thank you | оба | — |

## Text (English)

**1. Title (M).** Hi, we are team Lucky Guys. I'm Makhkambek, UX lead, and this is Shakhruz, UI lead.
Our project is HabitFlow: a habit tracker in Kazakh, Russian and English with one-tap check-ins and forgiving streaks.

**2. Problem (M).** People start habit trackers and quit within weeks. Our persona Aruzhan says it best: one missed day,
the streak goes to zero, and she quits. Trackers also assume every habit is daily, put paywalls first, and have no Kazakh.
But a habit needs about 66 days to become automatic. So our question was: how might we make tracking fast and forgiving
enough that people keep going for those 66 days?

**3. Users (M).** Our primary users are students like Aruzhan, and young professionals like Daniyar, whose gym days change
every week. The product has three roles: a guest with no account, a registered user, and an accountability partner who sees only shared habits.

**4. Brief v2.0 (M).** We rewrote the Lab 7 brief. We added a problem statement, measurable metrics, the three roles,
17 functional requirements with MoSCoW priority, 8 non-functional requirements, and a clear scope.
Our key targets: first habit in under 60 seconds, a check-in in one tap, and a SUS score of 75 or more.
These are targets; we will test them after the defense.

**5. JTBD (M).** The main job is to make a new behaviour automatic. We mapped it into 7 steps, from deciding to staying
accountable, and for each step we show what goes wrong today and how HabitFlow helps. There are also emotional and social jobs:
not feeling guilty after a bad day, and keeping your word to one close friend. The JTBD document has 10 job stories linked to requirements.

**6. User flows (M).** Each role has its own flow. A guest goes from install to the first check-in in a few steps, with no account.
A registered user keeps the guest's habits after sign-up and can invite a partner. The partner opens a link and sees only the shared habits.
The full diagrams with decisions, system responses and error paths are on page 02 of our Figma file.

**7. UI kit (S).** Everything is built on Figma Variables: five collections for primitives, colour with light and dark modes,
spacing and radius, language, and prototype state. Each variable has a web code name, so it maps directly to CSS.
On top of the tokens we built 25 components with 96 variants, including Hover states, like the habit card with To do and Done and a progress ring with four states, plus 22 icons and a layout grid: 4 columns on mobile, 12 on desktop.

**8. UI design (S).** These are six of our eleven main screens. Each one exists in English, Russian and Kazakh, and together
with 13 state screens that makes 46 mobile frames. The language is picked once, with the EN, RU and KZ buttons on Welcome,
and onboarding takes two steps. The style is fresh and light: lime for focus and progress, amber for small wins, white cards on a light grey background, and large touch targets.

**9. States and desktop (S).** A real app is more than the happy path, so we designed the states too: the grace day sheet,
form and email errors, the three-habit limit, empty screens, an expired invite, notifications and offline.
We also made six desktop screens at 1440 by 1024 with a sidebar component, using the same tokens and language variables.

**10. Variables (S).** We didn't draw separate dark or Russian screens. The same screen switches theme or language by changing
the variable mode on the frame. All 173 texts are language variables. We also left room for Kazakh and Russian text, which is up to 30% longer.

**11. Prototype + demo 1 (S).** The prototype is driven by Variables: 29 frames, 23 mobile and 6 desktop, 115 transitions and 5 flows. Let me show it.
*Demo (flow 1): tap KZ and RU on Welcome, back to EN → Get started → pick habits → reminder → Today: tap two habits → the ring and "2 of 3 done" update, the snackbar appears → tap Undo → tap all three → "All done" banner
→ Profile tab → Dark theme → back to Today. If there is time: flow 5 Desktop.*
Behind this: done1 to done3, doneCount, showUndo, and a conditional that sets allDone when doneCount equals 3.

**12. Design to code + demo 2 (M).** Then we built the whole app in HTML, CSS and JavaScript, following the prototype screen by screen.
The CSS uses only the tokens exported from our Variables, all texts come from the same 173 language variables,
and the prototype variables map to the same state in code. It is live on GitHub Pages, and the code is on GitHub.
*Demo (live link): choose a language on Welcome → onboarding → Today: tap a habit → Undo → all three → banner → Settings: RU, KZ (the date changes too) → dark theme → Stats.*

**13. Quality (S).** We designed for WCAG 2.2 AA: key text has 5 to 8 to 1 contrast, touch targets are at least 44 points,
every icon has a label, and the code announces progress to screen readers. Key decisions: Today is the home tab,
one tap plus Undo instead of a confirm dialog, a grace day instead of a streak reset, and guest mode before sign-up.

**14. AI tools and next steps (M + S).** We used Claude for planning, drafting texts, building parts of the Figma file, writing and testing the web app and publishing it;
we reviewed every result. Next, we want to run a usability test with five users and SUS, and design the widget and achievements.

**15. Thank you (both).** Thank you! We're happy to answer questions.

## Likely questions

- **Why no admin role?** No public user content to moderate; templates and translations ship with the app.
- **How is the grace day different from just ignoring misses?** One miss per week keeps the streak; a second miss resets it, and the app explains this.
- **Why Variables and not separate frames?** One source of truth: a change in a token updates all screens, all themes, and the code.
- **How did you validate?** Metrics are targets now; a moderated test with 5 users and SUS is planned. Contrast was checked by calculation.
- **What did AI do and what did you do?** See slide 14 and the AI tools list in 10_Submission. Be ready to explain every design decision yourselves.

## Research-backed answers (added 12 Dec, sources in 09_Research)

- **Why only 3 habits at the start?** Habits took 66 days on average to become automatic in the UCL study (Lally et al., 2010). Fewer habits keep the first weeks manageable.
- **Doesn't a grace day make streaks meaningless?** In the same study one missed day did not affect habit formation. Sharif and Shu (2017) found that with a small reserve 55% got back on track after a miss, versus 37% with a strict goal. Duolingo reports that streak freezes raised daily activity.
- **Why an accountability partner?** A meta-analysis of 138 studies (Harkin et al., 2016) found that monitoring progress helps, and more so when progress is shared with others.
- **Why ask for a reminder time?** "When and where" plans had an average effect of d = 0.65 across 94 studies (Gollwitzer and Sheeran, 2006).
- **Are the touch targets accessible?** WCAG 2.2 AA asks for at least 24×24 CSS px; Apple uses 44 pt and Google 48 dp. All our targets are 44 to 48 px.
- **Where is the code and does it match the design?** 07_Code/habitflow-web, live at makhkam11-good.github.io/habitflow. It repeats the Figma prototype: the same screens and flows, colours from the Color variables, texts from the Language variables. An automatic walkthrough test checks every flow in all three languages.
- **What about Figma Make?** We first prepared the key scenario for Figma Make (07_Code/habitflow-make, an earlier version). The final code is habitflow-web, published on GitHub Pages.
