# HabitFlow — AI tools and submission checklist

## AI tools used (for the defense and the submission)

| Tool | What it was used for | Stage |
|---|---|---|
| Claude (Anthropic) | Planning the stages and the schedule | All |
| Claude (Anthropic) | Drafting the text of Brief v2.0 and the JTBD document | 1, 2 |
| Claude (Anthropic) via the Figma connection | Building the Figma file: Variables, UI kit, screens in EN, RU and KZ, state and desktop screens, the Variables prototype, user flows, the slides | 3–6, 8 |
| Claude (Anthropic) | Writing the HTML, CSS and JS of the Today screen and its README | 7 |
| Claude (Anthropic), code prepared for Figma Make | Interactive key scenario: onboarding, Today with Undo and grace day, Stats, Partner, Profile, EN/RU/KZ, light and dark (07_Code/habitflow-make) | 7 |
| Claude (Anthropic) | Rewriting the code to match the final Figma prototype (07_Code/habitflow-web), testing it in jsdom, publishing the project to GitHub and GitHub Pages | 7 |
| Claude (Anthropic) with web search | Finding research and guidelines (habit science, WCAG 2.2, Apple and Google targets, competitors); every source opened and checked (09_Research) | 1, 2, 8 |
| [add any other tools you used, e.g. image generation or translation] | | |

The team reviewed and edited every result and is responsible for the design decisions.
Before the defense, check this table and correct anything that is not accurate for your work.

## Rubric checklist

| Stage | Points | Deliverable | Status |
|---|---|---|---|
| 1 Brief | 10 | 01_Brief/Brief_v2_HabitFlow.pdf (7 pages, section 16 Research basis) | Done; add surnames and group |
| 2 JTBD | 10 | 02_JTBD/JTBD_HabitFlow.pdf (decisions now cite evidence) | Done |
| 3 User flows | 10 | Figma page 02 User Flows (Guest, Registered, Partner); the old FigJam board is outdated | Done |
| 4 UI kit | 10 | Figma page 04 UI Kit (25 documented components with 96 variants incl. Hover, 22 icons, colour palette Light/Dark, layout grid) | Done |
| 5 UI design | 15 | Figma page 06 Screens (11 screens × EN/RU/KZ + 13 states = 46 mobile frames; dark theme through Variables) and page 06b Desktop (6 screens 1440×1024) | Done |
| 6 Prototype + Variables | 15 | Figma page 07 Prototype: 29 frames (23 mobile, 6 desktop), 115 transitions, 5 flows | Done; click through it once in Present mode |
| 7 Design to code | 15 | 07_Code/habitflow-web (whole app as in the prototype). Repo: https://github.com/Makhkam11-good/habitflow · Live: https://makhkam11-good.github.io/habitflow/ | Done; open the live link once on your phone |
| 8 Presentation | 15 | Figma page 09 Presentation (15 slides, updated 13 Dec) + 08_Presentation/Speaker_notes_HabitFlow.md (with research-backed answers) | Done; export the PDF, rehearse with the timer |

## Before the defense
- Add your surnames and group to the brief (01_Brief), then export the PDF again.
- Click through the prototype and the live app (https://makhkam11-good.github.io/habitflow/) once.
- Export the 15 slides to PDF from Figma (page 09, select all slides → File → Export frames to PDF) and save it as 08_Presentation/HabitFlow_slides.pdf.
- Usability test with SUS is planned after the defense: do not report a SUS score until it is done.
