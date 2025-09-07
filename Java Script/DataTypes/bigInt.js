// BIG INT : above 2^53-1 = 9,007,199,254,740,991

console.log(9007199254740991+1); // correct 
console.log(9007199254740991+2); // wrong
console.log(9007199254740991+3); // correct

/*for even number gives correct answer and for odd it's wrong answer
To avoid it at last use n
*/

let limit = 9007199254740991n;

console.log(limit+1n);  
console.log(limit+2n); 
console.log(limit+3n); 





