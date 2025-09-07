let vegies = new Array();
vegies = ['Carrot','beetroot',true,90,undefined,null,{name : 'Akshaya',age :12},function add(a,b){return a+b}];
console.log(vegies)

// accessing particular element

console.log(vegies[0])
console.log(vegies[6])
console.log(vegies[6].name)
console.log(vegies[7])
console.log(vegies[7](1,2))

// addingg element - last

let arr = new Array('Akshaya',21);

arr.push(90)

console.log(arr);

// addingg element - first

arr.unshift("Nallasamy")
console.log(arr);

// accessing all elements - normal method

for(let i =0 ;i<=3;i++){
    console.log(arr[i])
}

// accessing all elements - of key word

for(array of arr){
    console.log(array)
}

// accessing all elements - in key word

for(array in arr){
    console.log(arr[array])
}

//  Remove from last 

console.log(arr.pop())

// Remove from first

console.log(arr.shift())

// Array size

console.log(arr.length)



