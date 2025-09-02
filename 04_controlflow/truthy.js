let userEmail = "nowmailrahulkumar@gmail.com";
if(userEmail)
{
    console.log("Got user email");
}
else{
    console.log("Don't have user email");
}

// FALSY VALUES ARE :-
// false,0,-0,BigInt 0n, null, undefined,NaN

//TRUTHY VALUES ARE :-
// "0", 'false'," ",[],{},function(){}

const emptyObj = {}
if(Object.keys(emptyObj).length === 0){
    console.log("Object is empty");
}

//  Nullish Coalescing Operator (??) :-> ?? is a logical operator that checks for null and undefined.
//If the value on the left side is null or undefined, it returns the value on the right side.
//Otherwise, it returns the value on the left side.

let name = null;
let defaultName = "Guest";

let finalName = name ?? defaultName;
console.log(finalName);

let num1 = 5;
let num2 = 10;

let num3 = num1 ?? num2;
console.log(num3);