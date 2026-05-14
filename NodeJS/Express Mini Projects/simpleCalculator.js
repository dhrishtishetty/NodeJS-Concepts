import express from "express";
const app = express();
const port = 3000;

app.get("/add", (req, res) => {
    res.send(`<h1>10 + 5 = ${10 + 5}</h1>`);
});

app.get("/sub", (req, res) => {
    res.send(`10 - 5 = ${10 - 5}`);
});

app.get("/mult", (req, res) => {
    res.send(`10 * 5 = ${10 * 5}`);
});

app.get("/div", (req, res) => {
    res.send(`10 / 5 = ${10 / 5}`);
});

app.listen(port, () => {
    console.log(`Server running at ${port}`);
});