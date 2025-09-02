// // const promiceOne = new Promise(function(resolve, reject){
// //     // Do an async task
// //     // DB calls, Cryptography,network

// //     setTimeout(function(){
// //         console.log("Async task is compelete");
// //         resolve();
// //     },2000)
// // })

// // promiceOne.then(function(){
// //     console.log("Promise consumed!")
// // })

// // new Promise(function(resolve, reject){
// //    setTimeout(function(){
// //     console.log("Async task 2!");
// //     resolve();
// //    },2000)
// // }).then(function(){
// //     console.log("Async 2 resolved!")
// // })

// // const promisesThree = new Promise(function(resolve, reject){
// //     setTimeout(function(){
// //         resolve({userName: "Rahul-Kumar",Email:"nowmailrahulkumar@gmail.com",Course:"MCA"});
// //     },2000)
// // })
// // promisesThree.then(function(user){
// //     console.log(user);
// // })

// // const promiseFour = new Promise(function(resolve,reject){
// //     setTimeout(function(){
// //         let error = false;
// //         if(!error)
// //         {
// //             resolve({userName: "Rahul",passowrd:"Rahul@123"})
// //         }else{
// //             reject("ERROR: Something went wrong");
// //         }
// //     },3000)
// // })
// // promiseFour.then((user) =>{
// //      console.log(user);
// //      return user.userName
// // }).then((userName) =>{
// //     console.log(userName);
// // }).catch((error) =>{
// //     console.log(error);
// // }).finally(()=>{
// //     console.log("The promise is either resolved or rejected")
// // })
 
// const promiseFive = new Promise(function(resolve, reject){
//     setTimeout(function(){
//         let error = false;
        
//         if(!error)
//         {
//           resolve({userName:"JavaScript", password:"Ram@123"});
//         }else{
//             reject("ERROR: JS went wrong")
//         }
//     },1000)
// });

// async function consumePromiseFive() {
//     try{
//        const response = await promiseFive
//        console.log(response);
//     }catch(error){
//         console.log(error);
//     }

// }
// consumePromiseFive();


fetch('https://jsonplaceholder.typicode.com/users')
.then((response) =>{
    return response.json()
})
.then((data) =>{
    console.log(data);
})
.catch((error) =>console.log("ERROR"))