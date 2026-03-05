for (let i =0; i <= 10; i++){
    console.log(i)
}

for (let index = 0; index <= 10; index++)
{
    const element = index;
    if(element === 5){
        console.log(element + " has been skipped")
        continue;
    }
    console.log(element)
}

for (let i = 0; i <= 10; i++)
{
    const element = i;
    if(element === 5){
        console.log("Broke the loop");
        break;
    }
    console.log(element)
}

for (let i = 0; i <= 5; i++){
    console.log("Outer loop");
    for (let j = 0; j <= 5; j++){
        console.log(`${i} -> ${j}`)
    }
}

let arr = ["Superman", "Hulk", "thor"];
for (let i =0; i < arr.length; i++ ){
    console.log(arr[i])
}

