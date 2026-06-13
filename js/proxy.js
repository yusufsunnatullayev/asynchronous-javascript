/* ============ Proxy 🚩 ============ */

let me = {
  username: "Yusuf",
  age: 19,
  password: "123456",
};

me = new Proxy(me, {
  get(target, key) {
    if (key === "password") {
      throw new Error("You are not allowed to get password!");
    }

    return target[key];
  },

  set(target, key, value) {
    if (key === "age" && value < 1) {
      throw new Error("Age must be positive number");
    }

    if (key === "username" && typeof value !== "string") {
      throw new Error("Username must be a string");
    }

    if (key === "password" && value.length < 6) {
      throw new Error("Password must be at least 6 characs");
    }

    target[key] = value;
  },
});

// Errors 🚩
// me.age = -5;
// me.username = true;
// console.log(me.password)
// me.password = '123'

// Success 🚩
me.age = 20;
me.username = "Shohrux";
me.password = "1113242";

console.log(me);
