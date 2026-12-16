
console.log("ЛАБОРАТОРНА РОБОТА №10");
console.log("ВАРІАНТ 1");


// ========== ЗАВДАННЯ 1 ==========

console.log("ЗАВДАННЯ 1:");
console.log("Розробити скрипт, який виводить ромб із цифр заданого розміру n.");

let n = Number(prompt("Завдання 1. Введіть розмір ромба n:"));

if (Number.isInteger(n) && n >= 1 && n <= 9) {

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
    console.log("Некоректне значення n!");
}


// ========== ЗАВДАННЯ 2 ==========

console.log("ЗАВДАННЯ 2:");
console.log("Побудувати числовий ряд S = 1 + 1/2 + 1/3 + ... + 1/n та обчислити його суму.");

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
    console.log("Некоректне значення n!");
}


// ========== ЗАВДАННЯ 3 ==========

console.log("ЗАВДАННЯ 3:");
console.log("Програма загадує випадкове число від 1 до 20. Потрібно його вгадати.");

let secretNumber = Math.floor(Math.random() * 20) + 1;
let guess;
let attempts = 0;

while (guess !== secretNumber) {

    guess = Number(prompt("Завдання 3. Вгадайте число від 1 до 20:"));

    if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
        console.log("Введіть число від 1 до 20!");
        continue;
    }

    attempts++;

    if (guess < secretNumber) {
        console.log("Більше!");

    } else if (guess > secretNumber) {
        console.log("Менше!");

    } else {
        console.log("Вітаємо! Ви вгадали число " + secretNumber);
        console.log("Кількість спроб: " + attempts);
    }
}

console.log("УСІ ЗАВДАННЯ ВИКОНАНО!");
