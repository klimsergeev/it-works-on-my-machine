# План: прототип игры it-works-on-my-machine

## Цель

Опубликовать на GitHub Pages веб-страницу, на которой с телефона, держа его горизонтально, можно сыграть вопросы игры с подсчётом очков. Прототип маленький: самый простой код, который делает экраны из раздела «Как идёт игра».

## Общие требования

- Страница размещается на GitHub Pages и работает только на стороне браузера, без сервера. GitHub Pages раздаёт сайт из папки `/docs` ветки `main`, все файлы страницы лежат в `docs/`.
- Код — HTML и JavaScript без фреймворков.
- Код пишется по правилам плагина Ponytail.

## Вид

Вид страницы выбирает исполнитель в этих рамках:

- стиль командной строки терминала: чёрный фон, моноширинный шрифт;
- кнопки и варианты ответа оформлены под терминал, стандартные элементы HTML без стилей не используются;
- закрытый символ открывается так: на его месте появляется квадратный курсор, как в терминале, исчезает, и на его месте остаётся символ;
- других анимаций нет. Если исполнитель делает анимацию открытия символа, он работает по скиллу `skill-web-animations`.

## Вопросы

Вопросы идут в случайном порядке и за игру не повторяются. У каждого вопроса — строка, язык, вопрос к строке и варианты ответа; правильный вариант отмечен.

1. Строка `console.log([1, 2, 10].sort())`, язык JavaScript. Вопрос: «Что выведется?» Варианты: `[1, 10, 2]` — правильный; `13`; `1210`.
2. Строка `<?php echo "5" + "5";`, язык PHP. Вопрос: «Что напечатается?» Варианты: `55`; `10` — правильный; `5 + 5`.
3. Строка `+++[>++<-]`, язык Brainfuck. Вопрос: «Что получится во второй ячейке?» Варианты: `5`; `0`; `6` — правильный.
4. Строка `10 PRINT "HI": GOTO 10`, язык BASIC. Вопрос: «Что произойдёт?» Варианты: «HI напечатается 10 раз»; «HI будет печататься без конца» — правильный; «Программа напечатает HI и перейдёт к строке 20».
5. Строка `let 🐶 = "гав"; print(🐶)`, язык Swift. Вопрос: «Что выведется?» Варианты: `гав` — правильный; `🐶`; `🐶 = гав`.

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

#### Порядок сборки

1. Файл `docs/index.html` уже есть в проекте и пустой: не создавать его заново, а вставить в него каркас из подраздела «Разметка».
2. Вставить стили из подраздела «Оформление» между `<style>` и `</style>`.
3. Вставить код между `<script>` и `</script>`: сначала блоки из подразделов «Данные в начале кода», «Элементы страницы», «Состояние», затем блоки из подраздела «Код функций», в порядке, в каком они идут в плане.

#### Файлы

Вся страница — один файл `docs/index.html`: разметка, стили в `<style>` в `<head>`, код в `<script>` в конце `<body>`. Других файлов страница не загружает: ни шрифтов, ни скриптов, ни картинок. GitHub Pages раздаёт сайт из папки `/docs` ветки `main`, поэтому входная страница — `docs/index.html`.

#### Разметка

- `<html lang="ru">`, `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, `<title>it-works-on-my-machine</title>`.
- В `<body>` два элемента: `<main id="game">` и `<p id="rotate">Поверните телефон горизонтально</p>`.
- Внутри `#game` по порядку: `<header id="status">` — строка состояния; `<p id="lang">` — название языка; `<div id="line" class="line">` — строка из ячеек; `<p id="question">` — вопрос к строке или итог игры; `<div id="options">` — варианты ответа; `<p id="summary">` — итог вопроса; `<nav id="actions">` — кнопки действий.

Каркас файла `docs/index.html` целиком; стили и код вставляются на места строк `/* styles */` и `// code`, эти строки удаляются:

