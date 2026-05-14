var generator = require('random-password');
var fs = require('fs');

var password = generator(6);
console.log("Generating Password...");
console.log("Password: " + password);

fs.writeFile("password.txt", password, (err) => {
    if (err) throw err;
    console.log("Password saved to text file!");
})