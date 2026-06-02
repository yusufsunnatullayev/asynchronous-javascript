/* ============ Factory Function 🚩 ============ */

function createPerson(name) {
  return {
    talk: () => {
      return `Hello, I am ${name}`;
    },
  };
}

// Does not work, because it is return a new object, not a function constructor 🚩
createPerson.prototype.speak = function () {
  return "Hi there";
};

const me = createPerson("Yusuf");
const you = createPerson("John");
const him = new createPerson("Doe");

me.talk = function () {
  return `Hi, You are`;
};

console.log(me);
console.log(you);
console.log(him);
console.log(me.talk());
console.log(you.talk());
console.log(him.talk());

// How to add a method to prototype of a factory function 🚩

const methods = {
  fly() {
    return `${this.name} is flying`;
  },
};

function createSuperHuman(name) {
  return Object.create(methods, {
    name: {
      value: name,
    },
  });
}

const superman = createSuperHuman("Jack");
const superman2 = createSuperHuman("James");

superman.__proto__.fly = function () {
  return `${this.name} is flying with super power`;
};

console.log(superman);
console.log(superman2);
console.log(superman.fly());
console.log(superman2.fly());
