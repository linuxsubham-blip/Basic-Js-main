const arr = [1, 2, 3, 4, 5]
for (const number of arr) {
    console.log(number)
}

const greetings = "Hello World!";
for (const greeting of greetings) {
    console.log(greeting)
}

const map = new Map();
map.set('IN', "India");
map.set('USA', "United States of America");
map.set('Fr', "France");
map.set('IN', "India");

for (const [key, value] of map) {
    console.log(key, ":-", value);
}

console.log(map)

console.log(map.get('IN'))

