/* ============ Web Workers 🚩 ============ */

let worker = new Worker("worker.js");

worker.onmessage = function (event) {
  console.log("Result Worker:", event);
};
