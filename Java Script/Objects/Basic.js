// Object Declaration - without class we can create an object

let x = {}
console.log(typeof x);

// object properties

let EngineOption = "Petrol"
let car = {
    name : 'Nexon', // value should be proper value
    brand : 'Tata', // key can be anything even key words can also be used
    DriveTrain : EngineOption+",Diesel,ev",
    price : 150000,
    for : "Driving", // key can be anything even key words can also be used
    "Car colour":"White", // key can use spaces also but it should be in string format
    onRoadPrice(price){   // Func can also be a property
        return this.price+2;
    }
};

console.log(car); // prints all property with key and value

// accesing particular property - identifier

console.log(car.price);  // prints value
console.log(car.DriveTrain);
console.log(car.for)

// accessing func

console.log(car.onRoadPrice(90)) // since this is used price will be taken for operation and is this is not given then parameter will be used

// accesing particular property - string

console.log(car["Car colour"]) // accessing a string key

// DELETE PROPERTY 

delete car.for;
console.log(car);

// ADD PROPERTY 

car['ModelYear']=2024;
console.log(car);

// UPDATE PROPERTY

car['price']=160000;
console.log(car);

car.price = 170000;
console.log(car);
