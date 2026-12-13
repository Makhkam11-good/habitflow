# HabitFlow — сценарий защиты (14 декабря 2026)

Слайды: Figma-файл HabitFlow, страница **09 Presentation**, режим Present → flow «Defense slides»
(https://www.figma.com/design/UswduLK5bzz2XRm3AuYVAU). Клик или стрелка → следующий слайд.
PDF для сдачи: в Figma выделить 14 слайдов → File → Export frames to PDF.

Время: около 12 минут + 5 минут вопросов. M = Makhkambek (UX), S = Shakhruz (UI).

Перед защитой открыть заранее во вкладках:
1. Figma, страница 07 Prototype (для демо 1).
2. 07_Code/habitflow-today/index.html в браузере, во весь экран (для демо 2).
3. FigJam с user flows (на случай вопроса).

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
| 9 | Variables | S | 0:45 |
| 10 | Prototype + **демо 1** | S | 2:00 |
| 11 | Design to code + **демо 2** | M | 1:30 |
| 12 | Quality | S | 0:45 |
| 13 | AI tools, next steps | M + S | 0:30 |
| 14 | Thank you | оба | — |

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
The full diagram with decisions is on our FigJam board.

**7. UI kit (S).** Everything is built on Figma Variables: five collections for primitives, colour with light and dark modes,
spacing and radius, language, and prototype state. Each variable has a web code name, so it maps directly to CSS.
On top of the tokens we built 12 components with variants, like the habit card with To do and Done, and a progress ring with four states, plus 22 icons.

**8. UI design (S).** These are six of our twelve high-fidelity screens. The style is calm and warm: teal for focus,
amber for small wins, paper background instead of pure white, and large touch targets.

**9. Variables (S).** We didn't draw separate dark or Russian screens. The same screen switches theme or language by changing
the variable mode on the frame. We also left room for Kazakh and Russian text, which is up to 30% longer.

**10. Prototype + demo 1 (S).** The prototype is driven by Variables. Let me show it.
*Demo: tap two habits → the ring and "2 of 3 done" update, the snackbar appears → tap Undo → tap all three → "All done" banner
→ Profile tab → Dark theme → switch to KZ and RU → back to Today.*
Behind this: done1 to done3, doneCount, showUndo, and a conditional that sets allDone when doneCount equals 3.

**11. Design to code + demo 2 (M).** Then we built the Today screen in HTML, CSS and JavaScript. The CSS uses only the tokens
exported from our Variables, and the prototype variables map to the same state in code.
*Demo: tap a habit → Undo → all three → banner → switch EN, RU, KZ (the date changes too) → dark theme.*

**12. Quality (S).** We designed for WCAG 2.2 AA: key text has 5 to 8 to 1 contrast, touch targets are at least 44 points,
every icon has a label, and the code announces progress to screen readers. Key decisions: Today is the home tab,
one tap plus Undo instead of a confirm dialog, a grace day instead of a streak reset, and guest mode before sign-up.

**13. AI tools and next steps (M + S).** We used Claude for planning, drafting texts, building parts of the Figma file and the code;
we reviewed every result. Next, we want to run a usability test with five users and SUS, and design the widget and achievements.

**14. Thank you (both).** Thank you! We're happy to answer questions.

## Likely questions

- **Why no admin role?** No public user content to moderate; templates and translations ship with the app.
- **How is the grace day different from just ignoring misses?** One miss per week keeps the streak; a second miss resets it, and the app explains this.
- **Why Variables and not separate frames?** One source of truth: a change in a token updates all screens, all themes, and the code.
- **How did you validate?** Metrics are targets now; a moderated test with 5 users and SUS is planned. Contrast was checked by calculation.
- **What did AI do and what did you do?** See slide 13 and the AI tools list in 10_Submission. Be ready to explain every design decision yourselves.

## Research-backed answers (added 12 Dec, sources in 09_Research)

- **Why only 3 habits at the start?** Habits took 66 days on average to become automatic in the UCL study (Lally et al., 2010). Fewer habits keep the first weeks manageable.
- **Doesn't a grace day make streaks meaningless?** In the same study one missed day did not affect habit formation. Sharif and Shu (2017) found that with a small reserve 55% got back on track after a miss, versus 37% with a strict goal. Duolingo reports that streak freezes raised daily activity.
- **Why an accountability partner?** A meta-analysis of 138 studies (Harkin et al., 2016) found that monitoring progress helps, and more so when progress is shared with others.
- **Why ask for a reminder time?** "When and where" plans had an average effect of d = 0.65 across 94 studies (Gollwitzer and Sheeran, 2006).
- **Are the touch targets accessible?** WCAG 2.2 AA asks for at least 24×24 CSS px; Apple uses 44 pt and Google 48 dp. All our targets are 44 to 48 px.
- **What did you do with Figma Make?** The whole key scenario (onboarding, Today with Undo and grace day, Stats, Partner, Profile) was built as an interactive app with the same tokens as our Figma Variables. Files are in 07_Code/habitflow-make.
