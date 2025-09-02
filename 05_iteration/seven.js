//+++++++++++++++++++ Reduce +++++++++++++++++++
// REDUCE 
// The reduce is a method that executes a reducer function on each element of the array, resulting in a single output value.
// It takes two arguments :
// 1. A callback function that is called for each element in the array.
// 2. An initial value for the accumulator (optional).


const mynums = [1,2,3,4];

// const myTotal = mynums.reduce(function(accumuator, currentvalue){
//     console.log(`Accumulator : ${accumuator} and Current Value : ${currentvalue}`)
//     return accumuator + currentvalue
// }, 0) 

const myTotal = mynums.reduce((acc, currval) => acc + currval, 0);
//console.log(myTotal);

const shopingCart = [
    {
    itemNam : "Js course",
    price : 2999
    },

    {
    itemName : "Data science course",
    price : 12999
    },

    {
    itemNam : "Py course",
    price : 999
    },

    {
    itemNam : "Mobile Development course",
    price : 5999
    }
]

const priceToPay = shopingCart.reduce((acc, item) => acc + item.price, 0);
//console.log(priceToPay);

const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

const fruitCount = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1; //
  return acc;
}, {});

console.log(fruitCount);
