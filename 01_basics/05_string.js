let name = "Rahul";
let repoCount = 20;

console.log( name + repoCount);

console.log(`hiii, My name is ${name} and I have ${repoCount} Repositories.`);

// Another way of writing string
let email = new String("rahul@example.com");
console.log(email[5]); // Accessing Character at index 5;
console.log(email.length); // Length of the string;
console.log(email.toUpperCase()); // Convert in Uppercase;
console.log(email.toLowerCase());//Convert in Lowercase;
console.log(email.charAt(5))//Accessing Character at index 5;
console.log(email.indexOf("@"));// Finding tha index of '@' character;

let anotherEmail = email.substring(0,5);// Extracting substring from index 0 ot 5;
console.log(anotherEmail);

let newEmail = email.slice(-16, 10); // Extracting substring from index -16 to 10. the main thing of this function is we can use negative index as well.
console.log(newEmail); 

let newstringOne = "     Rahul     ";
console.log(newstringOne);
console.log(newstringOne.trim());// Remove the extra space from the string;

const url = "https://rahul.com/rahul%20kumar";
console.log(url.replace("%20","-")); //Replace the value with another value;
console.log(url.includes("kumar")); //check if the string conatins the value of not;

let str = "Rahul-Kumar-singh";
console.log(str.split("-")); // Split the string by the given character and return an array;
console.log(str.bold()); // Make string bold;
console .log(str.blink()); // Make string blink;

