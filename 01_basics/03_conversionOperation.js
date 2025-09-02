let score = "99";

console.log(typeof score);

let valueInNumber =  Number(score);
console.log(typeof valueInNumber); // Number

let run = "55abc";
console.log(typeof run);

let runInNumber = Number(run);
console.log(typeof runInNumber);
console.log(runInNumber);

let length = null;
let lengthInNumber = Number(length);
console.log(typeof lengthInNumber);

let name = undefined;
let nameInNumber = Number(name);
console.log(typeof nameInNumber);

console.table([score,valueInNumber,run,runInNumber,lengthInNumber,nameInNumber]);

let loggedIn = 1;

let isloggedinBoolean = Boolean(loggedIn);
console.log(typeof isloggedinBoolean);

let login = "";
let isloginIn= Boolean(login);
console.log(typeof isloginIn);

let logging = "Rahul";
let islogging = Boolean(logging);
console.log(typeof islogging);

console.table([isloggedinBoolean,isloginIn,islogging]);

// 1 => true
// 0 => false
// "" => false
// "Rahul" => true 

let someNumber = 123;
let somestring = String (someNumber);
console.log(typeof somestring);
console.log(someNumber);