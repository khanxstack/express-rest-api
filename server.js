
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/User");
const Product = require("./models/Product");

const app = express();

app.use(express.json());

// =====================================
// USER ROUTES
// =====================================

// CREATE USER
app.post("/users", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();

        res.status(201).json({
            message: "User created successfully",
            user
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET ALL USERS
app.get("/users", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// SEARCH USERS BY NAME
app.get("/users/search", async (req, res) => {
    try {
        const users = await User.find({
            name: { $regex: req.query.name || "", $options: "i" }
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET ADULT USERS
app.get("/users/adults", async (req, res) => {
    try {
        const users = await User.find({ age: { $gte: 18 } });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET USERS UNDER 25
app.get("/users/under-25", async (req, res) => {
    try {
        const users = await User.find({ age: { $lt: 25 } });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET USERS BETWEEN AGE 20 AND 30
app.get("/users/age-range", async (req, res) => {
    try {
        const users = await User.find({
            age: { $gte: 20, $lte: 30 }
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET AMAN AND NEHA
app.get("/users/aman-neha", async (req, res) => {
    try {
        const users = await User.find({
            $or: [
                { name: "Aman" },
                { name: "Neha" }
            ]
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET USER BY EMAIL
app.get("/users/by-email/:email", async (req, res) => {
    try {
        const user = await User.findOne({
            email: req.params.email
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET ALL USER EMAILS
app.get("/users/emails", async (req, res) => {
    try {
        const users = await User.find().select("email -_id");
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET USERS OLDER THAN GIVEN AGE
app.get("/users/age/:min", async (req, res) => {
    try {
        const minAge = Number(req.params.min);

        if (Number.isNaN(minAge)) {
            return res.status(400).json({ message: "Invalid age" });
        }

        const users = await User.find({
            age: { $gt: minAge }
        });

        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET ACTIVE USERS
app.get("/users/active", async (req, res) => {
    try {
        const users = await User.find({ isActive: true });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET ADMIN USERS
app.get("/users/admins", async (req, res) => {
    try {
        const users = await User.find({ role: "admin" });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET AVERAGE USER AGE
app.get("/users/average-age", async (req, res) => {
    try {
        const result = await User.aggregate([
            {
                $group: {
                    _id: null,
                    averageAge: { $avg: "$age" }
                }
            }
        ]);

        res.json({
            averageAge: result.length ? result[0].averageAge : null
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE USER BY EMAIL - findOneAndUpdate()
app.put("/users/update-by-email/:email", async (req, res) => {
    try {
        const user = await User.findOneAndUpdate(
            { email: req.params.email },
            req.body,
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({
            message: "User updated successfully",
            user
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// INCREASE ALL USERS' AGES BY 1 - updateMany()
app.put("/users/increase-all-ages", async (req, res) => {
    try {
        const result = await User.updateMany(
            {},
            { $inc: { age: 1 } }
        );

        res.json({
            message: "All user ages increased by 1",
            matchedCount: result.matchedCount,
            modifiedCount: result.modifiedCount
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE USERS OLDER THAN GIVEN AGE - deleteMany()
app.delete("/users/delete-older-than/:age", async (req, res) => {
    try {
        const age = Number(req.params.age);

        if (!Number.isFinite(age) || age < 0) {
            return res.status(400).json({
                message: "Please provide a valid age"
            });
        }

        const result = await User.deleteMany({
            age: { $gt: age }
        });

        res.json({
            message: "Users deleted successfully",
            deletedCount: result.deletedCount
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET USER BY ID
app.get("/users/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// UPDATE USER BY ID - findByIdAndUpdate()
app.put("/users/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({
            message: "User updated successfully",
            user
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE USER BY ID
app.delete("/users/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// =====================================
// PRODUCT ROUTES
// =====================================

// CREATE PRODUCT
app.post("/products", async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();

        res.status(201).json({
            message: "Product created successfully",
            product
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET ALL PRODUCTS
app.get("/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET PRODUCT BY ID
app.get("/products/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// UPDATE PRODUCT
app.put("/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({
            message: "Product updated successfully",
            product
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE PRODUCT
app.delete("/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// =====================================
// DATABASE CONNECTION
// =====================================

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(process.env.PORT || 3000, () => {
            console.log(
                `REST API running at http://localhost:${process.env.PORT || 3000}`
            );
        });
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error.message);
    });