```html
<!doctype html>
<html lang="ru">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>it-works-on-my-machine</title>
    <style>
/* styles */
    </style>
</head>
<body>
    <main id="game">
        <header id="status"></header>
        <p id="lang"></p>
        <div id="line" class="line"></div>
        <p id="question"></p>
        <div id="options"></div>
        <p id="summary"></p>
        <nav id="actions"></nav>
    </main>
    <p id="rotate">Поверните телефон горизонтально</p>
    <script>
// code
    </script>
</body>
</html>
```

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
- `#options`: `display: grid`, `grid-template-columns: repeat(3, 1fr)`, `gap: 8px` — три варианта в один ряд, длинный вариант переносится внутри своей кнопки. Кнопка варианта `.option`: `text-align: left`, `border: 1px solid var(--dim)`, текст `> вариант`. `.option.correct`: фон `--fg`, цвет `--bg`. `.option.wrong`: цвет `--err`, `border-color: var(--err)`. `.option:disabled`: цвет как у включённой (`color: inherit`, `opacity: 1`), чтобы отметки читались.
- `#rotate`: `display: none`. В `@media (orientation: portrait)`: `#game { display: none }`, `#rotate { display: flex; height: 100dvh; align-items: center; justify-content: center; margin: 0; padding: 16px; box-sizing: border-box; text-align: center }`.
- Правило `.option:disabled` стоит в стилях раньше `.option.correct` и `.option.wrong`.

Стили целиком, вставляются между `<style>` и `</style>`:

```css
:root {
    --bg: #000;
    --fg: #33ff66;
    --dim: #1f7a3a;
    --closed: #0f2a17;
    --err: #ff5555;
}

html,
body {
    margin: 0;
    background: var(--bg);
    color: var(--fg);
    font-family: ui-monospace, Menlo, Consolas, monospace;
    font-size: 16px;
    touch-action: manipulation;
}

p {
    margin: 0;
}

p:empty {
    display: none;
}

#game {
    display: flex;
    flex-direction: column;
    gap: 8px;
    height: 100dvh;
    padding: 16px;
    box-sizing: border-box;
}

#line {
    --cell: min(calc((100vw - 32px) / var(--n) / 1.3), 12vh);
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
    font-size: var(--cell);
}

#line.small {
    flex: none;
    justify-content: flex-start;
    font-size: calc(var(--cell) * 0.5);
}

.cell {
    position: relative;
    display: inline-block;
    width: 1.1em;
    height: 1.4em;
    line-height: 1.4em;
    margin: 0 0.1em;
    text-align: center;
}

.closed {
    background: var(--closed);
}

.reveal::after {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--fg);
    animation: cursor 250ms steps(1, end) forwards;
}

@keyframes cursor {
    from {
        opacity: 1;
    }
    to {
        opacity: 0;
    }
}

@media (prefers-reduced-motion: reduce) {
    .reveal::after {
        animation-timing-function: linear;
    }
}

button {
    padding: 8px 12px;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
}

button:active {
    background: var(--fg);
    color: var(--bg);
}

#actions {
    margin-top: auto;
    display: flex;
    gap: 16px;
}

#options {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
}

.option {
    border: 1px solid var(--dim);
    text-align: left;
}

.option:disabled {
    color: inherit;
    opacity: 1;
}

.option.correct {
    background: var(--fg);
    color: var(--bg);
}

.option.wrong {
    border-color: var(--err);
    color: var(--err);
}

#rotate {
    display: none;
}

@media (orientation: portrait) {
    #game {
        display: none;
    }

    #rotate {
        display: flex;
        height: 100dvh;
        align-items: center;
        justify-content: center;
        margin: 0;
        padding: 16px;
        box-sizing: border-box;
        text-align: center;
    }
}
```

#### Данные в начале кода

Первый блок кода внутри `<script>`, с первой строки:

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

Массив `QUESTIONS` — пять объектов `{ line, lang, question, options, correct }` с данными из раздела плана «Вопросы», в том же порядке. `options` — три варианта в том же порядке, без обратных кавычек; `correct` — текст правильного варианта, совпадает с одним из `options` посимвольно. Вставляется сразу после `ANSWER_POINTS`:

```js
const QUESTIONS = [
    {
        line: 'console.log([1, 2, 10].sort())',
        lang: 'JavaScript',
        question: 'Что выведется?',
        options: ['[1, 10, 2]', '13', '1210'],
        correct: '[1, 10, 2]',
    },
    {
        line: '<?php echo "5" + "5";',
        lang: 'PHP',
        question: 'Что напечатается?',
        options: ['55', '10', '5 + 5'],
        correct: '10',
    },
    {
        line: '+++[>++<-]',
        lang: 'Brainfuck',
        question: 'Что получится во второй ячейке?',
        options: ['5', '0', '6'],
        correct: '6',
    },
    {
        line: '10 PRINT "HI": GOTO 10',
        lang: 'BASIC',
        question: 'Что произойдёт?',
        options: [
            'HI напечатается 10 раз',
            'HI будет печататься без конца',
            'Программа напечатает HI и перейдёт к строке 20',
        ],
        correct: 'HI будет печататься без конца',
    },
    {
        line: 'let 🐶 = "гав"; print(🐶)',
        lang: 'Swift',
        question: 'Что выведется?',
        options: ['гав', '🐶', '🐶 = гав'],
        correct: 'гав',
    },
];
```

