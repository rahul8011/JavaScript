//  let a = 10
//  const b = 20
  var c = 30

 if(true){  //always Enter because we write here true 
    let a = 100
    const b = 200
   var c = 300
 }
 //console.log(a);
 //console.log(b);
 //console.log(c); // this is the reason var not be used because it can be accessable outside the scope which is not good and it can create problem.

 function one() {
    const username = "Rahul-Kumar"

    function two(){
        const website = "Youtube"
        console.log(username);
    }
    //console.log(webiste); // it can not be accessable because it is outside of the scope.
    two()
 }
// one()
if(true){
    const username = "Rahul's"
    if(username === "Rahul's")
    {
        const website = " YouTube"
        console.log(username + website)
    }
     //console.log(website);
}
// console.log(username); // it can not be accessable because it is outside of the scope.

