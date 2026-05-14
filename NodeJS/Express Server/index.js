import express from 'express';
const app = express();

app.get("/", (req, res) => {
    res.send("<h1>Welcome to Home Page!</h1>");
});

app.get("/contact", (req, res) => {
    res.send("<h1>Welcome to Contact Page!</h1><p>Contact Number: 1234566990</p>");
});

app.get("/about", (req, res) => {
    res.send("<h1>Welcome to About Page!</h1><p>This is about the Express Server</p>");
});

app.listen(3000, () => {
    console.log("server running at port 3000");
});