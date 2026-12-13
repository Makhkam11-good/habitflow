# HabitFlow — UI/UX final project (Lucky Guys)

HabitFlow is a mobile habit tracker for students and young professionals: up to 3 habits at a time,
one grace day per week so a single miss does not break the streak, and an accountability partner.

- **Live app:** https://makhkam11-good.github.io/habitflow/
- **Figma (design, UI kit, screens, prototype, slides):** https://www.figma.com/design/UswduLK5bzz2XRm3AuYVAU
- **Code:** [`07_Code/habitflow-web`](07_Code/habitflow-web) (plain HTML/CSS/JS, see its README)
- **Team:** Makhkambek (UX Lead), Shakhruz (UI Lead)
- **Defense:** Monday, December 14, 2026

## Run the app locally

Open `07_Code/habitflow-web/index.html` in a browser, or run `npx serve 07_Code/habitflow-web`.
Add `?reset` to the address to start from the beginning.

## Repository map / Карта репозитория

Все файлы проекта лежат по папкам этапов.

| Папка | Что внутри | Этап и баллы |
| --- | --- | --- |
| 00_Plan | план, состояние Figma-файла | — |
| 01_Brief | бриф v2.0 (HTML и PDF) | Этап 1, 10 |
| 02_JTBD | job stories, таблица JTBD (HTML и PDF) | Этап 2, 10 |
| 03_User_Flows | флоу по ролям (Guest, User, Partner), основная версия в Figma, стр. 02 | Этап 3, 10 |
| 04_UI_Kit | UI kit в Figma, стр. 04 (ссылка в README папки) | Этап 4, 10 |
| 05_UI_Screens | экраны в Figma, стр. 06 и 06b | Этап 5, 15 |
| 06_Prototype | прототип на Variables в Figma, стр. 07 | Этап 6, 15 |
| 07_Code | код интерфейса и живая версия | Этап 7, 15 |
| 08_Presentation | заметки докладчика; слайды в Figma, стр. 09 | Этап 8, 15 |
| 09_Research | источники и решения | исходники |
| 10_Submission | список ИИ-инструментов и чек-лист для сдачи | сдача |

План (для команды): https://claude.ai/artifact/5sJTTJQm86bTnLXds3uDKp

## Журнал работы

## Обновление 12.12
- 07_Code/habitflow-today: рабочий код экрана Today (открыть index.html), README с маппингом Figma → код.
- Слайды защиты: Figma, страница 09 Presentation (14 слайдов, flow «Defense slides»).
- 08_Presentation/Speaker_notes_HabitFlow.md: сценарий на ~12 минут, кто что говорит, вопросы.
- 10_Submission/AI_tools_and_checklist.md: список AI-инструментов и чек-лист по критериям.

## Проверка 12.12 (вторая половина дня)
- Figma: заполнены страницы 01 Brief & JTBD, 03 Moodboard, 05 Wireframes, 08 Code Handoff; в UI Kit добавлен блок Foundations (цвета Light/Dark, шрифты, отступы, скругления, тени).
- Экраны: RU и KZ экраны «Привычка» и «Настройки» переведены полностью, исправлены несостыковки (серия 12/13 дней, воскресенье в статистике, день отсрочки у партнёра, тумблер тёмной темы), на экран регистрации добавлен вход через Apple и Google.
- Слайды 1, 8, 9 и 10 обновлены свежими копиями исправленных экранов.
- Бриф: исправлены радиус скруглений, шрифт, описание кода и раздел про ИИ; PDF пересобран (6 страниц).

## Правки 12.12 (вечер, по голосовым)
- Прототип (стр. 07): кольцо прогресса считается по doneCount через переменные ring0–ring3 и allDone; при 3 из 3 кольцо полное, «0/3» больше не показывается. Фреймы раздвинуты, соседний экран не заходит в кадр.
- Экраны (стр. 06): только светлая тема, тёмные копии удалены. Тёмная тема и языки переключаются режимами Variables (Color: Light/Dark, Language: EN/RU/KZ), как в прототипе.
- User flows (стр. 02): заново для трёх ролей (Гость, Зарегистрированный, Партнёр): вход, действия, решения, ответы системы, ошибки, легенда. Эта страница теперь основная, старая доска FigJam больше не нужна.
- UI-кит (стр. 04): разделы Foundations, Icons, Buttons, Inputs, Selection controls, Navigation, Feedback, Data display, Habit components; у каждого компонента подпись. Новые: размеры кнопок S/M/L, Icon button, Segmented control, Tabs, Day chip, Badge, Avatar, Top bar, List row, Progress bar, Stat tile, Bottom sheet, Dialog, Empty state.
- Moodboard и слайды 6, 7, 9 обновлены под эти правки (на слайде 9 оставлен один тёмный пример как демонстрация режима Color).

