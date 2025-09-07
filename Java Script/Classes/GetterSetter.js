class User {
    #name ;
    #age
    constructor(name,age){
        this.#name = name;
        this.#age = age;
    }
    
    display(){
        console.log('Name : ',this.#name)
        console.log('age : ',this.#age)
        return true;
    }
    get name(){
        return "Name :"+this.#name
    }
    set name(name){
        //this.name = name
        // Check whether set method sets the value
        if(name == "Akshaya Nallasamy"){
            this.#name = "Akshaya"
        }
        else{
            this.#name = name ;
        }
    }
    get age(){
        return 'Age :'+this.#age
    }
    set age(age){
        this.#age = age
    }
}

let akshaya = new User('Tharun',21);
akshaya.name= 'Akshaya Nallasamy'
akshaya.age = 18
console.log(akshaya.name); // gives undefined without get method
console.log(akshaya.age);

