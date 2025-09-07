let user = {
    name : "Akshaya",
    age : 21,
}

console.log('age' in user);
console.log('agee' in user);

// print key

for(key in user){
    console.log(key)
}

// print value

for(key in user){
    console.log(user[key])
}

// print key - value

for(key in user){
    console.log(key +" - "+user[key])
}
