// creating singleton object

let singleObject = null;

function getsingleton(){
    if(! singleObject)
        singleObject = {
        name : "Rahul - Kumar",
        age : 25,
        email : "nowmailrahulkumar@gmail.com",
        message : "Main ek SingleTon Object hu !"
    };
    return singleObject;
}

const obj1 = getsingleton();
const obj2 = getsingleton();

console.log(obj1 === obj2)




//const tinderUser = new Object ()

const tinderUser = {}

tinderUser.id = "123abc",
tinderUser.name = "Rahul",
tinderUser.isLoggedIn = false

console.log(tinderUser);

const regularUser = {
    email : "nowmailrahulkumar@gmail.com",
    fullname : {
        userfullname : {
          firstname : "Rahul",
          lastname : "Kumar"
        }
    }
}

// console.log(regularUser.email);
// console.log(regularUser.fullname);
// console.log(regularUser.fullname.userfullname);
// console.log(regularUser.fullname.userfullname.firstname);


console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser)); 

console.log(tinderUser.hasOwnProperty('isLoggedIn')); // By the help of this property we can know the element is present or not.
                                                        // this property give us boolean value only.