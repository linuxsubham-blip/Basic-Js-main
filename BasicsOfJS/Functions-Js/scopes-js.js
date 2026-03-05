var c = 30;
let a = 100; // global
if(true){
    let a = 10;
    const b = 20; //local
    console.log("Inner scope a : " , a);
}
console.log("Outer scope a : ", a)
// console.log(b);  // 'b' is not available in the scope