`MAX_SCORE` — константа прототипа, 750. Вставляется сразу после `QUESTIONS`:

```js
const MAX_SCORE = QUESTIONS.length * (STEPS[0].points + ANSWER_POINTS); // 750
```

#### Элементы страницы

Вставляется сразу после `MAX_SCORE`:

```js
const statusEl = document.getElementById('status');
const langEl = document.getElementById('lang');
const lineEl = document.getElementById('line');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const summaryEl = document.getElementById('summary');
const actionsEl = document.getElementById('actions');
```

#### Состояние

Переменные модуля: `order` (вопросы в случайном порядке), `index` (номер текущего вопроса с нуля), `score`, `step` (индекс в `STEPS`), `cells` (элементы ячеек текущей строки), `langPoints`, `answerPoints`.

Вставляется сразу после элементов страницы:

```js
let order, index, score, step, cells, langPoints, answerPoints;
```

#### Функции

- `shuffle(items)` — копия массива, перемешанная алгоритмом Фишера — Йетса.
- `setActions(buttons)` — заменяет содержимое `#actions` кнопками из списка пар `[название, обработчик]`; текст кнопки `[ название ]`. Пустой список убирает все кнопки.
- `showStatus(langText)` — пишет в `#status`: `Вопрос {index + 1} из {order.length} · Счёт {score} из {MAX_SCORE} · {langText}`. До оценки языка `langText` — цена языка `Язык: {STEPS[step].points}`, после оценки — начисленные за язык очки `Язык +{langPoints}`.
- `newGame()` — `order = shuffle(QUESTIONS)`, `index = 0`, `score = 0`, вызывает `startQuestion()`. Вызывается при загрузке страницы.
- `startQuestion()` — `step = 0`; очищает `#lang`, `#question`, `#options`, `#summary`; снимает с `#line` класс `small`; ставит `--n` = число символов строки. Символы строки получает через `Array.from(line)`, чтобы эмодзи был одним символом. Для каждого символа создаёт `<span class="cell">`: пробел — пустая ячейка без класса `closed`; иной символ — пустая ячейка с классом `closed` и символом в `data-ch`. Затем `openStep(false)`, `showStatus` с ценой языка, `showGuessActions()`.
- `closedCells()` — ячейки из `cells` с классом `closed`.
- `openStep(animate)` — открывает символы до доли шага `step`. `total` — число ячеек с `data-ch`, `closed` — `closedCells()`. Доля `share = min + Math.random() * (max - min)` из `STEPS[step].share`; `target = Math.round(total * share)`; число открываемых `count = Math.max(1, target - (total - closed.length))`. Открывает первые `count` ячеек из `shuffle(closed)` функцией `openCell`.
- `openCell(cell, animate)` — снимает класс `closed`, пишет в ячейку `cell.dataset.ch`; при `animate` добавляет класс `reveal`.
- `showGuessActions()` — если закрытых ячеек нет: кнопка «Показать ответ» → `reveal`; иначе кнопки «Ещё» → `more` и «Открыть» → `reveal`.
- `more()` — `step++`, `openStep(true)`, `showStatus` с ценой языка, `showGuessActions()`.
- `reveal()` — `langPoints = STEPS[step].points`; открывает все закрытые ячейки через `openCell(cell, true)`; пишет в `#lang` `> {lang}`; кнопки «Верно» → `judgeLang(true)` и «Неверно» → `judgeLang(false)`.
- `judgeLang(isRight)` — при `false` `langPoints = 0`; `score += langPoints`; `showStatus` с начисленными за язык очками; добавляет `#line` класс `small`; пишет вопрос в `#question`; в `#options` кладёт кнопки `.option` с текстом `> вариант` и вариантом в `data-option` для `shuffle(options)`, обработчик — `answer(вариант)`; `setActions([])`.
- `answer(choice)` — `answerPoints = choice === correct ? ANSWER_POINTS : 0`; `score += answerPoints`; `showStatus` с начисленными за язык очками. Всем кнопкам вариантов ставит `disabled`; кнопке, у которой `data-option` равен правильному варианту, — класс `correct`, кнопке выбранного неверного — класс `wrong`. В `#summary`: `{Верно | Неверно}. Правильный ответ: {correct}. Язык +{langPoints}, ответ +{answerPoints}, счёт {score} из {MAX_SCORE}.` Кнопка «Следующий вопрос» → `nextQuestion`.
- `nextQuestion()` — `index++`; если `index < order.length` — `startQuestion()`, иначе `finish()`.
- `finish()` — очищает `#status`, `#lang`, `#line`, `#options`, `#summary`; пишет в `#question` `Игра окончена. Счёт {score} из {MAX_SCORE}`; кнопка «Сыграть ещё» → `newGame`.

