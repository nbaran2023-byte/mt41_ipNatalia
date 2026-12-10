// Завдання 1
console.log(a); // undefined
var a = 10;
// console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 20;
// console.log(c); // ReferenceError: Cannot access 'c' before initialization
const c = 30;
/* Пояснення: var піднімається і ініціалізується undefined.
   let і const піднімаються, але недоступні до оголошення (TDZ). */

// Завдання 2
function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
  }
  console.log(x); // 5
  // console.log(y); // ReferenceError: y is not defined
  // console.log(z); // ReferenceError: z is not defined
}
testScope();
/* Пояснення: var має функціональну видимість, let і const - блокову. */

// Завдання 3
console.log(5 + "5"); // "55"
console.log("5" - 2); // 3
console.log(true + false); // 1
console.log(null + 1); // 1
console.log(undefined + 1); // NaN
console.log(0 == false); // true
console.log(0 === false); // false

// Завдання 4
const person = {
  name: "John",
  age: 30
};

person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" }
// person = { name: "Alice", age: 25 }; // Ні, не спрацює: TypeError: Assignment to constant variable.

// Object.freeze() - робимо об'єкт незмінним
const person2 = Object.freeze({
  name: "John",
  age: 30
});
person2.age = 31; // ігнорується
person2.city = "New York"; // ігнорується
console.log(person2); // { name: "John", age: 30 }

// Завдання 5
function checkType(value) {
  return typeof value;
}

console.log(checkType(10)); // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null)); // "object"
