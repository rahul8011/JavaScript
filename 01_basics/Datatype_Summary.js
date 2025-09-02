// Primitive data types in javascript
// 1. String
// 2. Number
// 3. BigInt
// 4. Boolean
// 5. Undefined
// 6. Null
// 7. Symbol

    //const id = symbol('123');
    //const anotherid = symbol('123');
    //console.log(id === anotherid); // false, because symbol are unique and immutable)
    

    //const bigNumber = 123456789123456789n; // bigInt we are using 'n' at the end of the number to indicate that it is a BigInt type.

// Reference data type in javascript (non-priitive data types)
// 1. Object
// 2. Array
// 3. Function

// => Data type of non-primitive data types are always object in javascript.

// let heros = ['Iron Man', 'Spider Man', 'Thor'];

// let myObj = {
   // name : "Rahul",
   //  age : 24,
   // email : "nowmailrahulkumar@gmail.com"
// }

// let myfunction = function(){
   // console.log("Hello World");
// }





// +++++++++++++++++++++++++++++++++++++++++++++++++++++++


// Stack (primitive data types), Heap (non-primitive data types)

 let email = "rahulsingh9801@gmail.com";
 let another_email = email;
 another_email = "nowmailrahulkumar@gmail.com";

 console.log(email);
  console.log(another_email);

  let userOne = {
    email : "nowmailrahulkumar@gmail.com",
    upi : "user@hdfcbank"
  }

  let userTwo = userOne;

  userTwo.email = "rahulsingh9801@gmail.com";

  console.log(userOne.email);
  console.log(userTwo.email);