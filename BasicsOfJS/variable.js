// Code readability matters the most in a program

const accountId = 144553
let accountEmail = "subham@gmail.com" // 'let' is mostly used nowadays in the  programs
var accountPassword = "12345" // 'var' is mostly avoid nowadays in the programs
accountCity = "Jaipur"
let accountState;

console.log(accountId)
console.log(accountEmail)
console.log(accountPassword)

// accountId = 2  const variable's value cannot be changed later in the program after initialization.
// console.log(accountId)

accountEmail = "s@kundu.com"
console.log(accountEmail)

accountCity = "New Delhi"
console.log(accountCity)

console.table([accountId, accountEmail, accountCity]) //Displays values in a tabular form.

let tempName = "Subham-LET"
{
    let tempName = "Subham-let-changed"
    console.log(tempName)
}

var TempName = "Subham-VAR"
{
    var TempName = "Subham-var-changed"
    console.log(TempName)
}

console.log(`OutSide of the scope of let => ${tempName}`)
console.log(`OutSide of the scope of the var => ${TempName}`)

console.log(typeof accountState)
console.log(typeof accountEmail)
console.log(typeof accountPassword)
console.log(typeof accountId)


