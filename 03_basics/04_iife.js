// Immediately Invoked Function Expression 
//"IIFE (Immediately Invoked Function Expression) is a function that gets executed immediately after it is defined, without needing to be called separately.
//Your code doesn't clash with other code — everything stays in its own area

(function chai(){   // This is called named iife
  let secret = "Hidden Data";
  console.log("Indise IIFE :-", secret);
})();

//console.log(secret); // Error Secret is not define that is define privetly.

( () =>{  // this is simple iife
 let user = "Rahul - Kumar"
 let age = 24
 let email = "nowmailrahulkumar@gmail.com"
 let contact = 6203482289
 console.log({user, age, email, contact})

} )();


(   (name) =>{
 console.log(`My name is ${name}`);

} )("Rahul-Kumar")