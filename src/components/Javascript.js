// const property = "firstName";
// const name = "kiran";
// const user = {
//   [property]: name,
//   isTotallyAwsome: true,
// };
// for (key in user) {
//   console.log(user[key]);
// }

// const obj = {
//   a: "one",
//   b: "two",
//   a: "three",
// };
// console.log(obj);

// const user = {
//   name: "kiran",
//   details: {
//     age: 33,
//     country: "india",
//   },
// };
// for (let key in user) {
//   console.log(key, user[key]);

//   if (user[key] === "object") {
//     for (innerKey in user[key]) {
//       console.log(innerKey, user[key][innerKey]);
//     }
//   }
// }

// function greet() {
//   console.log("Hello");
// }
// greet.language = "English";
// console.log(greet.language);

// const user = {
//   name: "kiran",
//   job: "software engineer",
// };

// const x = JSON.stringify(user);
// console.log("stringified object", x);

// const y = JSON.parse(x);
// console.log("normal object", y);

// const user = {
//   name: "kiran",
//   job: "software engineer",
// };
// const address = {
//   loaction: "hyderabad",
// };
// const { name, ...newUser } = user;
// console.log(user);
// const combinedObj = { ...user, ...address };
// console.log("combinedObj", combinedObj);

// const numbers = [1, 2, 8, 3, 4, 5];
// const x = numbers.join(",").split(",");
// console.log(x);
// const stringedNum = numbers.map((item, ind) => item.toString());
// console.log("stringedNum", stringedNum);

//sorting
// const x = [...numbers].sort((a, b) => b - a);
// console.log("ascending", x);
// console.log(numbers);

// const arr1 = [1, 2, 3, 4, 5, 6];
// const arr2 = [1, 2, 3, 9, 9, 9];
// const setarray2 = new Set(arr2);

// const inter = arr1.filter((item) => setarray2.has(item));
// console.log(inter);

//converting from object of arrays into array of objects
// const data = {
//   name: ["Alice", "Bob", "Charlie"],
//   age: [25, 30, 35],
//   active: [true, false, true],
// };

// const result = [];

// for (let i = 0; i < data.name.length; i++) {
//   result.push({
//     name: data.name[i],
//     age: data.age[i],
//     active: data.active[i],
//   });
// }
// console.log("result", result);

// const nested = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9],
// ];
// nested.forEach((item) => item.forEach((x) => console.log("x value", x)));

//recursion function
// function fn(n) {
//   if (n > 0) {
//     console.log("n value", n);
//     fn(n - 1);
//   }
// }
// fn(10);

// //or we can write like this

// function countdown(n) {
//   if (n === 0) {
//     console.log("Done!");
//     return;
//   }

//   console.log(n);
//   countdown(n - 1); // recursive call
// }

// countdown(10);

// function sum(num) {
//   if (num == 0) {
//     return 0;
//   }
//   return num + sum(num - 1);
// }
// console.log("sum of numbers is", sum(5));

//React only supports event bubbling (not capturing) unless you use special names.
<div onClick={() => console.log("Parent")}>
  <button onClick={() => console.log("Child")}>Click</button>
</div>;
