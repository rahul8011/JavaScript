// Control-flow =>Control flow statements in JavaScript are used to control the order in which code is executed based on conditions or loops. They allow the program to make decisions, repeat actions, or jump to different parts of the code.
// Common Control Flow Statements in JS:
//Type	              Examples
//Conditional	         if, else if, else, switch
//Loops	             for, while, do...while, for...of, for...in
//Jump statements	     break, continue, return

// <, >, <=, >=, ==, ===, !=, !==

let age = 17;

if(age >= 18){
    console.log("You can Drive")
}

console.log("It excute alsways beacuse it is out of scope");

let score1 = 200
if(score1  === "200"){
    console.log("equal");
}
console.log("Both values are different on the basis of dataType");

const score2 = 200;
if(score2 >100){
    const power = "fly";
    console.log(`User Power : ${power}`);
}

//console.log(`User power: ${power}`);


const balance = 1000;
if(balance < 500)
{
    console.log("less than 500");
} else if(balance < 750){
    console.log("less than 750");
} else if(balance < 900){
    console.log("less than 900");
} else if(balance < 999){
    console.log("less than 999");
} else{
    console.log("less than 1200");
}

let userLoggedIn = true
let debitCard = true
let loggedInFromGoogle = false
let loggedInFromEmail = true

if(userLoggedIn && debitCard){
    console.log("Allow to buy course");
}
if(loggedInFromGoogle || loggedInFromEmail)
{
    console.log("User Logged in!");
}