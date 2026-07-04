const name = "ruchit"
const age = 21

console.log(name + age + "value"); // outdated
console.log(`Hello my name is ${name} and my age is ${age}`) //string interpolation modern way to write string 

const gameName = new String('ruchit-rv')
console.log(gameName[0]);
console.log(gameName.__proto__);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(4));
console.log(gameName.indexOf('t'));


const newString = gameName.substring(0,4)
console.log(newString);

const anotherString = gameName.slice(-8,4)
console.log(anotherString)


const name = "       ruchit      "
console.log(name)
console.log(name.trim())