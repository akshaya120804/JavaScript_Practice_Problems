let set = new Set();
set.add('Akshaya')
.add(21)

// Accesing elements

console.log(set);

//accessing elemnet  using for

for(key of set){
    console.log(key)
}
// delete element

set.delete(21);
console.log(set);

console.log(set.has(1));

// size

console.log(set.size)

// delete all element

set.clear();
console.log(set);