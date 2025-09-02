// These are the basic type of comparisons in JavaScript.

console.log(2 < 1);
console.log(2 > 1);
console.log(2 <= 1);
console.log(2 >= 1);
console.log(2 == 1);
console.log(2 === 1);
console.log(2 != 1);

console.log("3" > 2);
console.log("03" > 2);

console.log(null > 0);
console.log(null == 0);
console.log(null >= 0)

// In most of the cases we are avoding these type of comparisons in real word operations.
/*
The reason is that an equality check == and comparisons > < >= <= work differently.
Comparison convert null to a number, treating it as 0.
That's why(3rd) null >= 0 is true and (1st) null >0 is false.

*/


// === strict equality check operator

console.log("2" === 2);