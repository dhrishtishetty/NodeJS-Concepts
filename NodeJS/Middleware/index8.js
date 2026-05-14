import express from "express";
const app = express();
const port = 3000;

// order of middleware & res.on()

app.use((req, res, next) => {
    console.log("First");

    res.on("finish", () => {
        console.log("End");
    })

    next();
});

app.get("/", (req, res) => {
    console.log("Middle");
    res.send("Welcome"); // need to be here as res.on() will run only after request is finished
});


app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});