/* 
7 + 11 = 18
+ is a operator
7,11 is a operands
*/

// unary operator -

let x = 1;
x=-x;
console.log(x); // Output will be -1

let x1 =-1;
x1=+x1;
console.log(x); // Output will be -1

// unary operator +

let y = '12', z='6';
let add = +y + +z; // converts string to number
console.log(add);


// binary operator : +,-,*,/,%,**

let a = 12 , b = 6;
let sum = a+b;
console.log(sum)
let sub = a-b;
console.log(sub)
let mul = a*b;
console.log(mul)
let div = a/b;
console.log(div)
let mod = a%b; // gives rem
console.log(mod)
let pow = a**b
console.log(pow)

// String Concatination

let c = "Hi";
let d = "Hello";

let com = c+d
console.log(com)


// Assignemnt Operation 

let m=n=o=12
console.log(m,n,o)

// Mofify in place - all binary operation can be done

m+=9
n-=9
o*=9
console.log(m,n,o)

//Increment Operation

let p = 9
console.log(++p)  // preIncrement
console.log(p++) // postIncrement

//Decreament Operation

let p1 = 9
console.log(++p1)  // preDecrement
console.log(p1++) // postDecrement

// conditional opertaor 

let age = 18
let person = (age>18)?'Adult':'Child';
console.log(person);

let person1 = (age>18)?'Adult':(age>12)?'Teenagers':'Child';
console.log(person);

let age1 =null
let cur = age1 ?? 19
console.log(cur); // if value is present in the age the age will be printed 
