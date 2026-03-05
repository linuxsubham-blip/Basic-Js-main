const user = {
    username : "Subham",
    price : 199,
    welcome : function(){
        console.log(`${this.username}, welcome to the website`);
        console.log(this)
    }
}

user.welcome();
user.username = "Hitesh Choudhory";
user.welcome();

console.log(this)

function chai(){
    let username = "Hitesh";
    console.log(this.username);
}
chai();

const chaiCode = function(){
    let name = "Subham";
    console.log(`${this.username}, welcome to the website`);
}
chaiCode();

const chaiAurCode = () => {
    let UserName = "Subham";
    console.log(`${UserName}, welcome to the ChaiAurCode website`)
}
chaiAurCode();


const sum = (num1, num2) => (num1 + num2);
let result = sum(1, 8);
console.log(result);

const display = (nameDisplay) => ({username: nameDisplay})
console.log(display("Subham"));
