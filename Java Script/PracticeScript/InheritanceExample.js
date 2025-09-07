class Animal {
    constructor(legs, tail) {
        this.legs = legs;
        this.tail = tail;
    }
}

class Human extends Animal {
    constructor(legs, tail, nationality, childLegs) {
        super(legs, tail);  // parent’s legs
        this.legs = childLegs; // child’s legs overrides parent
        this.nationality = nationality;
    }
}
let a= new Animal(6,false);
let h = new Human(2, false, "Indian", 4);
console.log("Parent legs passed to super:",a.legs );
console.log("Child legs (overridden):", h.legs);
console.log("Parent legs passed to super:",a.legs );
