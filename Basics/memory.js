//Stack for primitive datatype , Heap for non-primitive datatype
// Stack 
let name = "ruchit"
let anotherName = name // not orignal name is given a copy is passed 
anotherName = "ram"
console.log(name)
console.log(anotherName)

//heap
userOne = {
    name : "rajesh",
    account: "ok@sbi"
}
let userTwo = userOne ; //given original reference
userTwo.name  = "suresh"
console.log(userOne.name)
console.log(userTwo.name)
