// class User {
//    constructor(username,email,password){
//     this.username = username;
//     this.email = email;
//     this.password = password
//    }
//    encryptPassword(){
//     return `${this.password}abc`;
// }
// }


// const myuser = new User("Rahul","rahulKumar@gmail.com","Ram123@");
// console.log(myuser.encryptPassword());

//behind the scene

function user(username,email,password){
    this.username = username;
    this.email = email;
    this.password = password;
}

user.prototype.encryptPassword = function(){
    return `${this.password}abc`;
}
user.prototype.changeusername = function(){
    return `${this.username.toUpperCase()}`;
}

const tea = new user("Shivam","rahuslsingh@gmail.com","Ram@2024");
console.log(tea.encryptPassword());
console.log(tea.changeusername());