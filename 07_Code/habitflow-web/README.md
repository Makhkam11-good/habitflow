# HabitFlow web app (Stage 7: Design to code)

**Live:** https://makhkam11-good.github.io/habitflow/07_Code/habitflow-web/
**Figma:** https://www.figma.com/design/UswduLK5bzz2XRm3AuYVAU

A working web version of the HabitFlow mobile app, built from the Figma file:
the same screens, flows, colours and texts as the Figma prototype (page 07).
Plain HTML, CSS and JavaScript, no build step and no dependencies, so it runs
from GitHub Pages or straight from the folder.

## How to run

- Open the live link above, or
- open `index.html` in a browser, or
- serve the folder: `npx serve .` and open the address it prints.

Add `?reset` to the address to start the demo from the beginning
(progress is kept in the browser's localStorage).
On a wide screen the app is shown in a 390×844 phone frame; on a phone it fills the screen.

## What you can do

| Flow | Screens |
| --- | --- |
| Onboarding | Welcome with language choice (EN/RU/KZ) → Step 1 of 2: pick up to 3 habits → Step 2 of 2: reminder times |
| Daily use | Today: progress ring, check a habit off, Undo (5 s), grace day sheet (one per week), new habit form with validation and the 3-habit limit dialog |
| Progress | Habit detail (streak, Day N of 66, calendar), Stats (Week / Month / All time, weekly chart, per-habit progress) |
| Social | Invite a partner (copy / share link), partner view with "Send a cheer" |
| Settings | Language, dark theme, reminders, grace day, week start, about, restart demo |
| Other | Sign up (email validation, Apple / Google buttons), notifications |

## From Figma to code

- `tokens.css`: the Figma Variables (collection Color, modes Light and Dark) as CSS custom properties.
  Dark theme switches with `data-theme="dark"`, exactly like switching the mode in Figma.
- `i18n.js`: every string comes from the Figma Language variables (EN/RU/KZ, 173 strings),
  with Russian plural forms and Kazakh number suffixes.
- `styles.css`: components from the UI kit (buttons with hover/active/disabled, inputs with
  focus/error, chips, pills, switches, habit card, progress ring, segmented control,
  tab bar, bottom sheet, dialog, snackbar). Only tokens are used for colour.
- `app.js`: the screens and the prototype's logic (hash routes such as `#/today`, `#/stats`).

## Accessibility

Buttons and inputs have labels and roles (tabs, switches, dialogs), focus moves to the
heading on each screen, focus outlines are visible, buttons, chips and icon buttons are 44–52 px high,
and animations are turned off when the system asks for reduced motion.

## Testing

`tests/walkthrough.test.js` clicks through every flow in all three languages
in jsdom (62 checks: navigation, Undo, grace day, form errors, habit limit, stats,
settings, invite, sign up, no missing strings).

```
npm install jsdom
node tests/walkthrough.test.js
```

## Team

Lucky Guys: Makhkambek (UX Lead), Shakhruz (UI Lead). UI/UX course final project, December 2026.
Code drafted with Claude (Anthropic) and reviewed by the team.
