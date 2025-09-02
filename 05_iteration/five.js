//+++++++++++++++++++++++ FOR EACH LOOP ++++++++++++++++++
// For each loop is used to iterate over arrays or collections
 
const coding = ['Javascript', 'Python', 'Java', 'C++', 'Ruby'];

const values = coding.forEach( (item) => {
   // console.log(item); // 
    return item; // it return undefined . return is always needed in forEach
})
//console.log(values);


const arr = [1,2,3,4,5,6,7,8,9,10];

const value = arr.forEach( (element) =>{
    //console.log(element);
})
//console.log(value);

//+++++++++++++++++++++++++++++ FILTER METHOD +++++++++++++++++++++++
// Filter() is an array menthod that creates a new array containing only those elements that pass a specif conditon or test.

const numbers = [1,2,3,4,5,6,7,8,9,10];

const number = numbers.filter( (nums) => nums >4);
//console.log(number);

const roll = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];

const even = roll.filter( (key) => key % 2 === 0);
//console.log(even);

const city = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'];

const filteredCities = city.filter( (cityName) => cityName.length > 6);
//console.log(filteredCities);


const array = [1,2,3,4,5,6,7,8,9];

const nums = array.filter( (nums) => {
    return nums > 5; // when we use curly braces, we need to use return statement.
})
//console.log(nums);

const newNums = [1,2,3,4,5,6,7,8,9,10];
const arrays = [];

const myNumns = newNums.forEach( (num) => {
    if(num >5){
         arrays.push(num);
    }
})
// console.log(arrays);

const books = [
  { title: 'Book One', genre: 'Fiction', Publish: 1981, edition: 2004 },
  { title: 'Book Two', genre: 'History', Publish: 1992, edition: 2008 },
  { title: 'Book Three', genre: 'Science', Publish: 2005, edition: 2010 },
  { title: 'Book Four', genre: 'Fantasy', Publish: 1999, edition: 2012 },
  { title: 'Book Five', genre: 'Biography', Publish: 1988, edition: 2001 },
  { title: 'Book Six', genre: 'Fiction', Publish: 2000, edition: 2015 },
  { title: 'Book Seven', genre: 'Horror', Publish: 2011, edition: 2016 },
  { title: 'Book Eight', genre: 'History', Publish: 1995, edition: 2005 },
  { title: 'Book Nine', genre: 'Science', Publish: 2003, edition: 2013 },
  { title: 'Book Ten', genre: 'Fantasy', Publish: 2017, edition: 2020 },
  { title: 'Book Eleven', genre: 'Biography', Publish: 2006, edition: 2011 },
  { title: 'Book Twelve', genre: 'Fiction', Publish: 2012, edition: 2018 },
  { title: 'Book Thirteen', genre: 'Science', Publish: 1990, edition: 1999 },
  { title: 'Book Fourteen', genre: 'Fantasy', Publish: 1985, edition: 1997 },
  { title: 'Book Fifteen', genre: 'Horror', Publish: 2010, edition: 2014 },
  { title: 'Book Sixteen', genre: 'History', Publish: 2001, edition: 2010 },
  { title: 'Book Seventeen', genre: 'Biography', Publish: 1996, edition: 2002 },
  { title: 'Book Eighteen', genre: 'Fiction', Publish: 1983, edition: 1993 },
  { title: 'Book Nineteen', genre: 'Science', Publish: 2013, edition: 2019 },
  { title: 'Book Twenty', genre: 'Fantasy', Publish: 1998, edition: 2006 },
  { title: 'Book Twenty-One', genre: 'Horror', Publish: 2007, edition: 2013 },
  { title: 'Book Twenty-Two', genre: 'History', Publish: 1991, edition: 2000 },
  { title: 'Book Twenty-Three', genre: 'Biography', Publish: 2004, edition: 2010 },
  { title: 'Book Twenty-Four', genre: 'Science', Publish: 2015, edition: 2021 },
  { title: 'Book Twenty-Five', genre: 'Fiction', Publish: 2020, edition: 2023 }
];

let userbooks = books.filter( (book) => book.genre === 'History' );

 userbooks = books.filter(book => {
  return (book.genre === 'Fiction' && book.Publish >= 2000);
});

console.log(userbooks);
