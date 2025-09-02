const user = {
    username : "Rahul",
    price : 999,

    welcomeMessage : function(){
      // console.log(`${this.username}, welcome to website`); // here  "this" keyword point to the current context.
// username: "Rahul" already object ke andar likha hai.
// welcomeMessage bhi usi object ke andar hai.
// Jab tum user.welcomeMessage() call karte ho, this keyword usi user object ko point karta hai.
// To this.username = user.username = "Rahul"

     //  console.log(this); // Gives the current value  of this code.
    }
}

user.welcomeMessage()
user.username = "Shivam" // here, i have to change the value of username.
user.welcomeMessage(); 

//console.log(this); // only gives object.

function chai(){
    let username = "Rahul" 
   // console.log(this.username); // here "this pont the gloabal object and username property is not available in global object that's why it gives undefined.
}
chai();

const chay = function(){
    let usernames = "Rahul"
   // console.log(this.usernames);// here "this pont the gloabal object and username property is not available in global object that's why it gives undefined.
}
chay();



const arrow = () =>{
    let username = "Rahul"
    //console.log(this);

// Arrow function apna this nahi banata — wo bahar wale scope ka this use karta hai.
// To avoid karo jab tumhe object ka this chahiye.
}

//++++++++++++++++++++++ ARROW FUNCTION ++++++++++++++++++++++++++
const addTwo = (num1,num2) =>{ // explicitly return method. Because here we write return keyword.
    return num1 + num2;
}
console.log(addTwo(3,4));

const addTwonum = (num1,num2) => num1 + num2 // Implicitly return method. Because here no need to write return keyword.
console.log(addTwonum(5,4));

const addnum = (num1,num2) => (num1 + num2)
console.log(addnum(5,5));

const obj = (num1 , num2) => {username : "Rahul"} // This is not the good way to declear the object in arrow function without parenthesis.
console.log(obj(3,4));

const obj2 = (num1,num2) => ({username : "Rahul"}) // This is the good way to declear the object in arrow function with parenthesis.
console.log(obj2(8,8));