Элементы `#status`, `#lang`, `#line`, `#question`, `#options`, `#summary`, `#actions` берутся один раз через `document.getElementById` в константы `statusEl`, `langEl`, `lineEl`, `questionEl`, `optionsEl`, `summaryEl`, `actionsEl` перед объявлением функций. Тексты в DOM пишутся через `textContent`, списки детей заменяются через `replaceChildren`.

Как функции связаны, по ходу игры:

```
newGame → startQuestion → openStep(false) → openCell
                        → showStatus
                        → showGuessActions → setActions
кнопка «Ещё»            → more → openStep(true) → openCell; showStatus; showGuessActions
кнопка «Открыть» или «Показать ответ» → reveal → openCell; setActions
кнопки «Верно», «Неверно» → judgeLang → showStatus; setActions([])
кнопка варианта         → answer → showStatus; setActions
кнопка «Следующий вопрос» → nextQuestion → startQuestion или finish
кнопка «Сыграть ещё»    → newGame
```

`openStep` и `showGuessActions` берут закрытые ячейки через `closedCells`, `openStep` перемешивает их через `shuffle`, `newGame` и `judgeLang` тоже вызывают `shuffle`.

#### Код функций

Блоки ниже вставляются в `<script>` сразу после строки `let order, ...` из подраздела «Состояние», подряд, в том порядке, в каком идут здесь, с пустой строкой между блоками.

`shuffle`:

```js
function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}
```

`setActions`:

```js
function setActions(buttons) {
    actionsEl.replaceChildren(...buttons.map(([name, handler]) => {
        const button = document.createElement('button');
        button.textContent = `[ ${name} ]`;
        button.onclick = handler;
        return button;
    }));
}
```

`showStatus`:

```js
function showStatus(langText) {
    statusEl.textContent = `Вопрос ${index + 1} из ${order.length} · Счёт ${score} из ${MAX_SCORE} · ${langText}`;
}
```

`newGame`:

```js
function newGame() {
    order = shuffle(QUESTIONS);
    index = 0;
    score = 0;
    startQuestion();
}
```

`startQuestion`:

```js
function startQuestion() {
    const chars = Array.from(order[index].line);
    step = 0;
    langEl.textContent = '';
    questionEl.textContent = '';
    optionsEl.replaceChildren();
    summaryEl.textContent = '';
    lineEl.classList.remove('small');
    lineEl.style.setProperty('--n', chars.length);
    cells = chars.map((ch) => {
        const cell = document.createElement('span');
        cell.className = 'cell';
        if (ch !== ' ') {
            cell.classList.add('closed');
            cell.dataset.ch = ch;
        }
        return cell;
    });
    lineEl.replaceChildren(...cells);
    openStep(false);
    showStatus(`Язык: ${STEPS[step].points}`);
    showGuessActions();
}
```

`closedCells`:

```js
function closedCells() {
    return cells.filter((cell) => cell.classList.contains('closed'));
}
```

`openStep`:

```js
function openStep(animate) {
    const [min, max] = STEPS[step].share;
    const total = cells.filter((cell) => cell.dataset.ch).length;
    const closed = closedCells();
    const share = min + Math.random() * (max - min);
    const target = Math.round(total * share);
    const count = Math.max(1, target - (total - closed.length));
    shuffle(closed).slice(0, count).forEach((cell) => openCell(cell, animate));
}
```

`openCell`:

```js
function openCell(cell, animate) {
    cell.classList.remove('closed');
    cell.textContent = cell.dataset.ch;
    cell.classList.toggle('reveal', animate);
}
```

`showGuessActions`:

```js
function showGuessActions() {
    if (closedCells().length === 0) {
        setActions([['Показать ответ', reveal]]);
    } else {
        setActions([['Ещё', more], ['Открыть', reveal]]);
    }
}
```

`more`:

```js
function more() {
    step++;
    openStep(true);
    showStatus(`Язык: ${STEPS[step].points}`);
    showGuessActions();
}
```

`reveal`:

