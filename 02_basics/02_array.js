const marvelHeros = ["IronMan", "Captain-America", "Thor", "Hulk", "Black-widow"];
const dcHeros = ["Batman", "Superman", "Flash", "Wonder-Women"];

// marvelHeros.push(dcHeros);
//console.log(marvelHeros);

const allHeros = marvelHeros.concat(dcHeros); // Using concat method to merge two arrays
//console.log(allHeros);

const all_newHeros = [...marvelHeros, ...dcHeros]; // Using spread operator to merge two arrays
//console.log(all_newHeros);


const arr = [1,2,3,4,[5,6,],7,8,[9,10,11,[12,13,14,[15,16,17]]]];
const flatArr = arr.flat(Infinity); // using flat array method to convert nested array to single array.
//console.log(flatArr);

console.log(Array.isArray("Rahul-Kumar"));
console.log(Array.from("Rahul-Kumar")); // Convert string to array using array.from method.
console.log(Array.from({name: "Rahul"})) // Convert object to array using array.from method. (Interseting)

let score1 = 10
let score2 = 20
let score3 = 30
let score4 = 40
let score5 = 50

console.log(Array.of(score1, score2, score3, score4, score5)); // create an array from the given values using array.of method.