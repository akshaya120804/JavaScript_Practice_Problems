isAvailable = false;
function waitInQueue(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(isAvailable){
                resolve("Buy One product");
            }
            else{
                reject("Product is not in stock")
            }
        },1000);
    });
}
function buyProduct(){
    waitInQueue().then((message)=>{
        console.log(message);
    })
    .catch((error)=>{
        console.log(error);
    })
    .finally(()=>{
        console.log('Go home')
    })
}

buyProduct();
console.log("Waiting time");