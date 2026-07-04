"use strict"; //treat all js  code as newer version not needed its advanced now treats all as same 
//alert(3+3) // we are using nodejs not browser

// premitive Datatypes this are call by value datatypes 
let name ="ruchit" //string can use '' or"" or``
let age = 21 // int //Bigint used for very large scintific value 
let male = true // boolean
let userchoice; // Undefined value not assigned let  
let currentpremieruser = null // null is standalone value type is object lol 
let id = Symbol("123")// symbol for finding uniqueness in react and js 
let anotherid = Symbol("123")
console.log(id == anotherid)
console.log(typeof name); 
console.log(typeof age); 
console.log(typeof male); 
console.log(typeof userchoice); 
console.log(typeof currentpremieruser); 



// Array ,Object ,Function

const myFunction = function(){
    console.log("hello world")
}


const heros = ["ruchit","ajit","ram"]; //array 

let obj = {
    name : "ruchit",
    age:22
}// obj

