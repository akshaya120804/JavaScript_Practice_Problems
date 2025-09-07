// Comparison Operations in JavaScript

let a = 10;
let b = "10";
let c = 20;

console.log("a =", a, "b =", b, "c =", c);
console.log("--------------------------------");

// Equality (==) -> checks only value, not type
console.log("a == b:", a == b);   // true (10 == "10")

// Strict Equality (===) -> checks value + type
console.log("a === b:", a === b); // false (number != string)

// Not Equal (!=) -> checks only value
console.log("a != b:", a != b);   // false

// Strict Not Equal (!==) -> checks value + type
console.log("a !== b:", a !== b); // true

// Greater than (>)
console.log("a > c:", a > c);     // false

// Less than (<)
console.log("a < c:", a < c);     // true

// Greater than or Equal to (>=)
console.log("a >= c:", a >= c);   // false

// Less than or Equal to (<=)
console.log("a <= c:", a <= c);   // true

// Comparing different types
console.log('"5" < 10:', "5" < 10);   // true (string converted to number)
console.log('"abc" > 10:', "abc" > 10); // false (string to number is NaN)


// String Comparison

let y = "kala"
let z = "priya"
console.log(y>z) // false becoz it checks using unicode value

let y1 = "Kala"
let z1 = "priya"
console.log(y1<z1) // false becoz Lower case has greater unicode value

let y2 = "kala"
let z2 = "Kalaa"
console.log(y2>z2) // true becoz it has more leters

// boolean comparison 

let a1 = false
let b1 = 1;
console.log(a1>b1) // converts boolean to Number abd then checks

// null Comparison

console.log(null>0); // false
console.log(null<=0); // true becoz null is converted to Number
console.log(null<0); // false
console.log(null==0); // false becoz it is written as when it is checked with equality it should return false

// Undefined Comparision

console.log(undefined>0); // false
console.log(undefined<=0); // false becoz undefined is converted to NaN
console.log(undefined<0); // false 
console.log(undefined==0); // false