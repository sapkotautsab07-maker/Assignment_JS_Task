// Task 1 – Use map to Double All Numbers

const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(num => num * 2);

console.log(doubled); // [2, 4, 6, 8, 10]

// Task 2 – Use filter to Get Even Numbers

const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers.filter(num => num % 2 === 0);

console.log(evenNumbers); // [2, 4, 6]

// Task 3 – Use reduce to Calculate Sum

const numbers = [10, 20, 30, 40];

const sum = numbers.reduce((total, num) => total + num, 0);

console.log(sum); // 100

// Task 4 – Use find to Get First User with Age > 18

const users = [
  { name: "Ram", age: 16 },
  { name: "Sita", age: 20 },
  { name: "Hari", age: 25 }
];

const user = users.find(user => user.age > 18);

console.log(user);


// Task 5 – Use forEach to Log Elements with Index

const fruits = ["apple", "banana", "orange"];

fruits.forEach((fruit, index) => {
  console.log(`${index}: ${fruit}`);
});

// Task 6 – Use map to Extract Names

const users = [
  { name: "Dipak", age: 22 },
  { name: "Sita", age: 20 },
  { name: "Ram", age: 18 }
];

const names = users.map(user => user.name);

console.log(names);


// Task 7 – Use filter to Get Products with Price < 100

const products = [
  { name: "Pen", price: 20 },
  { name: "Book", price: 150 },
  { name: "Pencil", price: 10 }
];

const affordableProducts = products.filter(product => product.price < 100);

console.log(affordableProducts);

// Task 8 – Use reduce to Find Maximum Value

const numbers = [15, 60, 25, 90, 40];

const maxValue = numbers.reduce(
  (max, current) => (current > max ? current : max),
  numbers[0]
);

console.log(maxValue); // 90

// Task 9 – Use map and filter Together

const users = [
  { name: "Dipak", age: 22 },
  { name: "Sita", age: 16 },
  { name: "Ram", age: 20 }
];

const adultNames = users
  .filter(user => user.age >= 18)
  .map(user => user.name.toUpperCase());

console.log(adultNames); // ["DIPAK", "RAM"]

// Task 10 – Use forEach to Build HTML Unordered List

const items = ["Laptop", "Phone", "Tablet"];

let html = "<ul>";

items.forEach(item => {
  html += `<li>${item}</li>`;
});

html += "</ul>";

console.log(html);
