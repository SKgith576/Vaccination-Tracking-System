const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

require("dotenv").config();

const Record = require("./recordModel");



const app = express();

app.use(express.json());
app.use(cors());



app.get("/", (req, res) => {
    res.send("Vaccination Tracking System Backend is running!");
});

app.get("/records", async (req, res) => {
    try {
        const records = await Record.find();
        res.json(records);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch records"
        });
    }
});

app.post("/records", async (req, res) => {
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
        res.status(500).json({
            message: "Failed to add record"
        });
    }
});

app.delete("/records/:id", async (req, res) => {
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

app.put("/records/:id", async (req, res) => {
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


app.listen(5000, () => {
    console.log("Server running on port 5000");
});