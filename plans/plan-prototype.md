# План: прототип игры it-works-on-my-machine

## Цель

Опубликовать на GitHub Pages веб-страницу, на которой с телефона, держа его горизонтально, можно сыграть вопросы игры с подсчётом очков. Прототип маленький: самый простой код, который делает экраны из раздела «Как идёт игра».

## Общие требования

- Страница размещается на GitHub Pages и работает только на стороне браузера, без сервера.
- Код — HTML и JavaScript без фреймворков.
- Код пишется по правилам плагина Ponytail.

## Вид

Вид страницы выбирает исполнитель в этих рамках:

- стиль командной строки терминала: чёрный фон, моноширинный шрифт;
- кнопки и варианты ответа оформлены под терминал, стандартные элементы HTML без стилей не используются;
- закрытый символ открывается так: на его месте появляется квадратный курсор, как в терминале, исчезает, и на его месте остаётся символ;
- других анимаций нет. Если исполнитель делает анимацию открытия символа, он работает по скиллу `skill-web-animations`.

## Вопросы

Вопросы игры — все вопросы из `idea/test-questions.md`: строка, вопрос к ней, варианты ответа и отметка правильного. Название языка для каждой строки берётся из таблицы «Строки для игры» в `idea/it-works-on-my-machine-idea.md`. Вопросы идут в случайном порядке и за игру не повторяются.

## Очки

- Очки за язык зависят от того, на каком шаге открытия строки ведущий нажал «Открыть». На старте ответ стоит максимум, с каждым шагом меньше, после открытия всей строки — минимум больше нуля.
- Верный ответ на вопрос к строке стоит 50 очков.
- Числа очков и доли открытия задаются одним списком в начале кода, чтобы их можно было менять без правки логики.
- Максимум игры — сумма максимумов по всем вопросам. На экране счёт показывается как «набрано из максимума».

## Открытие строки

- Пробелы открыты с начала и в подсчёт долей не входят.
- На старте открыта случайная доля символов от 25 до 35%.
- Каждое «Ещё» доводит открытую долю до 40%, затем до 60%, затем до 100%.
- Каждый шаг открывает хотя бы один символ.
- Открываемые символы выбираются случайно из закрытых.

## Как идёт игра

1. Экран вопроса: строка из ячеек, по одной на символ, часть символов открыта. Сверху номер вопроса, счёт и сколько очков стоит язык сейчас. Внизу кнопки «Ещё» и «Открыть».
2. «Ещё» открывает следующий шаг строки и снижает цену языка. Когда открыта вся строка, вместо «Открыть» показывается «Показать ответ».
3. «Открыть» или «Показать ответ» запоминает текущую цену языка, открывает строку целиком, показывает сверху название языка, внизу кнопки «Верно» и «Неверно».
4. «Верно» добавляет запомненную цену к счёту, «Неверно» не добавляет ничего. Строка уменьшается и сдвигается вверх, название языка остаётся, внизу появляются вопрос к строке и варианты ответа в случайном порядке.
5. Игрок выбирает вариант. Игра показывает, верный он или нет, и правильный ответ. За верный вариант к счёту добавляется 50 очков.
6. Итог вопроса: очки за язык, очки за ответ, счёт из максимума. Кнопка «Следующий вопрос».
7. После последнего вопроса — итоговый счёт из максимума и кнопка «Сыграть ещё».

Если телефон держат вертикально, страница просит повернуть его.

## Этапы

### Страница

Результат: страница из разделов выше, которая открывается в браузере телефона.

Исполнитель: frontend-developer.

#### Файлы

Вся страница — один файл `index.html` в корне проекта: разметка, стили в `<style>` в `<head>`, код в `<script>` в конце `<body>`. Других файлов страница не загружает: ни шрифтов, ни скриптов, ни картинок. GitHub Pages раздаёт сайт из корня ветки `main`, поэтому входная страница — `index.html` в корне.

#### Разметка

- `<html lang="ru">`, `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, `<title>It works on my machine</title>`.
- В `<body>` два элемента: `<main id="game">` и `<p id="rotate">Поверните телефон горизонтально</p>`.
- Внутри `#game` по порядку: `<header id="status">` — строка состояния; `<p id="lang">` — название языка; `<div id="line" class="line">` — строка из ячеек; `<p id="question">` — вопрос к строке или итог игры; `<div id="options">` — варианты ответа; `<p id="summary">` — итог вопроса; `<nav id="actions">` — кнопки действий.

#### Оформление

