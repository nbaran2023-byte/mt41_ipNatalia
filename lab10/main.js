// Лабораторна робота №10
// Варіант 1

// Функція для виведення результатів
function showResult(id, text) {
    document.getElementById(id).textContent = text;
    console.log(text);
}


// =====================================
// ЗАВДАННЯ 1. ПОБУДОВА РОМБА З ЦИФР
// =====================================

function task1() {

    let n = Number(prompt("Введіть розмір ромба n:"));

    if (!Number.isInteger(n) || n < 1 || n > 20) {
        alert("Введіть ціле число від 1 до 20!");
        return;
    }

    let result = "";

    for (let i = 1; i <= 2 * n - 1; i++) {

        let level;

        if (i <= n) {
            level = i;
        } else {
            level = 2 * n - i;
        }

        let row = " ".repeat(n - level);

        for (let j = 1; j <= level; j++) {
            row += j;
        }

        for (let j = level - 1; j >= 1; j--) {
            row += j;
        }

        result += row + "\n";
    }

    showResult("result1", result);
}


// =====================================
// ЗАВДАННЯ 2. СУМА ЧИСЛОВОГО РЯДУ
// =====================================

function task2() {

    let n = Number(prompt("Введіть кількість членів ряду n:"));

    if (!Number.isInteger(n) || n < 1 || n > 10000) {
        alert("Введіть ціле додатне число!");
        return;
    }

    let sum = 0;
    let series = "";

    for (let i = 1; i <= n; i++) {

        sum += 1 / i;

        if (i === 1) {
            series += "1";
        } else {
            series += " + 1/" + i;
        }
    }

    let result = "Числовий ряд:\n";
    result += series + "\n\n";
    result += "Сума ряду = " + sum.toFixed(6);

    showResult("result2", result);

    alert("Сума ряду = " + sum.toFixed(6));
}


// =====================================
// ЗАВДАННЯ 3. ГРА «ВГАДАЙ ЧИСЛО»
// =====================================

function task3() {

    let secretNumber = Math.floor(Math.random() * 20) + 1;

    let guess;
    let attempts = 0;

    alert("Я загадав число від 1 до 20. Спробуй його вгадати!");

    while (true) {

        let input = prompt("Введіть число від 1 до 20:");

        if (input === null) {
            alert("Гру завершено.");
            showResult("result3", "Гру скасовано.");
            return;
        }

        guess = Number(input);

        if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
            alert("Введіть ціле число від 1 до 20!");
            continue;
        }

        attempts++;

        if (guess < secretNumber) {

            alert("Більше! Спробуйте ще раз.");

        } else if (guess > secretNumber) {

            alert("Менше! Спробуйте ще раз.");

        } else {

            alert("Вітаю! Ви вгадали число!");

            break;
        }
    }

    let result = "Вітаю! Ви вгадали число " + secretNumber + "!\n";
    result += "Кількість спроб: " + attempts;

    showResult("result3", result);
}


// =====================================
// ПІДКЛЮЧЕННЯ КНОПОК ДО ФУНКЦІЙ
// =====================================

document.getElementById("task1").addEventListener("click", task1);
document.getElementById("task2").addEventListener("click", task2);
document.getElementById("task3").addEventListener("click", task3);

console.log("Лабораторна робота №10 запущена!");

