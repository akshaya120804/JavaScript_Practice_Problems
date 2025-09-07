let map = new Map();

map.set("ch1",'Akshaya')
.set(2,'Tharun')
.set(3,'Anitha');

//accessing elemnet 

console.log(map)

//accessing keys using for

for(key of map.keys()){
    console.log(key)
}

//accessing values  using for

for(key of map.values()){
    console.log(key)
}

//accessing elemnet  using for

for(key of map){
    console.log(key)
}

console.log(map)

//accessing particular elemnet 

console.log(map.get(1))

// Contains 

console.log(map.has(2))

// size

console.log(map.size)


//delete particular element 

map.delete(2)
console.log(map)

// delete all element

map.clear();
console.log(map);