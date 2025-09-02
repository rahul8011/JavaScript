//+++++++++++++++++++++++++ Function +++++++++++++++++++++++++++

function addTwoNumber(a , b){
  //   console.log(a + b);  // For printing the value only not returning the value
}
//addTwoNumber(3,5);
const result = addTwoNumber(3,5)
//console.log("Result :->",result); // At this time, there is nothing to store in result, so the default value undefined is returned.



function sumTwoNumber(a , b){
    let sum = a + b;
     return sum; 
    // console.log("Rahul Kumar") //Never print this because this is the rule of by default function after return statement nothing will be print. 
}
const sum = sumTwoNumber(3,6);
//console.log("Result :-", sum);

function loginUserMessage(username){
    return `${username} Just logged in`
}
//console.log(loginUserMessage("Rahul"));
//console.log(loginUserMessage());

function loginUsersMessage(name){
    if(name === undefined) // (!name) => Both are same.
    {
        console.log("Please Enter User Name!");
        return
    }
    return `${name} just logged in`
}
//console.log(loginUsersMessage());


function loginUser(username = "sam"){
    if(username === undefined)
    {
        console.log("Please Enter User Name!");
        return
    }
    return `${username} Just Logged in`
}

//console.log(loginUser("Rahul"));
//console.log(loginUser());


function calculateCartPrice(...num1){ //(...num1) => This is the rest operator  rest operator and spread operator both are the same but it's totally depend on the situation and case. 
    return num1
}
//console.log(calculateCartPrice(100,200,300,400,500,600,700,800,900,1000));

// NOw, Pass the Object data type in function

const myObj = {    
    userName : "Rahul",
    price : 199
}
function cart(details){
    console.log(`Username is ${details.username} and price is ${details.price}`);
}
//console.log(myObj);
cart({
    username : "Rahul-Kumar",
    price : 399
})

// Now, Array data type pass in function

const myArry = [100,200,300,400,500,600,700,800,900,1000];

function mynewArray(getarr){
    return getarr[4]
}
console.log(mynewArray(myArry));



