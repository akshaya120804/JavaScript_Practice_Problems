let mat = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
]

// Accessing single array element

console.log(mat[2][2]);

// accessing all element 

for(let i =0 ;i<mat.length;i++){
    for(let j = 0;j<mat[i].length;j++){
        console.log(mat[i][j]);
    }
}