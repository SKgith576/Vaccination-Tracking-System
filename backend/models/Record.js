const mongoose = require("mongoose");

const recordSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

   age: {
    type: Number,
    required: true,
    min: 0
},

dateOfBirth: {
    type: Date,
    required: true
},

    vaccine: {
        type: String,
        required: true
    },

    dose: {
        type: Number,
        required: true
    },

    vaccinationDate: {
        type: Date,
        required: true
    },

   nextDueDate: {
    type: Date,
    required: false
},

   status: {
    type: String,
    enum: ["Completed"],
    default: "Completed"
},

nextDoseStatus: {
    type: String,
    enum: ["Upcoming", "Overdue", "Completed"],
    default: "Completed"
}

});

module.exports = mongoose.model("Record", recordSchema);