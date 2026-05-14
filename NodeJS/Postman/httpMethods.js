import express from "express";
const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello, you!");
});

// using regular expression (regex)
app.get("/users/:name/:id([0-9]{5})", (req, res) => {
    const { name, id } = req.params;
    res.json({
        id, 
        name
    });
});

app.post("/users", (req, res) => {
    const { id, name } = req.body;
    res.json({
        message: `User ${name} with email ${id} created successfully`
    })
});

app.put("/users/:id", (req, res) => {
    const id = req.params.id;
    const { name, email } = req.body;
    res.json({
        message: `${id} updated to ${name}, ${email}`
    })
});

app.delete("/users/:id", (req, res) => {
    const id = req.params.id;
    res.json({
        message: `User with ID ${id} deleted successfully`
    });
});

app.listen(port, () => {
    console.log(`Server running at ${port}`);
});