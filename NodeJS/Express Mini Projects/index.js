import express from "express";
const app = express();
const port = 3000;

app.get("/login", (req, res) => {
    res.send("<h2>Enter Credentials</h2>");
});

app.post("/login", (req, res) => {
    res.send("<h2>Login Successful</h2>");
});

app.listen(port, () => {
    console.log(`Server running at ${port}`);
});