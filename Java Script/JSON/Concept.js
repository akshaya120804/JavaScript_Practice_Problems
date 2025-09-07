// JSON - Java Script Object Notation

// Parse

let user = '{"name" : "Akshaya","age" :21}'

console.log(typeof(JSON.parse(user)));
console.log(JSON.parse(user));

// stringify

let person = {
  name: "Akshaya",
  age: 21,
  skills: ["JavaScript", "Python", "SQL"],
  isStudent: true
};

// Convert object to JSON string
let jsonString = JSON.stringify(person);

console.log("Original Object:", person);
console.log("After JSON.stringify:", jsonString);

// Example array
let numbers = [10, 20, 30, 40];
let arrayString = JSON.stringify(numbers);

console.log("Original Array:", numbers);
console.log("After JSON.stringify:", arrayString);

// With formatting (pretty print)
let prettyString = JSON.stringify(person, null, 2);
console.log("Pretty JSON:\n", prettyString);
