let isAdult = false;
let age = 18;

// if statement

if(age>18){
    isAdult = true;
}
console.log(isAdult);

// if - else Statement 

if(age>18){
    isAdult = true;
}
else{
    isAdult = false; 
}
console.log(isAdult);

// else if statement

let person ;
if(age >18){
    person = 'Adult'
}
else if(age>12){
    person = 'Teenager'
}
else if(age>8 ){
    person = 'Big Chilg'
}
else{
    person='Child'
}
console.log(person)