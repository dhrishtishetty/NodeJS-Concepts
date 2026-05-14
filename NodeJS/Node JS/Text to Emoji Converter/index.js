const emoji = require("to-emoji");
const inquirer = require("inquirer").default;

inquirer
  .prompt([
    {
        "message": "Enter text",
        "name": "text"
    }
  ])

  .then((answers) => {
    var text = answers.text;
    const emojiText = emoji.emojify(text);
    console.log(emojiText);

  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });