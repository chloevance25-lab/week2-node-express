require("dotenv").config();

const express = require('express');
const app = express();

app.use((req, res, next) => {
    console.log(
        `${new Date().toISOString()} - ${req.method} ${req.url}`
    );

    next();
});

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Bonus: Log requests
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Serve static HTML
app.use(express.static("public"));

// GET /
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// POST /user
app.post("/user", (req, res) => {    
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            error: "Name and email are required"
        });
    }

    res.json({
        message: `Hello, ${name}!`
    });
});

// GET /user/:id
app.get("/user/:id", (req, res) => {
    const id = req.params.id;

    res.json({
        message: `User ${id} profile`
    });
});

// 404 error handling
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


