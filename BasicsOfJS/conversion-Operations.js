/* *************** Conversions ***************/

// let score = "hitesh"  // variable score is storing a string value.
// console.log(typeof score)

let score = "33" // variable 'score' is storing a String value, but it can be converted it Number datatype.
console.log(typeof score)

let newScore = Number(score)
console.log(typeof newScore)

/* "33" can be coverted into 33 [Number datatype]
*  "33abc" converts into NaN [Not a Number]
* true => 1
* false => 0
* */

let isLoggedIn = "Subham"
console.log(typeof isLoggedIn)
console.log(isLoggedIn)

let booleanLoggedIn = Boolean(isLoggedIn)
console.log(typeof booleanLoggedIn)
console.log(booleanLoggedIn)

/*
*  1 => true
*  0 => false
*  "Subham" => 1 => true
*  "" => 0 => false # "" => Empty String
*/

let num = 12

let stringNum = String(num)
console.log(stringNum)
console.log(typeof stringNum)

/* ******************* Operations ***************** */

let value = 10
console.log(value)

let invertNum = -value // makes the value negative
console.log(invertNum)

console.log(2+2); // Addition
console.log(2-2); // Subtraction
console.log(2*2); // Multiplication
console.log(2**3); // Power
console.log(2/3); // Division
console.log(2%3); //Modulus

let str1 = "Subham";
let str2 = " Kundu";
let str3 = str1 + str2;
console.log(str3)

console.log(1 + "2")
console.log("2" + 1)
console.log("1" + 2 + 3)
console.log(2 + 3 + "6")

console.log((3+4) * 2)

console.log(+true)
console.log(+false)

let num1 = num2 = num3 = 2 + 2; //Not recommended

let counter = 100;
++counter;
console.log(counter)
counter++;
console.log(counter)

