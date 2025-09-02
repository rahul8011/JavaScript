const details ={
    studentName : "Rahul",
    studentAge : 25,
    studentEmail : "rahulkumarlpu2023@gmail.com"
}
console.log(details.studentName);
console.log(details.studentAge);
console.log(details.studentEmail);

const{studentName : name} = details

console.log(name);