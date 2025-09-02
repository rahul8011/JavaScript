// Object :-> Object in javascript is the collection of key-value pairs. where key is a string and value can be any data type.

// When we declear through Literal at that time singleton not created
// When we declear with Costructor singleton is must created.

// we are always access the value from dot notation but some time key is in the string ("") so for this we are access the value with object name [].
// Ex:->
        let obj = {
            name : "Shivam",
            age : 25,
            "email" : "Robortmaxwilliom@gmail.com"
        }

        console.log(obj["email"]);






let mysym = Symbol("This is my symbol"); // symbol

// creating an Object literal
let myobj = {  
    name : "Rahul Kumar",
    age : 25,
    email : "nowmailrahulkumar@gmail.com",
    ["mysym"] : mysym, // Using symbol as key
    ph_no : 62034824848,
    location : "india",
    isloggedIn : true,
    lastlogginDay :["Monday", "Saturday"]
}
console.log(myobj)
console.log(myobj.name); //Accessing object properties using dot notation
console.log(myobj["name"]); // Accessing object properties using bracket notation
console.log(myobj["email"]); 
console.log(myobj["mysym"]); //Accessing object properties using bracket notation with symbol key
console.log(typeof myobj["mysym"]); // Checking the type of symbol key

myobj.email = "rahulkumar@gmail.com";
//Object.freeze(myobj); // This will make the object immutable, meaning you cannot change its properties.
myobj.email = "rahulsingh98016@gmail.com";
console.log(myobj["email"]);

myobj.greeting =  function() { //Adding the function to the object
    console.log("Hello Javascript User");
}
console.log(myobj.greeting()); // Calling the function to the Object
//console.log(typeof(myobj.greeting()));

myobj.greetingtwo = function(){
    console.log(`Hii javaScript user this is ${this.name}`); // this is string interpolation.
}
console.log(myobj.greetingtwo());

