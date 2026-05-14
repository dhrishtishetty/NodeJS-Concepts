var morse = require('morse-node').create("ITU");
var inquirer = require('inquirer').default;

inquirer
  .prompt([
    {
        "message":"Enter message to encode",
        "name":"Text"
    }

  ])

  .then((answers) => {
    var text = answers.Text;
    
    var encode = morse.encode(text);
    console.log("Encode:" + encode);
    console.log("Decode:" + morse.decode(encode));
  })

  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });