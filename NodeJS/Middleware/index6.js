import express from "express";
const app = express();
const port = 3000;

//router-level middlewares
// router.get() can be used here too
// app.use("/", (req, res, next) => {
//     console.log("Request Recieved");
//     next();
// })

function request(req, res, next) {
    console.log("Request Recieved");
    next();
}

app.get("/", request, (req, res) => {
    res.send("Hello!");
});

app.get("/about", (req, res) => {
    res.send("About Page!");
})

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});