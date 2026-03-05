const mySym = Symbol("keyMap");

const user = {
    name : "Subham",
    "full name" : "Subham Kundu",
    [mySym] : "keys",
    age : 21,
    location: "kolkata",
    email : "subham@kundu.com",
    isLoggedIn : true,
    lastLoginDays : ["monday", "sunday"]
}

console.log(typeof user)
console.log(user.name)
console.log(user.age)
console.log(user.lastLoginDays)

user.greetings = function(){
    console.log(`Welcome, ${user.name}`)
}
console.log(user.greetings())
Object.freeze(user); //nothing can be changed from this line onwards to this 'user' object.
console.log(user)

