const accountId = 144553//this cannot be changed
let accounEmail = "rama@google.com" //this can be changed
var accountPassword = "12345"//this can be changed
accountcity = "Jaanpur"//this can be changed
//accountId = 2; // not allowed
accounEmail = "shiva@google.com"
accountPassword = "123321"
accountcity = "kanpur"
let accountState//will result in undefined
console.table([accountId, accounEmail, accountPassword, accountcity, accountState])
/*
Prefer not to use var
bcz of issue in block scope and funcional scope
*/