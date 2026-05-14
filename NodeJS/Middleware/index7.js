import express from "express";
const app = express();
const port = 3000;

app.get("/error", (req, res) => {
    throw new Error("This is test error");
});

// there are also built-in (express.json()) & third-party middleware(npm packages like body-parser) 

//error handling middleware
app.use((err,req,res,next) => {
    console.log(err.message);
    res.send("Internal Server Error");
})


app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});