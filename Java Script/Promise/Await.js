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
async function BuyProduct(){
    /* let result = await waitInQueue();
    console.log(result); - works only for true */ 
    try{
        let result = await waitInQueue();
        console.log(result);
    }
    catch(error){
        console.log("Product not available");
    }
}
BuyProduct();