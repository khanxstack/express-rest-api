
const express = require("express");

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Sample user data
let users = [
    { id: 1, name: "Rahul", email: "rahul@example.com", age: 22 },
    { id: 2, name: "Aditi", email: "aditi@example.com", age: 20 }
];

// Start server
app.listen(3000, () => {
    console.log("REST API running at http://localhost:3000");
});


// GET - Read all users
app.get("/users", (req, res) => {
    res.json(users);
});

// POST - Add a new user
app.post("/users", (req, res) => {
    const { name, email, age } = req.body;

    if (!name || !email || age === undefined) {
        return res.status(400).json({
            message: "Name, email, and age are required"
        });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email,
        age
    };

    users.push(newUser);

    res.status(201).json({
        message: "User added successfully",
        user: newUser
    });
});

// PUT - Update an existing user
app.put("/users/:id", (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const { name, email, age } = req.body;

    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (age !== undefined) user.age = age;

    res.json({
        message: "User updated successfully",
        user
    });
});

// DELETE - Remove a user
app.delete("/users/:id", (req, res) => {
    const userId = parseInt(req.params.id);

    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    users.splice(userIndex, 1);

    res.json({
        message: "User deleted successfully"
    });
});


// GET - Search users by name
app.get("/users/search", (req, res) => {
    const name = req.query.name;

    if (!name) {
        return res.status(400).json({
            message: "Please provide a name"
        });
    }

    const results = users.filter(u =>
        u.name.toLowerCase().includes(name.toLowerCase())
    );

    res.json(results);
});

// GET - Get users aged 18 or above
app.get("/users/adults", (req, res) => {
    const adults = users.filter(u => u.age >= 18);
    res.json(adults);
});

// GET - Get all user emails
app.get("/users/emails", (req, res) => {
    const emails = users.map(u => u.email);
    res.json(emails);
});

// GET - Read a single user by ID
app.get("/users/:id", (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);
});