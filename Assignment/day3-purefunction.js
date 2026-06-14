// Task 1 – Pure Function: Multiply Two Numbers

function multiply(a, b) {
  return a * b;
}

console.log(multiply(5, 4)); // 20


// Task 2 – Pure Function: Get Full Name

function getFullName(firstName, lastName) {
  return `${firstName} ${lastName}`;
}

console.log(getFullName("Dipak", "Shrestha"));


// Task 3 – Pure Function: Check Even Number

function isEven(num) {
  return num % 2 === 0;
}

console.log(isEven(8)); // true
console.log(isEven(7)); // false

// Task 4 – Pure Function: Capitalize First Letter

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

console.log(capitalize("javascript")); // Javascript

// Task 5 – Pure Function: Calculate Circle Area

function calculateArea(radius) {
  return 3.14 * radius * radius;
}

console.log(calculateArea(5)); // 78.5


// Task 6 – Pure Function: Get Initials

function getInitials(firstName, lastName) {
  return `${firstName[0].toUpperCase()}.${lastName[0].toUpperCase()}.`;
}

console.log(getInitials("Dipak", "Shrestha")); // D.S.


// Task 7 – Pure Function: Fahrenheit to Celsius

function fahrenheitToCelsius(f) {
  return (f - 32) * 5 / 9;
}

console.log(fahrenheitToCelsius(98.6)); // 37

// Task 8 – Pure Function: Reverse String

function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("hello")); // olleh


// Task 9 – Pure Function: Find Maximum Number

function findMax(arr) {
  return Math.max(...arr);
}

console.log(findMax([10, 50, 25, 80, 30])); // 80

// Task 10 – Pure Function: Format Date

function formatDate(year, month, day) {
  return `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${year}`;
}

console.log(formatDate(2025, 8, 15)); // 15/08/2025