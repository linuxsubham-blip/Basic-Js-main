const marvel  = ["thor", "hulk", 'ironman'];
const dc = ["superman", "aquaman", "batman"];

console.log(typeof marvel)
console.log(typeof dc);

marvel.push(dc);
console.log(marvel)

console.log(marvel[3][2])

const mv = ["thor", "hulk", 'ironman'];
const dc_heros = ["superman", "aquaman", "batman"];

const allHeros = mv.concat(dc_heros);
console.log(allHeros)

const allSuperheros = [...mv, ...dc_heros];
console.log(allSuperheros)

const numArr = [1, 2, 3, [4, 5, 6], 7, [8, 9, [10, 11, 12]]];
const singleArr = numArr.flat(Infinity)
console.log(singleArr)

console.log(Array.isArray("subham"));
console.log(Array.isArray(marvel))
console.log(Array.from("subham"))
console.log(Array.from({name: "Subham"}));

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));

