console.log("ЛАБОРАТОРНА РОБОТА №11");
console.log("ВАРІАНТ 1");


// ==========================================
// ЗАВДАННЯ 1
// Обчислення суми чисел від 1 до n
// ==========================================

function calculateSum(n) {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    return sum;
}

console.log("ЗАВДАННЯ 1");
console.log("Сума чисел від 1 до 5:", calculateSum(5));
console.log("Сума чисел від 1 до 10:", calculateSum(10));


// ==========================================
// ЗАВДАННЯ 2
// Функціональний вираз multiply(a, b)
// ==========================================

const multiply = function(a, b) {
    return a * b;
};

console.log("ЗАВДАННЯ 2");
console.log("5 * 4 =", multiply(5, 4));
console.log("7 * 3 =", multiply(7, 3));


// ==========================================
// ЗАВДАННЯ 3
// Стрілкова функція power(a, b)
// ==========================================

const power = (a, b) => a ** b;

console.log("ЗАВДАННЯ 3");
console.log("2 у степені 3 =", power(2, 3));
console.log("5 у степені 2 =", power(5, 2));


// ==========================================
// ЗАВДАННЯ 4
// Рекурсивна функція harmonicSeries(n)
// ==========================================

function harmonicSeries(n) {
    if (n <= 0) {
        return 0;
    }

    if (n === 1) {
        return 1;
    }

    return harmonicSeries(n - 1) + 1 / n;
}

console.log("ЗАВДАННЯ 4");
console.log("n = 1:", harmonicSeries(1));
console.log("n = 3:", harmonicSeries(3));
console.log("n = 5:", harmonicSeries(5));


// ==========================================
// ЗАВДАННЯ 5
// Функція-замикання createMultiplier(multiplier)
// ==========================================

function createMultiplier(multiplier) {
    return function(number) {
        return number * multiplier;
    };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
const quadruple = createMultiplier(4);

console.log("ЗАВДАННЯ 5");
console.log("Подвоєння числа 5:", double(5));
console.log("Потроєння числа 5:", triple(5));
console.log("Множення числа 5 на 4:", quadruple(5));


// ==========================================
// ЗАВДАННЯ 6*
// Функція processSet(set, callback)
// ==========================================

function processSet(set, callback) {
    return Array.from(set, callback);
}

const numbers = new Set([1, 2, 3, 4, 5]);

const squaredNumbers = processSet(numbers, function(number) {
    return number * number;
});

console.log("ЗАВДАННЯ 6*");
console.log("Початкова множина:", numbers);
console.log("Квадрати чисел:", squaredNumbers);

const doubledNumbers = processSet(numbers, number => number * 2);

console.log("Подвоєні числа:", doubledNumbers);


// ==========================================
// КІНЕЦЬ ЛАБОРАТОРНОЇ РОБОТИ
// ==========================================

console.log("Усі завдання виконано!");

