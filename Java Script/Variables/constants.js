// CONSTANT VALUE = "const" keyword

const USER = "AKSHAYA"
console.log(USER);

// Example 1: const with a number (primitive)

const pi = 3.14;
console.log("Value of pi:", pi);

/* pi = 3.14159;  ❌ Error: Assignment to constant variable

-------------------------------------------------

 Example 2: const with a string (primitive) */

const name = "Akshaya";
console.log("Name:", name);

/* name = "Nallasamy";  ❌ Error: Assignment to constant variable

-------------------------------------------------

Example 3: const with an array (reference type)*/

const fruits = ["apple", "banana"];
console.log("Initial fruits:", fruits);

// ✅ Allowed: modifying contents of array

fruits.push("mango");
console.log("After push:", fruits);

/* ❌ Not allowed: reassigning a new array
fruits = ["grape", "orange"]; // Error

-------------------------------------------------

Example 4: const with an object (reference type)*/

const person = { firstName: "Akshaya", age: 21 };
console.log("Person:", person);

// ✅ Allowed: changing properties of the object

person.age = 22;
console.log("After updating age:", person);

/* ❌ Not allowed: reassigning to a new object
 person = { firstName: "Nalla", age: 23 }; // Error

-------------------------------------------------

Example 5: const is block-scoped */

{
  const secret = "This is inside a block";
  console.log(secret); // ✅ Works here
}

// console.log(secret); // ❌ Error: secret is not defined outside block


/*

If we change the USER value it shows error
It is better to write the name in uppercase
It is called hard Codded value

*/