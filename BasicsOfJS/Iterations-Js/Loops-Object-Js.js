const myObject = {
    js : "JavaScript",
    java: "Java",
    py : "Python",
    rb : "Ruby"
}

for (const key in myObject) {
    console.log(`${key} : ${myObject[key]}`);
}

const prog = ["js", "py", "java", "rb"];
for (const progKey in prog) {
    console.log(prog[progKey])
}
