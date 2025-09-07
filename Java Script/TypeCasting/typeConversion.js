
// Implicit type conversion - converts by itself

console.log('12'-'2')
console.log('12'*'2')
console.log('12'/'2')
console.log('12'+'2') // here concatination occurs addtion does not happen

// Explicit type conversion - manual change


// Number to String

let age = 23
console.log(typeof age);

age=String(age)
console.log(typeof age);

// Boolean to String

let isprime = true
console.log(typeof isprime);

isprime=String(isprime)
console.log(typeof isprime);

// String to Number

let age1 = '23'
console.log(typeof age1);    

age1=Number(age1)
console.log(typeof age1);
console.log(age1+2);

let age2 = 'true'
console.log(typeof age2);

age2=Number(age2)
console.log(typeof age2);
console.log(age2+2); // Output will be NaN  

let emp = null
console.log(typeof emp); // Object

emp=Number(emp)
console.log(typeof emp);
console.log(emp); 

let emp1 = undefined
console.log(typeof emp1); // undefined

emp1=Number(emp1)
console.log(typeof emp1);
console.log(emp1); // Output will be NaN 

// Boolean to Number

let age3 = false
console.log(typeof age3);

age3=Number(age3)
console.log(typeof age3);
console.log(age3+2); 

// Number to Boolean

let x = 1
console.log(typeof x);

x=Boolean(x)
console.log(typeof x);
console.log(x); 

let x1 = 0
console.log(typeof x1);

x1=Boolean(x1)
console.log(typeof x1);
console.log(x1); 

// Boolean to String 

let x3 = 'true'
console.log(typeof x3);

x3=Boolean(x3)
console.log(typeof x3);
console.log(x3); // Output will be true

let x4 = 'false'
console.log(typeof x4);

x4=Boolean(x4)
console.log(typeof x4);
console.log(x4); // Output will be true

let x5 = ''
console.log(typeof x5);

x5=Boolean(x5)
console.log(typeof x5);
console.log(x5); // Output will be false

let x6 = '0'
console.log(typeof x6);

x6=Boolean(x6)
console.log(typeof x6);
console.log(x6); // Output will be true

let x7 = ' '
console.log(typeof x7);

x7=Boolean(x7)
console.log(typeof x7);
console.log(x7);  // Output will be newline