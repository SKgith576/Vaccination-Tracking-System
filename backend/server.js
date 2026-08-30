const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

require("dotenv").config();

const Record = require("./recordModel");
const User = require("./userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authenticateToken = require("./authMiddleware");
const requireAdmin = require("./adminMiddleware");



const app = express();

app.use(express.json());
app.use(cors());



app.get("/", (req, res) => {
    res.send("Vaccination Tracking System Backend is running!");
});

app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        // Check password length
        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters"
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "Registration successful"
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration failed"
        });
    }
});
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed"
        });
    }
});


app.get("/records", authenticateToken, async (req, res) => {
    try {
        const records = await Record.find();

        res.json(records);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch records"
        });
    }
});

app.post("/records", authenticateToken,requireAdmin, async (req, res) => {
    try {
        const { name, age, vaccine, status } = req.body;

        const newRecord = new Record({
            name,
            age,
            vaccine,
            status
        });

        await newRecord.save();

        res.json({
            message: "Record added successfully",
            record: newRecord
        });

    } catch (error) {
    res.status(400).json({
        message: error.message
    });
}
});

app.delete("/records/:id", authenticateToken, requireAdmin, async (req, res) => {
    try {
        const deletedRecord = await Record.findByIdAndDelete(req.params.id);

        if (!deletedRecord) {
            return res.status(404).json({
                message: "Record not found"
            });
        }

        res.json({
            message: "Record deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete record"
        });
    }
});

app.put("/records/:id",authenticateToken,requireAdmin, async (req, res) => {
    try {
        const { name, age, vaccine, status } = req.body;

        const updatedRecord = await Record.findByIdAndUpdate(
            req.params.id,
            {
                name,
                age,
                vaccine,
                status
            },
            { new: true }
        );

        if (!updatedRecord) {
            return res.status(404).json({
                message: "Record not found"
            });
        }

        res.json({
            message: "Record updated successfully",
            record: updatedRecord
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update record"
        });
    }
});

mongoose.connect(process.env.MONGODB_URI, {
    tls: true,
    serverSelectionTimeoutMS: 10000
})
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.log("MongoDB connection failed:", error.message);
    });


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});