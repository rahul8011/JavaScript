//+++++++++++++++++++++++++++ DATE ++++++++++++++++++++++++++++++

let myDate = new Date(); // Create a new date object with the current date and time.
console.log(myDate); // print the current date and time.
console.log(myDate.toString()); // Convert the date object to a string.
console.log(myDate.toISOString()); // Convert the date object to an ISo string.
console.log(myDate.toDateString()); // convert the date object to a date string.
console.log(myDate.toLocaleDateString()); // convert the date object to a local date string.
console.log(myDate.toLocaleTimeString()); // convert the date object to a local time string.

let mycreatedDAte = new Date(2025,6,6);
console.log(mycreatedDAte);
console.log(mycreatedDAte.toString());

let mycreatedDAte1 = new Date(2025,6,6,2,47);
console.log(mycreatedDAte1.toLocaleTimeString());
console.log(mycreatedDAte1.toLocaleString());

let myTimeStamp = Date.now();
console.log(myTimeStamp); // Get the current timestamp in milliseconds since January 1,1970. 
console.log(mycreatedDAte.getTime()); // Get the timestamp of the date object in milliseconds.
console.log(Math.floor(Date.now() / 1000)); // Get the current timestamp in second.


let newDate1 = new Date();
console.log(newDate1);
console.log(newDate1.getMonth() + 1);
console.log(newDate1.getDay());