- Цвета задаются переменными на `:root`: `--bg: #000`, `--fg: #33ff66` (основной текст и курсор), `--dim: #1f7a3a` (рамки вариантов), `--closed: #0f2a17` (фон закрытой ячейки), `--err: #ff5555` (неверный вариант).
- `html, body`: фон `--bg`, цвет `--fg`, `margin: 0`, шрифт `ui-monospace, Menlo, Consolas, monospace`, размер 16px, `touch-action: manipulation`.
- `#game`: `display: flex`, `flex-direction: column`, `gap: 8px`, `height: 100dvh`, `padding: 16px`, `box-sizing: border-box`. Пустые `p` не занимают места: `p { margin: 0 }`, `p:empty { display: none }`.
- `#line`: `flex: 1`, `display: flex`, `align-items: center`, `justify-content: center`, `white-space: nowrap`. Размер шрифта строки: переменная `--cell: min(calc((100vw - 32px) / var(--n) / 1.3), 12vh)`, `font-size: var(--cell)`. Переменную `--n` (число символов строки) ставит код.
- `#line.small`: `flex: none`, `justify-content: flex-start`, `font-size: calc(var(--cell) * 0.5)`. Строка становится вдвое меньше и встаёт под название языка. Смена размера мгновенная, без анимации.
- `.cell`: `position: relative`, `display: inline-block`, `width: 1.1em`, `height: 1.4em`, `line-height: 1.4em`, `margin: 0 0.1em`, `text-align: center`. `.closed`: `background: var(--closed)`.
- Курсор открытия: `.reveal::after` — `content: ''`, `position: absolute`, `inset: 0`, `background: var(--fg)`, `animation: cursor 250ms steps(1, end) forwards`; `@keyframes cursor { from { opacity: 1 } to { opacity: 0 } }`. Курсор горит 250ms на месте символа и гаснет, под ним остаётся символ. В `@media (prefers-reduced-motion: reduce)` у `.reveal::after` стоит `animation-timing-function: linear`: курсор плавно гаснет вместо вспышки. Других анимаций и переходов на странице нет.
- `button`: фон `transparent`, цвет `inherit`, шрифт `inherit`, `border: 0`, `padding: 8px 12px`. `button:active`: фон `--fg`, цвет `--bg`. Текст кнопки действия — `[ Название ]`.
- `#actions`: `margin-top: auto`, `display: flex`, `gap: 16px`.
- `#options`: `display: grid`, `grid-template-columns: 1fr 1fr`, `gap: 8px`. Кнопка варианта `.option`: `text-align: left`, `border: 1px solid var(--dim)`, текст `> вариант`. `.option.correct`: фон `--fg`, цвет `--bg`. `.option.wrong`: цвет `--err`, `border-color: var(--err)`. `.option:disabled`: цвет как у включённой (`color: inherit`, `opacity: 1`), чтобы отметки читались.
- `#rotate`: `display: none`. В `@media (orientation: portrait)`: `#game { display: none }`, `#rotate { display: flex; height: 100dvh; align-items: center; justify-content: center; margin: 0; padding: 16px; text-align: center }`.

#### Данные в начале кода

```js
// Language price by reveal step; share = [min, max] of non-space chars open after the step.
const STEPS = [
    { share: [0.25, 0.35], points: 100 },
    { share: [0.4, 0.4], points: 70 },
    { share: [0.6, 0.6], points: 40 },
    { share: [1, 1], points: 10 },
];
const ANSWER_POINTS = 50;
```

Массив `QUESTIONS` — пять объектов `{ line, lang, question, options, correct }` в порядке файла `idea/test-questions.md`. `options` — четыре варианта в порядке файла, без обратных кавычек; `correct` — текст правильного варианта, совпадает с одним из `options` посимвольно. Названия языков — из таблицы «Строки для игры»:

| `line` | `lang` | `question` | `correct` |
|---|---|---|---|
| `console.log([1, 2, 10].sort())` | JavaScript | Что выведется? | `[1, 10, 2]` |
| `echo "5" + "5";` | PHP | Что напечатается? | `10` |
| `+++[>++<-]` | Brainfuck | Что получится во второй ячейке? | `6` |
| `10 PRINT "HI": GOTO 10` | BASIC | Что произойдёт? | HI будет печататься без конца |
| `let 🐶 = "гав"; print(🐶)` | Swift | Что выведется? | `гав` |

`MAX_SCORE = QUESTIONS.length * (STEPS[0].points + ANSWER_POINTS)` — 750.

#### Состояние

Переменные модуля: `order` (вопросы в случайном порядке), `index` (номер текущего вопроса с нуля), `score`, `step` (индекс в `STEPS`), `cells` (элементы ячеек текущей строки), `langPoints`, `answerPoints`.

#### Функции

