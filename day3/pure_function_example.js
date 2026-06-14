//pure function : those function which donot  have side effects that means externnal variable doesnot effect the resut of the function
const PI  = 3.14
//pure function
let calculate= (x,y)=>{
    console.log("sum of x and y:", x+y)
}

//impure function
let calculateAreaofcircle=(radius)=>{
    console.log("area of circle is :", PI* radius * radius)

}
calculate(23,67)
calculateAreaofcircle(30)