// Array :- In javascript array is a non-primitive data type  and it is a object which is used to store the multiple items in
        // in a single variable. it can be hold any type of data like Sting, Number, Boolean. we can access thet aray item or value 
        // through index. index start from 0 to n-1.

// Shallow Copy :- Shallow copy create a new array and copy the value of the original array to the new array. (Non- primitive data type only)
                      // copy the address of the original array to the new array.
// Deep Copy :- Deep copy create a new array and copy the value of the original array to the new array and also copy the nested array.(primitive data type only)
                // copy the value of the original array to the new array.

let arr = [1,2,3,4,5,6,7,8,9,10];
console.log(arr[4]);

let heros = ['IronMan', 'Captain-America', 'Thor', 'Hulk', 'Black-widow'];
console.log(heros[3]);

let arr1 = new Array(1,2,3,4,5,6,7,8,9,10);
console.log(arr1[3]);

// Array MEthods

arr.push(11); // adds an item to the end of the array.
console.log(arr);

arr.pop(); // Remove the last item from the array.
console.log(arr);

arr.unshift(0); // Add an item to the beginning of the array.
console.log(arr);

arr.shift(); // Remove first item from the array.
console.log(arr);

console.log(arr.includes(6)); // check if the item is present in the array or not. it return true and false only.

console.log(arr.indexOf(6)); // return the index of the item in the array. if item is not present then then it return -1.

let myarr = [1,2,3,4,5,6,7,8,9,10];
let newarray = myarr.join(); // Convert the array to string. it will join the array items with comma by default.
console.log(myarr); 
console.log(newarray);
console.log(typeof newarray); // check the type of new array. it will return string.


// slice and Splice

let myarr3 = [1,2,3,4,5,6,7,8,9,10];
let newarray2 = myarr3.slice(1, 5); // it will create a new array from index 1 to 4.
console.log("A :-", myarr3);
console.log(newarray2);

let newarray3 = myarr3.splice(1,3); // it will remove the items from 1 to 3 and return the removed items. it will also change the original array.
console.log("B :-", myarr3);
console.log(newarray3);