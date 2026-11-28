const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const QUESTION_POINTS = STEPS[0].points + ANSWER_POINTS;
const DEFAULT_ROUND_SIZE = 10;
const startEl = document.getElementById('start');
const modesEl = document.getElementById('modes');
const gameEl = document.getElementById('game');
const statusQuestionEl = document.getElementById('status-question');
const statusScoreEl = document.getElementById('status-score');
const statusNoteEl = document.getElementById('status-note');
const lineEl = document.getElementById('line');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const actionsEl = document.getElementById('actions');
const finalEl = document.getElementById('final');
const finalScoreEl = document.getElementById('final-score');
const finalPortraitEl = document.getElementById('final-portrait');
const finalActionsEl = document.getElementById('final-actions');
let roundSize = DEFAULT_ROUND_SIZE;
let order, maxScore, index, score, step, cells, langPoints, answerPoints;

function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// The first button is the main action: its name is accented, as in the design
function setActions(buttons, target = actionsEl) {
    target.replaceChildren(...buttons.map(([name, handler], i) => {
        const button = document.createElement('button');
        const label = document.createElement('span');
        label.textContent = name;
        label.classList.toggle('accent', i === 0);
        button.append('[ ', label, ' ]');
        button.onclick = handler;
        return button;
    }));
}

const PORTRAIT_MS = 1500;
const FLASH_MS = 150;
const BATCH_MS = 75;

// Shows a portrait in random flashes: a batch of hidden characters lights up as a block, then becomes the real
// character. The batches are sized so that the last one turns real exactly at PORTRAIT_MS
function typePortrait(el, text) {
    cancelAnimationFrame(el.typing);
    if (reduceMotion.matches) {
        el.textContent = text;
        return;
    }
    const chars = Array.from(text);
    const batches = (PORTRAIT_MS - FLASH_MS) / BATCH_MS + 1;
    const hidden = shuffle(chars.flatMap((ch, i) => (/\s/.test(ch) ? [] : [i])));
    const startAt = chars.map(() => -1);
    hidden.forEach((i, n) => { startAt[i] = Math.floor(n * batches / hidden.length) * BATCH_MS; });
    const t0 = performance.now();
    const frame = () => {
        const t = performance.now() - t0;
        if (t >= PORTRAIT_MS) {
            el.textContent = text;
            return;
        }
        el.textContent = chars.map((ch, i) => {
            if (startAt[i] < 0 || t >= startAt[i] + FLASH_MS) return ch;
            return t < startAt[i] ? ' ' : '█';
        }).join('');
        el.typing = requestAnimationFrame(frame);
    };
    frame();
}

// Floating score change: the label takes the loss or gain color for a moment; only a loss shakes
function showDelta(el, text, kind) {
    const delta = document.createElement('span');
    delta.className = `delta ${kind}`;
    delta.textContent = text;
    el.append(delta);
    el.classList.remove('shake', 'loss', 'gain');
    void el.offsetWidth; // restarts the animation on a repeated tap
    el.classList.add('shake', kind);
}

function showStatus(note, label = `Вопрос ${index + 1}`) {
    statusQuestionEl.textContent = label;
    statusScoreEl.textContent = `Счёт: ${score}`;
    statusNoteEl.textContent = note;
}

function newGame() {
    finalEl.hidden = true;
    gameEl.hidden = false;
    // Random without repeats; a short question bank gives a shorter round
    order = shuffle(QUESTIONS).slice(0, roundSize);
    maxScore = order.length * QUESTION_POINTS;
    index = 0;
    score = 0;
    startQuestion();
}

function startQuestion() {
    const chars = Array.from(order[index].line);
    step = 0;
    questionEl.textContent = 'Чей синтаксис?';
    questionEl.classList.remove('lang');
    optionsEl.replaceChildren();
    gameEl.classList.remove('answering');
    cells = chars.map((ch) => {
        const cell = document.createElement('span');
        cell.textContent = ch;
        // Spaces and quotes are open from the start and take no part in the shares
        if (!' "\'`'.includes(ch)) {
            cell.className = 'closed';
            cell.textContent = '█';
            cell.dataset.ch = ch;
        }
        return cell;
    });
    lineEl.replaceChildren(...cells);
    openStep();
    showStatus(`${STEPS[step].points} очков за ответ`);
    showGuessActions();
}

function closedCells() {
    return cells.filter((cell) => cell.classList.contains('closed'));
}

function openStep() {
    if (step === 0) {
        const [min, max] = STEPS[0].share;
        const total = closedCells().length;
        const target = Math.round(total * (min + Math.random() * (max - min)));
        shuffle(closedCells()).slice(0, target).forEach((cell) => openCell(cell));
    } else if (step === STEPS.length - 1) {
        closedCells().forEach((cell) => openCell(cell));
    } else {
        const closed = closedCells();
        shuffle(closed).slice(0, Math.ceil(closed.length / 2)).forEach((cell) => openCell(cell));
    }
}

function openCell(cell) {
    cell.className = 'opening';
    cell.textContent = cell.dataset.ch;
}

