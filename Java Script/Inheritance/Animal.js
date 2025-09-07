class Animal{
    legs;
    tail;
    constructor(legs,tail){
        this.legs = legs;
        this.tail = tail;
    }
    display(){
        console.log(this.legs);
        console.log(this.tail);
    }
}
class Human extends Animal{
    nationality;
    legs;
    constructor(legs,tail,nationality,legs){
        super(legs,tail);
        this.nationality = nationality
        this.legs=legs
    }
    display(){
        console.log(this.legs);
        console.log(this.tail);
        console.log(this.nationality);
    }
}

let animal = new Animal(2,false);
animal.display();

let akshaya = new Human();
console.log(akshaya);

let achu = new Human(2,false,'Indian',4);
console.log(achu);