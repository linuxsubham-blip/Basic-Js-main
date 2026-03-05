let myDates = new Date();
console.log(myDates);

console.log(myDates.toString())
console.log(myDates.toDateString())
console.log(myDates.toLocaleString())
console.log(typeof myDates);

let myown = new Date(2026, 1, 4);
console.log(myown);
let newDate = new Date(2026, 1, 4, 7, 49)
console.log(newDate);
console.log(newDate.toString())

let standardDate = new Date("04-02-2026")
console.log(standardDate)

let mytimestamp = Date.now();
console.log(mytimestamp);
console.log(myDates.getTime())

console.log(Math.floor(Date.now()/1000));

let day = new Date();
console.log(day.getDay())
console.log(day.getMonth())
 day.toLocaleString('default', {
     weekday: 'long',
 })
console.log(day.toLocaleDateString())
