/* OBJECT 

let user ={
    name : "AKshaya",
    age : 23
    dislay : function(){
    
    }
};

*/

class User {
    //name = "AKshaya"
    //age = 23
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
    
    display(){
        console.log('Name : ',this.name)
        console.log('age : ',this.age)
        return true;
    }
}

let akshaya = new User('Akshaya',21);
console.log(akshaya);
console.log(typeof akshaya);
console.log(akshaya.age);
akshaya.display();
console.log(akshaya.display());