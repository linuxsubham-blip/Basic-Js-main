const Name = "Subham";
const repoCount = 50;

console.log(`Hello, my name is ${Name} and my repo count is ${repoCount}`);

const newName = new String('Subham-Kundu');
console.log(newName[0]);
console.log(newName[7]);
console.log(newName)
console.log(newName.toUpperCase())
console.log(newName.length)

console.log(newName.charAt(3))
console.log(newName.indexOf('u'))

const newstring = newName.substring(0, 5);
console.log(newstring);
console.log(newName)
const newerString = newName.slice(0, 5)
console.log(newerString);
console.log(newName)

const spaceName = "  Subham  "
const trimString = spaceName.trim();
console.log(trimString);

const url = "https://subham.com/subham%20kundu";
console.log(url.replace('%20', '-'));
console.log(url.includes('sundar'));
console.log(newName.split('-'));