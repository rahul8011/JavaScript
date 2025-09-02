// ++++++++++++++++++ MAP METHOD ++++++++++++++++

// Map() => It is an array Method that creates a new array by applying a function to each elemnt of original array.
// Key pointe :-
// 1. It does not chnage the original array.
// 2. It returns a new array with the results of applling the function to each element.
// 3. It is often used to transfrom or modify the elemnts of an array.
// 4. It is not mutating the original array.

const myNumbers = [1,2,3,4,5,6,7,8,9,10];

const newNums = myNumbers.map((num) => {return num + 10});
//console.log(newNums);

const arr = [1,2,3,4,5,6,7,8,9,10];
const myarr = [];

arr.forEach(num =>{
    myarr.push(num +10)
})
//console.log(myarr);

// Chaining :- chaining is a process of applying multiple methods in a single line of code.

const myarrr = [1,2,3,4,5,6,7,8,9,10];

const mynum = myarrr.map( (num) => num * 10)
                    .map( (num) => num +5)
                    .filter( (num) => num > 50);

console.log(mynum);                    