function showGuessActions() {
    if (closedCells().length === 0) {
        setActions([['Показать ответ', reveal]]);
    } else {
        setActions([['Открыть все', reveal], ['Открыть часть', more]]);
    }
}

function more() {
    step++;
    openStep();
    showStatus(`${STEPS[step].points} очков за ответ`);
    showDelta(statusNoteEl, `−${STEPS[step - 1].points - STEPS[step].points}`, 'loss');
    showGuessActions();
}

function reveal() {
    langPoints = STEPS[step].points;
    closedCells().forEach((cell) => openCell(cell));
    // The label takes the place of the question above the line, so the line does not move
    questionEl.textContent = `Это ${order[index].lang}`;
    questionEl.classList.add('lang');
    setActions([
        ['Верно', () => judgeLang(true)],
        ['Неверно', () => judgeLang(false)],
    ]);
}

function judgeLang(isRight) {
    const { question, options } = order[index];
    const lost = isRight ? 0 : langPoints;
    if (!isRight) {
        langPoints = 0;
    }
    score += langPoints;
    gameEl.classList.add('answering');
    showStatus(`Ещё +${ANSWER_POINTS} за ответ`, order[index].lang);
    if (langPoints) showDelta(statusScoreEl, `+${langPoints}`, 'gain');
    if (lost) showDelta(statusNoteEl, `−${lost}`, 'loss');
    questionEl.textContent = question;
    questionEl.classList.remove('lang');
    optionsEl.replaceChildren(...shuffle(options).map((option) => {
        const button = document.createElement('button');
        button.className = 'option';
        button.textContent = `• ${option}`;
        button.dataset.option = option;
        button.onclick = () => answer(option);
        return button;
    }));
    setActions([]);
}

function answer(choice) {
    const { correct, resultPhrase, lang } = order[index];
    answerPoints = choice === correct ? ANSWER_POINTS : 0;
    score += answerPoints;
    showStatus(answerPoints ? `+${answerPoints}` : `Ещё +${ANSWER_POINTS} за ответ`, lang);
    if (answerPoints) showDelta(statusScoreEl, `+${answerPoints}`, 'gain');
    for (const button of optionsEl.children) {
        button.disabled = true;
        button.classList.toggle('correct', !answerPoints && button.dataset.option === correct);
        button.classList.toggle('chosen', button.dataset.option === choice);
        if (button.dataset.option === choice) {
            const mark = document.createElement('span');
            mark.className = answerPoints ? 'positive' : 'negative';
            mark.textContent = answerPoints ? `# Правильно! +${answerPoints}` : `# Неверно, ${resultPhrase} ${correct}`;
            button.append(' ', mark);
        }
    }
    setActions([['Дальше', nextQuestion]]);
}

function nextQuestion() {
    index++;
    if (index < order.length) {
        startQuestion();
    } else {
        finish();
    }
}

function finish() {
    // Thresholds are shares of the round's max score: 700, 550 and 350 of 750
    const reached = (of750) => score * 750 >= maxScore * of750;
    const portrait = reached(700) ? 'boss' : reached(550) ? 'happy' : reached(350) ? 'sad' : 'facepalm';
    gameEl.hidden = true;
    finalEl.hidden = false;
    finalScoreEl.textContent = `Счет ${score} из ${maxScore}`;
    typePortrait(finalPortraitEl, PORTRAITS[portrait]);
    setActions([['Сыграть ещё', newGame]], finalActionsEl);
}

function enterFullscreen() {
    // Fullscreen needs a user gesture; the landscape lock works only in fullscreen.
    // If either is unavailable or rejected, the game goes on as is
    const root = document.documentElement;
    const entering = root.requestFullscreen && !document.fullscreenElement ? root.requestFullscreen() : Promise.resolve();
    entering
        .catch(() => {})
        .then(() => screen.orientation.lock('landscape'))
        .catch(() => {});
}

function launch(size) {
    // Harmless if fullscreen is already on
    enterFullscreen();
    startEl.hidden = true;
    modesEl.hidden = true;
    roundSize = size;
    newGame();
}

document.getElementById('start-button').onclick = () => launch(DEFAULT_ROUND_SIZE);
document.getElementById('options-button').onclick = () => {
    enterFullscreen();
    startEl.hidden = true;
    modesEl.hidden = false;
    typePortrait(modesPortraitEl, modesPortraitText);
    modesListEl.replaceChildren(...shuffle([...modesListEl.children]));
};
const modesPortraitEl = document.getElementById('modes-portrait');
const modesPortraitText = modesPortraitEl.textContent;
const modesListEl = document.getElementById('modes-list');
document.getElementById('modes-back').onclick = () => {
    modesEl.hidden = true;
    startEl.hidden = false;
};
for (const button of document.querySelectorAll('#modes-list button')) {
    const size = button.dataset.size;
    button.onclick = () => launch(size === 'all' ? QUESTIONS.length : Number(size));
}

typePortrait(document.getElementById('portrait'), PORTRAITS.start);
