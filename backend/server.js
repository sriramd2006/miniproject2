const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let items = [];

app.get("/items", (req, res) => {
    res.json(items);
});

app.post("/items", (req, res) => {
    const { name, quantity } = req.body;

    const item = {
        id: Date.now(),
        name,
        quantity
    };

    items.push(item);
    res.json(item);
});

app.delete("/items/:id", (req, res) => {
    items = items.filter(item => item.id != req.params.id);
    res.json({ message: "Item deleted" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});