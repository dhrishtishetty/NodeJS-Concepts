import express from "express";
// const { usernameFunction, keywordFunction } = require("./controller");
import router from "./route.js";
const app = express();
const port = 3000;

//dynamic route => /user/John
// app.get("/user/:username", usernameFunction);

//query strings => /search?keyword=ExpressJS
// app.get("/search", keywordFunction);

//route file
app.use("/user", router);

app.listen(port, () => {
    console.log(`Server running at ${port}`);
});