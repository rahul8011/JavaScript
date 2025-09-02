const score = 100;
 console.log(score); // Number.
 console.log(typeof score);

const number = new Number(400);
 console.log(number); // Object;
 console.log(typeof number);

const num1 = new Number(500);
 console.log(num1.toString()); // convert number to string;
 console.log(num1.toFixed(2)); // convert number to string with 2 decimal places;

let num2 = new Number(123.89650);
 console.log(num2.toPrecision(3));
 console.log(num2.toPrecision(4)); // convert number to string with 3 significant digits;

const num3 = 100000000000;
 console.log(num3.toLocaleString("en-IN")); // convert number to string with local format and in Indian format;

//++++++++++++++++++++++++++++++++ MATHS +++++++++++++++++++++++++++++++++++++++

console.log(Math); // Math object in javaScript Provide various methods and properties for mathematical constants and functions.

console.log(Math.PI); // Get the value of PI;

let value = -4;
console.log(Math.abs(value)); // Get the absolute value of a number;

console.log(Math.ceil(4.2)); // Round a number uo to the nearest largest integer;
console.log(Math.floor(4.8)); // Round a number down to the nearest smallesst integer;
console.log(Math.round(4.6)); // Round a number to the nearest integer;
console.log(Math.max(8,6,7,2,9,1,3,7)); // Get the maximum value from the given numbers;
console.log(Math.min(8,6,7,2,9,1,3,7)); // Get the minimum value from the given numbers;

console.log(Math.random()); // Get the random number between 0 and 1;

console.log(Math.random()); 
console.log(Math.random() * 10 +1); // Get the random number between 1 and 10;
console.log(Math.floor(Math.random() * 10) + 1); // Get the random number between 1 and 10 and round it down to the nearest integer;

const min = 10;
const max = 20;
console.log(Math.floor(Math.random() * (max - min + 1)) + min); // Get the random number between 10 and 20 and round it down to the nearest integer;