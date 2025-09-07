let n = 10;

// Break

for(let i = 1;i<n;i++){
    if(i==3){
        break;
    }
    console.log(i); // 1 2 will be printed

}

// Continue

for(let i = 1;i<n;i++){
    if(i==3){
        continue;
    }
    console.log(i); // except 3 others will be printed

}

