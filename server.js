
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const User = require("./models/User");
const Product = require("./models/Product");

const app = express();

// Middleware
app.use(express.json());

// ==========================================
// USER API ROUTES
// ==========================================

// CREATE - Add a new user
app.post("/users", async (req, res) => {
    try {
        const { name, email, age, isActive } = req.body;

        if (!name || !email || age === undefined) {
            return res.status(400).json({
                message: "Name, email and age are required"
            });
        }

        const user = await User.create({
            name,
            email,
            age,
            isActive
        });

        res.status(201).json({
            message: "User added successfully",
            user
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// READ - Get all users
app.get("/users", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// SEARCH - Find users by name
app.get("/users/search", async (req, res) => {
    try {
        const name = req.query.name;

        if (!name) {
            return res.status(400).json({
                message: "Please provide a name to search"
            });
        }

        const users = await User.find({
            name: { $regex: name, $options: "i" }
        });

        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// READ - Get adult users (age 18 or above)
app.get("/users/adults", async (req, res) => {
    try {
        const users = await User.find({ age: { $gte: 18 } });
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// READ - Get only user emails
app.get("/users/emails", async (req, res) => {
    try {
        const users = await User.find({}, "email");
        const emails = users.map(user => user.email);
        res.json(emails);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// READ - Get users older than a given age
app.get("/users/age/:min", async (req, res) => {
    try {
        const minAge = Number(req.params.min);

        if (!Number.isFinite(minAge)) {
            return res.status(400).json({
                message: "Please provide a valid age"
            });
        }

        const users = await User.find({
            age: { $gt: minAge }
        });

        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// READ - Get active users
app.get("/users/active", async (req, res) => {
    try {
        const users = await User.find({ isActive: true });
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// READ - Get a user by ID
app.get("/users/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// UPDATE - Update a user
app.put("/users/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User updated successfully",
            user
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE - Delete a user
app.delete("/users/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({ message: "User deleted successfully" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// ==========================================
// PRODUCT API ROUTES
// ==========================================

// CREATE - Add a new product
app.post("/products", async (req, res) => {
    try {
        const { name, price, category } = req.body;

        const product = await Product.create({
            name,
            price,
            category
        });

        res.status(201).json({
            message: "Product added successfully",
            product
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// READ - Get all products
app.get("/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// UPDATE - Update a product
app.put("/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product updated successfully",
            product
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE - Delete a product
app.delete("/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({ message: "Product deleted successfully" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// ==========================================
// MONGODB CONNECTION & SERVER START
// ==========================================

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(process.env.PORT || 3000, () => {
            console.log(
                `REST API running at http://localhost:${process.env.PORT || 3000}`
            );
        });
    })
    .catch((err) => {
        console.error("MongoDB connection error:", err.message);
    });
