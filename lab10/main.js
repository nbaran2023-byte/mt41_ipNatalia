
console.log("ЛАБОРАТОРНА РОБОТА №10");
console.log("ВАРІАНТ 1");


// ========== ЗАВДАННЯ 1 ==========
// Побудова ромба з цифр

console.log("ЗАВДАННЯ 1. ПОБУДОВА РОМБА");

let n = 3;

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


// ========== ЗАВДАННЯ 2 ==========
// Обчислення суми числового ряду

console.log("ЗАВДАННЯ 2. ОБЧИСЛЕННЯ СУМИ РЯДУ");

let count = 5;
let sum = 0;

for (let i = 1; i <= count; i++) {
    sum += 1 / i;
    console.log("Доданок " + i + ": 1/" + i);
}

console.log("Сума ряду: " + sum.toFixed(6));


// ========== ЗАВДАННЯ 3 ==========
// Гра "Вгадай число"

console.log("ЗАВДАННЯ 3. ГРА «ВГАДАЙ ЧИСЛО»");

let secretNumber = Math.floor(Math.random() * 20) + 1;
let guess = 0;
let attempts = 0;

// Демонстраційні спроби
while (guess !== secretNumber) {

    guess++;

    attempts++;

    console.log("Спроба №" + attempts + ": " + guess);

    if (guess < secretNumber) {
        console.log("Загадане число більше!");

    } else if (guess > secretNumber) {
        console.log("Загадане число менше!");

    } else {
        console.log("Вітаю! Число вгадано!");
        console.log("Загадане число: " + secretNumber);
        console.log("Кількість спроб: " + attempts);
    }
}

console.log("Усі завдання виконано!");
