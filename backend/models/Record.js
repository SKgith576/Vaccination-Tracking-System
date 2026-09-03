const mongoose = require("mongoose");

const recordSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2
    },

    age: {
        type: Number,
        required: true,
        min: 1,
        max: 120
    },

    vaccine: {
        type: String,
        required: true,
        enum: ["Covaxin", "Covishield", "Sputnik V"]
    },

    status: {
        type: String,
        required: true,
        enum: ["Pending", "Completed"]
    }
});

const Record = mongoose.model("Record", recordSchema);

module.exports = Record;