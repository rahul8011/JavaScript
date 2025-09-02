const accountId = 145264924
let accountEmail = "rahulsingh98016@gmail.com"
var accountPassword =  "Ram@2025"
accountCity = "Delhi" // It's not a good way to declear variables  but it can be possible in javascript.
let accountState;

//accountId = 12310431 // not allowed, as accountId is a constent variable. and const variables cannot be reassigned.  

accountEmail = "nowmailrahulkumar@gmail.com"
accountPassword = "Ram@2026"
accountCity = "Mumbai"

/*
Prefer not to use Var.
because of block Scope and Functional Scope.
*/

console.log(accountId);
console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);