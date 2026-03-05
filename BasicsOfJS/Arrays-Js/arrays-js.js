const myArr = [0, 1, 2, "Subham", true]
console.log(myArr)

const myHeros  = ["ShaktiMan", "Naagraj"]
const myArr2 = new Array(1, 2, 3)
console.log(myArr2)

let arr = [1, 2, 0, 5, 7]
arr.push(3)
console.log(arr)
arr.pop()
console.log(arr)
arr.unshift(4)
console.log(arr)
arr.shift()
console.log(arr)
console.log(arr.includes(4))
console.log(arr.indexOf(2))
 let newarr = arr.join()
console.log(newarr)

console.log("A", arr)
let ArrSl = arr.slice(1,3)
console.log(ArrSl)
console.log("B", arr)
let ArrSp = arr.splice(1, 3)
console.log(ArrSp)
console.log("C", arr)

