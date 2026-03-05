const isUserLoggedIn= true

if (isUserLoggedIn){
    console.log("User is logged In already");
}
else{
    console.log("User haven't logged in already");
}

const temperature = 41;

if (temperature === 40){
    console.log("Temperature is 40");
}
else{
    console.log(`Temperature is ${temperature}`);
}

const score = 200;

if (score < 100){
    console.log("score is lower than 100");
}
else{
    console.log("score is higher than 100");
}

const balance = 1000;

if(balance > 500) console.log("balance is higher than 500");

if(balance <= 500){
    console.log("Balance is 500")
}
else if(balance <= 750){
    console.log("Balance is 750");
}
else if(balance <= 1000){
    console.log("Balance is 1000");
}
else{
    console.log("Balance is 1200");
}

const user = true;
const debitCard = true;
const loggedInGoogle = false;
const loggedInEmail = true;

if(user && debitCard){
    console.log("User have debitCard ")
    if (loggedInGoogle || loggedInEmail){
        console.log("User logged in!")
    }
}else
{
    console.log("User entrance declined!")
}
