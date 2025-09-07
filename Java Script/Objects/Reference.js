let a = {
    name : "Akshaya",
    age : 21,
};
let b = a;
console.log(a,b);

b.age=90; // changes both a and b value
console.log(a,b);

a ={}
console.log(a,b);// b does not change a will be empty


// const in obj

const c = { //  consider whole obj as the one variable
    name : 'Nexon', 
    brand : 'Tata',
};
console.log(c);

// c = {} gives error but we can change the property

c.name  = "Maruthi"
console.log(c);
