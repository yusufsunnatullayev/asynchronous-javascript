const baseUrl = "https://jsonplaceholder.typicode.com";

/* ============ Callbacks 🚩 ============ */

function getUser(userId, callback) {
  fetch(`${baseUrl}/users/${userId}`)
    .then((res) => res.json())
    .then((user) => callback(null, user))
    .catch((err) => callback(err, null));
}

function getPosts(userId, callback) {
  fetch(`${baseUrl}/posts?userId=${userId}`)
    .then((res) => res.json())
    .then((posts) => callback(null, posts))
    .catch((err) => callback(err, null));
}

function getComments(postId, callback) {
  fetch(`${baseUrl}/comments?postId=${postId}`)
    .then((res) => res.json())
    .then((comments) => callback(null, comments))
    .catch((err) => callback(err, null));
}

// Usage — this is "Callback Hell" / "Pyramid of Doom"
getUser(2, (err, user) => {
  if (err) {
    console.error(err);
    return;
  }

  getPosts(user.id, (err, posts) => {
    if (err) {
      console.error(err);
      return;
    }

    getComments(posts[0].id, (err, comments) => {
      if (err) {
        console.error(err);
        return;
      }

      console.log("Callbacks");
      console.log(comments);
      // Every new step adds another level of indentation
    });
  });
});

/* ============ Promises 🚩 ============ */

function getUser2(userId) {
  return fetch(`${baseUrl}/users/${userId}`).then((res) => res.json());
}

function getPosts2(userId) {
  return fetch(`${baseUrl}/posts?userId=${userId}`).then((res) => res.json());
}

function getComments2(postId) {
  return fetch(`${baseUrl}/comments?postId=${postId}`).then((res) =>
    res.json(),
  );
}

// Usage — flat chain, single catch
getUser2(1)
  .then((user) => getPosts2(user.id))
  .then((posts) => getComments2(posts[0].id))
  .then((comments) => {
    console.log("Promises");
    console.log(comments);
  })
  .catch((err) => console.error(err)); // One handler catches ANY error in the chain

/* ============ Async / Await 🚩 ============ */

// Same functions as above (they still return Promises)
function getUser3(userId) {
  return fetch(`${baseUrl}/users/${userId}`).then((res) => res.json());
}
function getPosts3(userId) {
  return fetch(`${baseUrl}/posts?userId=${userId}`).then((res) => res.json());
}
function getComments3(postId) {
  return fetch(`${baseUrl}/comments?postId=${postId}`).then((res) =>
    res.json(),
  );
}

// Usage — reads like straight-line synchronous code
async function loadData() {
  try {
    const user = await getUser3(1);
    const posts = await getPosts3(user.id);
    const comments = await getComments3(posts[0].id);
    console.log("Async / Await");
    console.log(comments);
  } catch (err) {
    console.error(err); // One try/catch covers everything
  }
}

loadData();

/* ============ Extra on promises 🚩 ============ */

// NOTE: whenever we write async functions, it wraps it up, and tells us, it is gonna return a Promise even we return just a sting

// Return type is = Promise<string>
async function myPromise() {
  return "hello";
}

console.log(myPromise());
myPromise().then((value) => console.log(value));

async function myPromise2() {
  throw new Error("Something went wrong!");
}

console.log(myPromise2());
myPromise2().catch((error) => console.log(error));

const myPromise3 = async () => {
  return "Another resolved promise";
};

async function run() {
  const res = await myPromise3();
  console.log(res);
}

run();
console.log(run());

const allPromises = Promise.all([myPromise(), myPromise3()]).then((res) => {
  console.log("All:", res);
});

console.log("All:", allPromises);

async function test() {
  const [p3, p1] = await Promise.all([myPromise3(), myPromise()]);
  console.log("Res from test:", p3);
  console.log("Res from test:", p1);
}

test();

const myPromsie13 = new Promise((resolve, reject) => {
  const value = false;

  if (value) {
    resolve("resolved");
  } else {
    reject("rejected");
  }
});

async function show() {
  try {
    const res = await myPromsie13();
    console.log(res);
  } catch (error) {
    console.log("Error from catch" + error);
  }
}

show();
