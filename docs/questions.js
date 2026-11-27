// Language price by reveal step; share = [min, max] of non-space chars open after the step.
const STEPS = [
    { share: [0.25, 0.35], points: 100 },
    { share: [0.4, 0.4], points: 70 },
    { share: [0.6, 0.6], points: 40 },
    { share: [1, 1], points: 10 },
];
const ANSWER_POINTS = 50;
const QUESTIONS = [
    {
        line: 'console.log([1, 2, 10].sort())',
        lang: 'JavaScript',
        question: 'Что выведется?',
        resultPhrase: 'выведется',
        options: ['[1, 10, 2]', '13', '1210'],
        correct: '[1, 10, 2]',
    },
    {
        line: '<?php echo "5" + "5";',
        lang: 'PHP',
        question: 'Что напечатается?',
        resultPhrase: 'напечатается',
        options: ['55', '10', '5 + 5'],
        correct: '10',
    },
    {
        line: '+++[>++<-]',
        lang: 'Brainfuck',
        question: 'Что получится во второй ячейке?',
        resultPhrase: 'во второй ячейке получится',
        options: ['5', '0', '6'],
        correct: '6',
    },
    {
        line: '10 PRINT "HI": GOTO 10',
        lang: 'BASIC',
        question: 'Что произойдёт?',
        resultPhrase: 'произойдёт так:',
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
        resultPhrase: 'выведется',
        options: ['гав', '🐶', '🐶 = гав'],
        correct: 'гав',
    },
];
