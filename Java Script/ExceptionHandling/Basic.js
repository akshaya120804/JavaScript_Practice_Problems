let a = undefined
try{
    console.log(a.name)
}
catch(error){
    throw new Error("New Error");
    //console.log('Error Has Occured');
} 

// Here try alone is excecuted

let a1 = new Array();
try{
    console.log(a1[3]);
}
catch(error){
    console.log(error);
}
