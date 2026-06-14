//higher order fucntion : those fucntions which has  the function as a parameter and/or returns function
//res=(A * B) / (C+D)
let calculatecomplex = (A,B,C,D, multiplyFunc, sumFunc)=>{
    return multiplyFunc(A,B) / sumFunc(C,D)

}
let resultcomplex=calculatecomplex(
    23,45,12,56,
    (a,b)=>{
        console.log("multiply result:", a*b)
        return a*b
    },
    (c,d)=> c + d,
)
console.log("complex calculation result:", resultcomplex)

