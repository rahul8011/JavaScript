function setUsername(username){
    this.username = username;
    console.log("called");
}

function createUser(username,email,password){
   setUsername.call(this,username);
    this.email = email;
    this.password = password;
}

const callMe = new createUser("Rahul","Rahulfb@gmail.com","Ram@123456");
console.log(callMe);