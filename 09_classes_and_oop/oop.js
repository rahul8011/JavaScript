//Object Literal

const user ={
    userName : "Rahul Kumar",
    loginCount : 10,
    signedIn : true,
    
    getUserDetails : function(){
        //console.log("Got user details from Database!");
        // console.log(`Username: ${this.userName}`);
        console.log(this);
    }
}
// console.log(user.userName);
// console.log(user.getUserDetails());\
// console.log(this);

function myUser(userName, loginCount,isLoggedIn ){
    this.userName = userName;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn;

    // we can also write the method 
    this.greeting = function(){
        console.log(`welcome ${this.userName}`);
    }

    return this //:-> By default return 
}

const userOne = new myUser("Rahul", 12, true)
const userTwo = new myUser("Chai aur Code", 10,false);
console.log(userOne);
console.log(userTwo)

// STEPS :-
// -> new keyword always create a new object that is called instance 
// -> constructor function called due to new Keyword
// -> all the argument inject in "this" keyword
// -> And at the end we got it into the function.

