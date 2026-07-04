let score ="33sdc" //"33"
 
console.log(typeof(score))
let valueInNumber = Number(score)
console.log(typeof(valueInNumber))
console.log(valueInNumber)


// "33" => 33
//"332wd" => NaN type is number 
//true => 1 ,false=>0

let isLogin = "ruchit"//1

let booleanIsLogin = Boolean(isLogin)
console.log(booleanIsLogin) //value for 1 is true 
console.log(typeof(booleanIsLogin)) 

//"" value is false
// "ruchit" is true 
let someNumber = 23
let stringNumber = String(someNumber)
console.log(stringNumber)
console.log(typeof(stringNumber))

// ************* Operations *************//

let value = 33
let negValue = -value
console.log(negValue)
console.log(2+2); 
console.log(2-2);
console.log(2*2);
console.log(2**2);
console.log(2/3);
console.log(2%3);

let str1 = "hello"
let str2 = "ruchit"
let str3 = str1 + str2 
console.log(str3) // string concatenate 

console.log("1"+2+2);//if string first treated all as string 
console.log(1+2+"2");

console.log(+true) //value 1
console.log(+"") //value 0
// prefix and postfix 
let x = 3;
const y = x++;

console.log(`x:${x}, y:${y}`);
// Expected output: "x:4, y:3"

let a = 3;
const b = ++a;

console.log(`a:${a}, b:${b}`);
// Expected output: "a:4, b:4"

let num1 , num2 , num3 
num1 = num2 = num3 =2 + 2

let gameCounter = 100 
gameCounter ++; 
console.log(gameCounter)



//***************  Comparsion ***************//

console.log(2>1)
console.log(2>=1)
console.log(2<1)
console.log(2<=1)
console.log(2==1)
console.log(2!=1)


console.log("2">1);
console.log("02">1);

console.log(null>0);//false
console.log(null==0);//false
console.log(null>=0);//true comparsion convert null to a num treating it as 0 Thats why 1 is false and 3 is true 


console.log(undefined == 0)//false
console.log(undefined > 0)//false
console.log(undefined < 0)//false
// === this is called strict check 
console.log("2"===2)