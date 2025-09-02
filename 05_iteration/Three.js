let arr = [1,2,3,4,5,6,7,8,9]

for (const element of arr) {
    //console.log(element);
}

const greeting = "Hello World !";

for (const greet of greeting) {
    if(greet == ' '){
        continue;
    }
  //console.log(`Each character is :- ${greet}`);    
}

const map = new Map()
map.set('IND', "India")
map.set('USA', "United state of America")
map.set('FR', "France")

//console.log(map);

const map_d = new Map()
map.set('IND', "India")
map.set('USA', "United state of America")
map.set('FR', "France")
map.set('IND', "India")

//console.log(map_d);

for(const [key, value] of map){
    console.log(key, ':-', value);
}