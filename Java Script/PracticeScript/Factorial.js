let n = 5;

let ans = 1;

// using for 

for(let i = 1;i<n;i++){
    ans = ans*i;
}
console.log(ans);

// using while

let i = 1;
n = 5;
ans = 1 ;
while(i<=n){
    ans*=i
    i++;
}
console.log(ans);
