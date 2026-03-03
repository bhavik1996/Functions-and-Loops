// functions
//  return
//  implicit return
//  arrow functions
// loop
//  for
//  foreach

function grinder(items) {
  console.log("grinding...", items);
}
let grindingItems = "onions & tomotoes";
grinder("onions");
grinder(grindingItems);

function sum(a, b) {
  console.log(a + b);
}
sum(2, 5);
sum(16, 19);

function sqr(n) {
  let results = n * n;
  return results;
}
let results = sqr(36);
console.log(results);

function calculateSalary(name, salary) {
  let tds = salary * 0.1;
  let inhand = salary - tds;
  return inhand;
}

let inhand = calculateSalary("Rahul", 15000);
let inhand1 = calculateSalary("Yash", 105000);
console.log(inhand);
console.log(inhand1);

calculateSalaries = (name, salary) => {
  let tds = salary * 0.1;
  let inhandd = salary - tds;
  return inhandd;
};

let inhandd = calculateSalaries("Rahul", 15000);
console.log(inhandd);

sum = (a, b) => {
  console.log(a + b);
};
let a = 5;
let b = 6;
sum(a, b);

// loops => for, foreach, dowhile, while, forin and forof

// for(let i=0;i>1;i++){
// console.log(i)
// }

let users = [
  { name: "yash", email: "yash@gmail.com", age: 14 },
  { name: "ashish", email: "ashish@gmail.com", age: 16 },
  { name: "himanshu", email: "himanshu@gmail.com", age: 24 },
  { name: "arpit", email: "arpit@gmail.com", age: 2 },
  { name: "kunal", email: "kunal@gmail.com", age: 18 },
  { name: "preetha", email: "preetha@gmail.com", age: 19 },
  { name: "kapil", email: "kapil@gmail.com", age: 14 },
  { name: "varun", email: "varun@gmail.com", age: 24 },
  { name: "neha", email: "neha@gmail.com", age: 80 },
  { name: "ramya", email: "ramya@gmail.com", age: 30 },
  { name: "keerthi", email: "keerthi@gmail.com", age: 28 },
];

for (let i = 0; i < users.length; i++) {
  if (users[i].age > 18) {
    console.log(users[i].name);
    console.log(users[i].email);
  }
}
console.table(users);

// foreach loops works only for arr

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i] * arr[i]);
  console.log(arr[i] + arr[i]);
}

users.forEach((users) => {
  console.log(users.name);
});
