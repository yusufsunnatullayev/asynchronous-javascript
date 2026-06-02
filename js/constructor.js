/* ============ Constructor 🚩 ============ */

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
