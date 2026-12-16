
console.log("ЛАБОРАТОРНА РОБОТА №10");
console.log("ВАРІАНТ 1");


// ========== ЗАВДАННЯ 1 ==========
// Побудова ромба з цифр

console.log("ЗАВДАННЯ 1. РОМБ");

let n = Number(prompt("Завдання 1. Введіть розмір ромба n:"));

if (Number.isInteger(n) && n >= 1 && n <= 9) {

    // Верхня частина ромба
    for (let i = 1; i <= n; i++) {
        let row = " ".repeat(n - i);

        for (let j = 1; j <= i; j++) {
            row += j;
        }

        for (let j = i - 1; j >= 1; j--) {
            row += j;
        }

        console.log(row);
    }

    // Нижня частина ромба
    for (let i = n - 1; i >= 1; i--) {
        let row = " ".repeat(n - i);

        for (let j = 1; j <= i; j++) {
            row += j;
        }

        for (let j = i - 1; j >= 1; j--) {
            row += j;
        }

        console.log(row);
    }

} else {
    console.log("Помилка! Введіть ціле число від 1 до 9.");
}


// ========== ЗАВДАННЯ 2 ==========
// Обчислення суми числового ряду

console.log("ЗАВДАННЯ 2. СУМА РЯДУ");

let count = Number(prompt("Завдання 2. Введіть кількість членів ряду n:"));

if (Number.isInteger(count) && count >= 1) {

    let sum = 0;
    let series = [];

    for (let i = 1; i <= count; i++) {
        series.push("1/" + i);
        sum += 1 / i;
    }

    console.log("Числовий ряд: " + series.join(" + "));
    console.log("Сума ряду: " + sum.toFixed(6));

} else {
    console.log("Помилка! Введіть додатне ціле число.");
}


// ========== ЗАВДАННЯ 3 ==========
// Гра "Вгадай число"

console.log("ЗАВДАННЯ 3. ГРА «ВГАДАЙ ЧИСЛО»");

const secretNumber = Math.floor(Math.random() * 20) + 1;

let guess;
let attempts = 0;

while (guess !== secretNumber) {

    guess = Number(prompt("Завдання 3. Вгадайте число від 1 до 20:"));

    if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
        console.log("Введіть число від 1 до 20.");
        continue;
    }

    attempts++;

    if (guess < secretNumber) {
        console.log("Загадане число більше.");

    } else if (guess > secretNumber) {
        console.log("Загадане число менше.");

    } else {
        console.log("Правильно! Ви вгадали число " + secretNumber);
        console.log("Кількість спроб: " + attempts);
    }
}

console.log("Всі завдання виконано!");
