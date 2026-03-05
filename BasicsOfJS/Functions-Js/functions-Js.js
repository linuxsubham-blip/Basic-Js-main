function myName(){
    console.log("Subham Kundu");
}
myName();

let val1 = 20;
let val2 = 30;

function addNums(num1, num2){
    return num1 + num2;
}

console.log(addNums(val1, val2));
console.log(addNums(29, 31));

function LoginConfirm(username = "Hitesh"){
    if(!username){
        console.log("Username is required");
        return;
    }
    return `${username} just logged in!`;

}

console.log(LoginConfirm())
console.log(LoginConfirm("Subham"))

function CartPrice (...prices){
    return prices;
}

console.log(CartPrice(100, 400, 300, 200))

const uName = {
    username : "Hitesh",
    price : 99
}

function handleObject(object){
    console.log(`Username is ${object.username} and price of the course is ${object.price}`);

}

handleObject(uName)
handleObject({
    username : "SubhamKundu",
    price: 1999
})

const arr = [200, 300, 400, 500];
function returnSecondValue(getArr){
    return getArr[1];
}

console.log(returnSecondValue(arr));
