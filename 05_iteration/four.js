const myObj = {
    js : "Javascript",
    cpp : "C++",
    rb : "Rubby",
    swift : "swift by apple"
}

for (const key in myObj) {
   // console.log(`${key} is shortcut for :- ${myObj[key]}`);
}

const student = {
   name : "Rahul Kumar",
   age : 24,
   course : "MCA"
}
for(const key in student )
{
   // console.log(`${key} :- ${student[key]}`);
}

const programming = ['Js', ' C++', 'c', 'Py', 'Java', 'Rubby', 'Swift']
for(key in programming)
{
    //console.log(programming[key]);
}

const map = new Map()
map.set('IND', "India")
map.set('USA', "United state of America")
map.set('FR', "France")
map.set('IND', "India")

for(const key in map)
{
    console.log(key); // it is not possible because it is not itratable here  

}