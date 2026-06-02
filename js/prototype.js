/* ============ Prototype and __proto__ 🚩 ============ */

// Objects 🚩
const user = {};

user.name = "Yusuf";

Object.prototype.sayHello = function () {
  return "hello yusuf";
};

console.log(user.sayHello());

console.log(user.__proto__);

console.log(Object.prototype);

console.log(Object.prototype == user.__proto__);

const car = {
  model: "bmw",
  price: 12000,
};

const otherCar = Object.create(car);

console.log("Other car");
console.log(otherCar);
console.log(otherCar.__proto__.model);

// Arrays 🚩
const numbers = [1, 2, 4];

console.log(numbers);
console.log(numbers.__proto__);

// Strings and Numbers 🚩
String.prototype.swear = function () {
  return "I swear";
};

const word = "Hello";
console.log(word.__proto__);

console.log(word.swear());

const num = 13;
console.log(num.__proto__);
