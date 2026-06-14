// Task 1 – Create an Array and Log the Third Element

const colors = ["Red", "Blue", "Green", "Yellow", "Purple"];

console.log(colors[2]); // Green

// Task 2 – Create a Book Object

const book = {
  title: "The Alchemist",
  author: "Paulo Coelho",
  pages: 208,
  publishedYear: 1988
};

console.log(book);

// Task 3 – Add isRead Property Immutably

const book = {
  title: "The Alchemist",
  author: "Paulo Coelho"
};

const updatedBook = {
  ...book,
  isRead: true
};

console.log(updatedBook);

// Task 4 – Array of Student Objects

const students = [
  { name: "Alice", grade: "A" },
  { name: "Bob", grade: "B" },
  { name: "Charlie", grade: "A+" }
];

console.log(students);

// Task 5 – Nested Company Object

const company = {
  name: "Tech Solutions",
  location: "Kathmandu",
  employees: ["Dipak", "Sita", "Ram"]
};

console.log(company);

// Task 6 – Increase Array Values by 5 Immutably

const numbers = [10, 20, 30];

const increasedNumbers = numbers.map(num => num + 5);

console.log(increasedNumbers); // [15, 25, 35]


// Task 7 – Add Color Property to Car Immutably

const car = {
  brand: "Toyota",
  model: "Corolla"
};

const updatedCar = {
  ...car,
  color: "Black"
};

console.log(updatedCar);

// Task 8 – Add Item at Beginning of Shopping List Immutably

const shoppingList = ["Milk", "Bread", "Eggs"];

const updatedList = ["Rice", ...shoppingList];

console.log(updatedList);


// Task 9 – Profile Object with Nested Address

const profile = {
  name: "Dipak",
  age: 22,
  address: {
    city: "Kathmandu",
    country: "Nepal"
  }
};

console.log(profile);

// Task 10 – Extract Name and Price from Products Array

const products = [
  { name: "Laptop", price: 1000, stock: 5 },
  { name: "Phone", price: 500, stock: 10 },
  { name: "Tablet", price: 300, stock: 8 }
];

const productInfo = products.map(({ name, price }) => ({
  name,
  price
}));

console.log(productInfo);