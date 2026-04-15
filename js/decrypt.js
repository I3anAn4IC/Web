const alphabet = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";

const keys = [
    [
        "Я обманывать себя не стану",
        "Залегла забота в сердце мглистом",
        "Отчего прослыл я шарлатаном",
        "Отчего прослыл я скандалистом",
        "Не злодей я и не грабил лесом",
        "Не расстреливал несчастных по темницам",
        "Я всего лишь уличный повеса",
        "Улыбающийся встречным лицам",
        "Я московский озорной гуляка",
        "По всему тверскому околотку",
        "В переулках каждая собака",
        "Знает мою легкую походку"
    ],
    [
        "Ты жива ещё моя старушка",
        "Жив и я Привет тебе привет",
        "Пусть струится над твоей избушкой",
        "Тот вечерний несказанный свет",
        "Пишут мне что ты тая тревогу",
        "Загрустила шибко обо мне",
        "Что ты часто ходишь на дорогу",
        "В старомодном ветхом шушуне",
        "И тебе в вечернем синем мраке",
        "Часто видится одно и то ж",
        "Будто кто то мне в кабацкой драке",
        "Саданул под сердце финский нож"
    ],
    [
        "Мой дядя самых честных правил",
        "Когда не в шутку занемог",
        "Он уважать себя заставил",
        "И лучше выдумать не мог",
        "Его пример другим наука",
        "Но боже мой какая скука",
        "С больным сидеть и день и ночь",
        "Не отходя ни шагу прочь",
        "Какое низкое коварство",
        "Полуживого забавлять",
        "Ему подушки поправлять",
        "Печально подносить лекарство",
        "Вздыхать и думать про себя",
        "Когда же чёрт возьмёт тебя"
    ]
];

const message = "30 62 48 26 69 30 64 79 19 93 69 60 19 42 24 11 76 34 30 24 50 66 33 30 53 51 62 30 83 37 62 67 24 55 19 52 69 78 79 14 66 30 69 65 23 62 93 75 48 19 42 24 11 76 34 23 24 50 59 12 26 37 66 20 37 11 75 83 27 19 23 59 90 67 36 52 69 78 79 14";

function cleanLine(line) {
    return line.toUpperCase().replace(/[^А-ЯЁ]/g, '');
}

function buildMatrix(lines, n) {
    const matrix = Array.from({ length: n }, () => Array(n).fill(null));
    const usedChars = new Set();

    for (let r = 0; r < n - 1; r++) {
        if (r < lines.length) {
            const clean = cleanLine(lines[r]);
            for (let c = 0; c < n; c++) {
                if (c < clean.length) {
                    matrix[r][c] = clean[c];
                    usedChars.add(clean[c]);
                }
            }
        }
    }

    const missing = [];
    for (const ch of alphabet) {
        if (!usedChars.has(ch))
            missing.push(ch);
    }

    const lastRow = n - 1;
    let idx = 0;
    for (const ch of missing) {
        if (idx < n)
            matrix[lastRow][idx++] = ch;
    }

    if (idx < n && (n - 1) < lines.length) {
        const clean = cleanLine(lines[n - 1]);
        for (let c = idx; c < n; c++) {
            const charIdx = c - idx;
            if (charIdx < clean.length) {
                matrix[lastRow][c] = clean[charIdx];
            }
        }
    }

    return matrix;
}

function decryptPair(pair, matrix, n) {
    const r = parseInt(pair[0]);
    const c = parseInt(pair[1]);
    if (r >= 0 && r < n && c >= 0 && c < n) {
        return matrix[r][c] || "?";
    }
    return "?";
}

const pairs = message.trim().split(/\s+/);

for (let p = 0; p < keys.length; p++) {
    console.log(`Стихотворение ${p + 1} \n`);

    for (let n = 9; n <= 12; n++) {
        const matrix = buildMatrix(keys[p], n);
        const decryptedText = pairs.map(p => decryptPair(p, matrix, n)).join('');

        console.log(`Размер матрицы: ${n}`);
        console.log(`Результат: ${decryptedText}\n`);
        console.log("-".repeat(60));
    }
}
