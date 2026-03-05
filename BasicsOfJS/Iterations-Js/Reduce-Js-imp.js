const nums = [1, 2, 3];

const sum = nums.reduce(function(accumulator, currentValue){
    console.log(`acc: ${accumulator} and currentValue is ${currentValue}`);
    return accumulator + currentValue;
}, 0)
console.log(sum)

const myTotal = nums.reduce((acc, curr) => acc + curr,0);
console.log(myTotal)

const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

const priceToPay = shoppingCart.reduce((acc, item) => acc + item.price, 0)

console.log(priceToPay);