- `shuffle(items)` — копия массива, перемешанная алгоритмом Фишера — Йетса.
- `setActions(buttons)` — заменяет содержимое `#actions` кнопками из списка пар `[название, обработчик]`; текст кнопки `[ название ]`. Пустой список убирает все кнопки.
- `showStatus()` — пишет в `#status`: `Вопрос {index + 1} из {order.length} · Счёт {score} из {MAX_SCORE} · Язык: {STEPS[step].points}`.
- `newGame()` — `order = shuffle(QUESTIONS)`, `index = 0`, `score = 0`, вызывает `startQuestion()`. Вызывается при загрузке страницы.
- `startQuestion()` — `step = 0`; очищает `#lang`, `#question`, `#options`, `#summary`; снимает с `#line` класс `small`; ставит `--n` = число символов строки. Символы строки получает через `Array.from(line)`, чтобы эмодзи был одним символом. Для каждого символа создаёт `<span class="cell">`: пробел — пустая ячейка без класса `closed`; иной символ — пустая ячейка с классом `closed` и символом в `data-ch`. Затем `openStep(false)`, `showStatus()`, `showGuessActions()`.
- `closedCells()` — ячейки из `cells` с классом `closed`.
- `openStep(animate)` — открывает символы до доли шага `step`. `total` — число ячеек с `data-ch`, `closed` — `closedCells()`. Доля `share = min + Math.random() * (max - min)` из `STEPS[step].share`; `target = Math.round(total * share)`; число открываемых `count = Math.max(1, target - (total - closed.length))`. Открывает первые `count` ячеек из `shuffle(closed)` функцией `openCell`.
- `openCell(cell, animate)` — снимает класс `closed`, пишет в ячейку `cell.dataset.ch`; при `animate` добавляет класс `reveal`.
- `showGuessActions()` — если закрытых ячеек нет: кнопка «Показать ответ» → `reveal`; иначе кнопки «Ещё» → `more` и «Открыть» → `reveal`.
- `more()` — `step++`, `openStep(true)`, `showStatus()`, `showGuessActions()`.
- `reveal()` — `langPoints = STEPS[step].points`; открывает все закрытые ячейки через `openCell(cell, true)`; пишет в `#lang` `> {lang}`; кнопки «Верно» → `judgeLang(true)` и «Неверно» → `judgeLang(false)`.
- `judgeLang(isRight)` — при `false` `langPoints = 0`; `score += langPoints`; `showStatus()`; добавляет `#line` класс `small`; пишет вопрос в `#question`; в `#options` кладёт кнопки `.option` с текстом `> вариант` и вариантом в `data-option` для `shuffle(options)`, обработчик — `answer(вариант)`; `setActions([])`.
- `answer(choice)` — `answerPoints = choice === correct ? ANSWER_POINTS : 0`; `score += answerPoints`; `showStatus()`. Всем кнопкам вариантов ставит `disabled`; кнопке, у которой `data-option` равен правильному варианту, — класс `correct`, кнопке выбранного неверного — класс `wrong`. В `#summary`: `{Верно | Неверно}. Правильный ответ: {correct}. Язык +{langPoints}, ответ +{answerPoints}, счёт {score} из {MAX_SCORE}.` Кнопка «Следующий вопрос» → `nextQuestion`.
- `nextQuestion()` — `index++`; если `index < order.length` — `startQuestion()`, иначе `finish()`.
- `finish()` — очищает `#status`, `#lang`, `#line`, `#options`, `#summary`; пишет в `#question` `Игра окончена. Счёт {score} из {MAX_SCORE}`; кнопка «Сыграть ещё» → `newGame`.

Элементы `#status`, `#lang`, `#line`, `#question`, `#options`, `#summary`, `#actions` берутся один раз через `document.getElementById` в константы `statusEl`, `langEl`, `lineEl`, `questionEl`, `optionsEl`, `summaryEl`, `actionsEl` перед объявлением функций. Тексты в DOM пишутся через `textContent`, списки детей заменяются через `replaceChildren`.

### README

Результат: `README.md` описывает проект, его структуру и как открыть страницу.

Исполнитель: frontend-developer.

`README.md` в корне проекта, на русском, разделы:

- заголовок `# it-works-on-my-machine` и абзац: что это за игра — игра в духе «Поля чудес» про строки кода, ведущий держит телефон горизонтально, игрок угадывает язык по частично открытой строке кода (чем меньше символов открыто, тем больше очков), затем отвечает на вопрос о строке;
- «Как открыть» — открыть `index.html` в браузере двойным щелчком, сервер и сборка не нужны; на GitHub Pages сайт раздаётся из корня ветки `main`, входная страница — `index.html`;
- «Структура» — список: `index.html` — страница игры целиком (разметка, стили, код); `idea/` — описание идеи и вопросы игры; `plans/` — планы работ;
- «Как менять очки и вопросы» — очки и доли открытия задаются списком `STEPS` и константой `ANSWER_POINTS` в начале кода в `index.html`, вопросы — массивом `QUESTIONS` там же.

### Репозиторий и публикация

Результат: код проекта в репозитории на GitHub, страница открывается по адресу GitHub Pages.

Исполнитель: git-ops.

Содержание этапа пишет исполнитель.
