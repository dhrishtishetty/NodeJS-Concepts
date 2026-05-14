import express from "express";
const app = express();
const port = 3000;

//application-level middlewares
app.use((req, res, next) => {
    console.log(`A new request recieved at ` + Date.now());
    next();
});

// function dateStamp(req, res, next)  {
//     console.log(`A new request recieved at ` + Date.now());
//     next();
// }

// app.use(dateStamp);

app.get("/", (req, res) => {
    res.send("Hello!");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});