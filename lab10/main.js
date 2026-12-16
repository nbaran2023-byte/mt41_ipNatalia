
console.log("ЛАБОРАТОРНА РОБОТА №10");
console.log("Варіант 1");


// ЗАВДАННЯ 1. РОМБ ІЗ ЦИФР

console.log("ЗАВДАННЯ 1. РОМБ ІЗ ЦИФР");

let n1 = Number(prompt("Введіть розмір ромба:"));

if (Number.isInteger(n1) && n1 > 0) {

    for (let i = 1; i <= n1; i++) {
        let row = " ".repeat(n1 - i);

        for (let j = 1; j <= i; j++) {
            row += j;
        }

        for (let j = i - 1; j >= 1; j--) {
            row += j;
        }

        console.log(row);
    }

    for (let i = n1 - 1; i >= 1; i--) {
        let row = " ".repeat(n1 - i);

        for (let j = 1; j <= i; j++) {
            row += j;
        }

        for (let j = i - 1; j >= 1; j--) {
            row += j;
        }

        console.log(row);
    }

} else {
    console.log("Некоректний розмір ромба");
}


// ЗАВДАННЯ 2. ЧИСЛОВИЙ РЯД

console.log("ЗАВДАННЯ 2. ЧИСЛОВИЙ РЯД");

let n2 = Number(prompt("Введіть кількість членів ряду:"));

if (Number.isInteger(n2) && n2 > 0) {

    let sum = 0;
    let series = "";

    for (let i = 1; i <= n2; i++) {
        sum += 1 / i;

        series += "1/" + i;

        if (i < n2) {
            series += " + ";
        }
    }

    console.log("Числовий ряд: " + series);
    console.log("Сума ряду: " + sum);

} else {
    console.log("Некоректне значення n");
}


// ЗАВДАННЯ 3. ГРА «ВГАДАЙ ЧИСЛО»

console.log("ЗАВДАННЯ 3. ГРА «ВГАДАЙ ЧИСЛО»");

let secretNumber = Math.floor(Math.random() * 20) + 1;
let guess;
let attempts = 0;

while (guess !== secretNumber) {

    guess = Number(prompt("Вгадайте число від 1 до 20:"));

    if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
        alert("Введіть ціле число від 1 до 20!");
        continue;
    }

    attempts++;

    if (guess < secretNumber) {
        alert("Загадане число більше!");

    } else if (guess > secretNumber) {
        alert("Загадане число менше!");

    } else {
        alert("Вітаю! Ви вгадали число!");

        console.log("Загадане число: " + secretNumber);
        console.log("Кількість спроб: " + attempts);
    }
}

console.log("Усі завдання виконано!");
