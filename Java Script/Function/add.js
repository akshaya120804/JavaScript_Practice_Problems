let a = 3,b=4;

// func declaration

function add(var1,var2){
    console.log(var1+var2);
}

// func calling

add(a,b);
add(2,3);
add(4) 

// Default Parameter

function mul(var1,var2=30){
    console.log(var1+var2);
}
mul(a,b);
mul(2,3);
mul(4) // gives output if function mul(var1=90,var2) this gives NaN