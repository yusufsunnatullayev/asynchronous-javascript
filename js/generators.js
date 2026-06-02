/* ============ Generators 🚩 ============ */

function* myGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

const gObject = myGenerator();

console.log(gObject.next());
console.log(gObject.next());
console.log(gObject.next());
console.log(gObject.next());

function* idGenerator() {
  let id = 1;

  while (true) {
    yield id;
    id++;
  }
}

const idObj = idGenerator();

console.log(idObj.next());
console.log(idObj.next());
console.log(idObj.next());
console.log(idObj.next());
console.log(idObj.next());
console.log(idObj.next());
