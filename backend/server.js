const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const recordRoutes = require("./routes/recordRoutes");


const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");




const app = express();

app.use(express.json());
app.use(cors());
app.use("/", authRoutes);
app.use("/records", recordRoutes);



app.get("/", (req, res) => {
    res.send("Vaccination Tracking System Backend is running!");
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