```js
function reveal() {
    langPoints = STEPS[step].points;
    closedCells().forEach((cell) => openCell(cell, true));
    langEl.textContent = `> ${order[index].lang}`;
    setActions([
        ['Верно', () => judgeLang(true)],
        ['Неверно', () => judgeLang(false)],
    ]);
}
```

`judgeLang`:

```js
function judgeLang(isRight) {
    const { question, options } = order[index];
    if (!isRight) {
        langPoints = 0;
    }
    score += langPoints;
    showStatus(`Язык +${langPoints}`);
    lineEl.classList.add('small');
    questionEl.textContent = question;
    optionsEl.replaceChildren(...shuffle(options).map((option) => {
        const button = document.createElement('button');
        button.className = 'option';
        button.textContent = `> ${option}`;
        button.dataset.option = option;
        button.onclick = () => answer(option);
        return button;
    }));
    setActions([]);
}
```

`answer`:

```js
function answer(choice) {
    const { correct } = order[index];
    answerPoints = choice === correct ? ANSWER_POINTS : 0;
    score += answerPoints;
    showStatus(`Язык +${langPoints}`);
    for (const button of optionsEl.children) {
        button.disabled = true;
        if (button.dataset.option === correct) {
            button.classList.add('correct');
        } else if (button.dataset.option === choice) {
            button.classList.add('wrong');
        }
    }
    summaryEl.textContent = `${answerPoints ? 'Верно' : 'Неверно'}. Правильный ответ: ${correct}. Язык +${langPoints}, ответ +${answerPoints}, счёт ${score} из ${MAX_SCORE}.`;
    setActions([['Следующий вопрос', nextQuestion]]);
}
```

`nextQuestion`:

```js
function nextQuestion() {
    index++;
    if (index < order.length) {
        startQuestion();
    } else {
        finish();
    }
}
```

`finish`:

```js
function finish() {
    statusEl.textContent = '';
    langEl.textContent = '';
    lineEl.replaceChildren();
    optionsEl.replaceChildren();
    summaryEl.textContent = '';
    questionEl.textContent = `Игра окончена. Счёт ${score} из ${MAX_SCORE}`;
    setActions([['Сыграть ещё', newGame]]);
}
```

Последняя строка внутри `<script>`, после `finish`, — запуск игры при загрузке страницы:

```js
newGame();
```

### README

Результат: `README.md` описывает проект, его структуру и как открыть страницу.

Исполнитель: frontend-developer.

`README.md` в корне проекта, на русском, разделы:

- заголовок `# it-works-on-my-machine` и абзац: что это за игра — игра в духе «Поля чудес» про строки кода, ведущий держит телефон горизонтально, игрок угадывает язык по частично открытой строке кода (чем меньше символов открыто, тем больше очков), затем отвечает на вопрос о строке;
- «Как открыть» — открыть `docs/index.html` в браузере двойным щелчком, сервер и сборка не нужны; на GitHub Pages сайт раздаётся из папки `/docs` ветки `main`, входная страница — `docs/index.html`;
- «Структура» — список: `docs/index.html` — страница игры целиком (разметка, стили, код); `idea/` — описание идеи и вопросы игры; `plans/` — планы работ;
- «Как менять очки и вопросы» — очки и доли открытия задаются списком `STEPS` и константой `ANSWER_POINTS` в начале кода в `docs/index.html`, вопросы — массивом `QUESTIONS` там же.

Текст файла `README.md` целиком; файл создаётся в корне проекта, в него вставляется всё содержимое блока ниже:

````markdown
# it-works-on-my-machine

Игра в духе «Поля чудес» про строки кода. Ведущий держит телефон горизонтально и показывает игроку строку кода, часть символов которой открыта. Игрок угадывает язык программирования: чем меньше символов открыто, тем больше очков. Затем игрок отвечает на вопрос о строке.

## Как открыть

Открыть `docs/index.html` в браузере двойным щелчком: сервер и сборка не нужны.

На GitHub Pages сайт раздаётся из папки `/docs` ветки `main`, входная страница — `docs/index.html`.

## Структура

- `docs/index.html` — страница игры целиком: разметка, стили и код.
- `idea/` — описание идеи и вопросы игры.
- `plans/` — планы работ.

## Как менять очки и вопросы

Очки и доли открытия строки задаются списком `STEPS` и константой `ANSWER_POINTS` в начале кода в `docs/index.html`. Вопросы задаются массивом `QUESTIONS` там же.
````

### Репозиторий и публикация

Результат: код проекта в репозитории на GitHub, страница открывается по адресу GitHub Pages.

Исполнитель: git-ops.

Содержание этапа пишет исполнитель.
