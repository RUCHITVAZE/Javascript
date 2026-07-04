const score = 400
console.log(score)
const balance = new Number(100)
console.log(balance);

console.log(balance.toString().length);
console.log(balance.toFixed(2));
const anothernum = 23.27
console.log(anothernum.toPrecision(3)) // return a string

const hundred = 100000000000
console.log(hundred.toLocaleString('en-IN'));

// ******************** MATHS ******************** //

console.log(Math);
console.log(Math.abs(-5));
console.log(Math.round(4.3));
console.log(Math.ceil(4.2));
console.log(Math.floor(4.9));

// Math.random give value btw 0 and 1 
console.log((Math.floor(Math.random()*10) +1));
const min =10
const max =20
console.log(Math.floor(Math.random() * (max - min + 1)) + min)