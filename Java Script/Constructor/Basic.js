let a = {
    name : "Appa"
}
function User(a){
    this.name = a;
    this.age =function(){
        return 21
    }
}

let akshaya = new User("Akshaya")
let tharun = new User('Tharun');
console.log(tharun,akshaya)
console.log(tharun.age())