## Правки 12.12 (поздний вечер): Make, исследования, перепроверка
- 07_Code/habitflow-make: интерактивный ключевой сценарий (онбординг → Today с Undo и днём отдыха → Stats → Partner → Profile), EN/RU/KZ, светлая/тёмная тема на тех же токенах. Логика проверена в jsdom. Создан пустой файл Figma Make «HabitFlow · Key scenario (Make)» (figma.com/make/pgfvjIA1VniFjt80h6xdK7); загрузить код из этой среды не удалось — сеть закрыта для загрузки в Figma.
- 09_Research/Research_and_sources.md: 13 источников (Lally, Harkin, Gollwitzer, Sharif & Shu, Duolingo, Loop, Habitify, Streaks, WCAG 2.2, Google, Apple) с решениями и ответами для защиты.
- Бриф: новый раздел 16 «Research basis», строки про Make и веб-поиск в разделе 15; PDF 7 страниц.
- JTBD: колонка Evidence в «From jobs to design decisions» + решение про время напоминания (JS-06).
- Слайды: на слайде 12 карточка «Research behind the decisions», цели 44–48 px; на слайде 13 строки про сценарий и исследования.
- Speaker notes: блок ответов с источниками. 10_Submission: список ИИ и чеклист обновлены.
- Согласовано: день отдыха — один в неделю (бриф, JTBD, код, исследования).

## Правки 13.12 (утро): переключение языков в прототипе
- Причина: часть текстов не была привязана к языковым переменным — названия и подписи привычек (в том числе в скрытых состояниях «выполнено»), «Get started», «Log in», «New habit», имена в профиле. Поэтому после переключения часть экрана оставалась на английском.
- Привязаны все тексты на трёх экранах прототипа (страница 07); проверка скриптом: непривязанных слов не осталось (кроме названия HabitFlow, почты, времени и цифр).
- На экран Welcome добавлен выбор языка EN/RU/KZ (те же действия Set variable mode), теперь язык можно сменить с первого экрана.
- Исправлен пробел в казахской строке «3-тен 0 орындалды». Подсказка «How to demo» обновлена.

## Правки 13.12 (день): объём как у референса
- Тексты всех 12 экранов привязаны к переменным языка (173 строки EN/RU/KZ). Ряды RU и KZ на странице 06 Screens теперь копии с переключённым режимом Language, а не ручной перевод (36 экранов).
- 13 новых мобильных экранов состояний (y=3250 на странице 06): пустой Today, лист дня отдыха, пропущенный день, Undo, ошибка в форме привычки, лимит 3 привычек, шаг 3 онбординга (время напоминания), пустая статистика, ошибка email при регистрации, просроченное приглашение, нет партнёра, уведомления, офлайн.
- Новая страница 06b Screens — Desktop: компонент Desktop/Sidebar (5 вариантов) и 6 экранов 1440×1024 (Today, Stats, Habit detail, Create habit как диалог, Partner, Settings).
- Прототип (страница 07): 30 кадров, 120 переходов, 5 сценариев (онбординг, Today/статистика, партнёр, уведомления и день отдыха, десктоп). Язык и тема по-прежнему через Variables.

## Правки 13.12 (день, часть 3): язык и кнопки
- Язык выбирается один раз: кнопками EN/RU/KZ на Welcome. Отдельный шаг «Выберите язык» убран из прототипа и со страницы 06 Screens, экраны перенумерованы (11 экранов), онбординг теперь «Шаг 1 из 2», «Шаг 2 из 2». User flow (Guest) и слайды 06/08 обновлены.
- Кнопки EN/RU/KZ на Welcome и в Настройках больше не наезжают друг на друга.
- В прототипе все компоненты с текстами (нижнее меню, боковая панель, карточки, кнопки) переведены на прямую привязку к языку, чтобы язык менялся сразу на всех элементах.

## Проверка по заданию 13.12 (день, часть 4)
- Этап 4: у Button и Text field добавлено состояние Hover; в Foundations новая карточка Layout grid (моб.: 4 колонки, поля 24, промежуток 16; десктоп: 12 колонок, поля 32, промежуток 24). Сетка наложена на 46 мобильных и 6 десктопных фреймов.
- Осталось: код 07_Code/habitflow-make ещё с отдельным шагом языка («Step n of 3») — привести к Figma; деплой или репозиторий; цифры на слайдах (тёмные экраны, число фреймов); экспорт презентации PDF/PPTX; фамилии и группа в брифе, имя файла Brief_Group_ProjectName.pdf.


## Этап 7, 13.12: код приведён к Figma и выложен на GitHub
- Новый код: 07_Code/habitflow-web. Повторяет прототип Figma: язык выбирается на Welcome, онбординг «Шаг 1 из 2» и «Шаг 2 из 2», Today, карточка привычки, статистика, настройки, приглашение и экран партнёра, регистрация, уведомления, лист дня отдыха, лимит 3 привычек. Тексты EN/RU/KZ взяты из переменных Language, цвета из переменных Color (Light/Dark).
- Проверка: автотест в jsdom проходит все сценарии на трёх языках (07_Code/habitflow-web/tests).
- Репозиторий: https://github.com/Makhkam11-good/habitflow (публичный, вся папка проекта по этапам).
- Живая версия (GitHub Pages): https://makhkam11-good.github.io/habitflow/ (открывает 07_Code/habitflow-web).
- Старые версии кода (habitflow-make, habitflow-today) оставлены для истории.
