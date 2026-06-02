/* ============ This keyword 🚩 ============ */

// With objects 🚩

// 1
function talk() {
  return `Hey, ${this.name} is talking`;
}

const you = {
  name: "Yusuf",
  talk,
};

console.log(you.talk());

// 2, call, apply, bind
function fly(lang, isPolite) {
  if (lang === "en") {
    if (isPolite) {
      return `Polite, ${this.name} is flying`;
    } else {
      return `Not Polite, ${this.name} is flying`;
    }
  }

  if (lang === "ru") {
    if (isPolite) {
      return `Polite, ${this.name} летит`;
    } else {
      return `Not Polite, ${this.name} летит`;
    }
  }
}

const human = {
  name: "Richard",
};

// call
console.log(fly.call(human, "en", true));

// apply
console.log(fly.apply(human, ["ru", false]));

// bind
const bindFunction = fly.bind(human, "en", false);
console.log(bindFunction());

// With constructor 🚩

function Person(name) {
  this.name = name;

  this.sayHello = function () {
    return `Hi, I am ${this.name}`;
  };

  setTimeout(
    function () {
      console.log(`Bye, ${this.name}`);
    }.bind(this),
    100,
  );
}

const me = new Person("Yusuf");
console.log(me);
console.log(me.sayHello());
