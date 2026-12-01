const Record = require("../models/Record");
const calculateNextDueDate = require("../utils/dateCalculator");
const calculateNextDoseStatus = require("../utils/statusCalculator");

// GET ALL RECORDS
const getRecords = async (req, res) => {
    try {
        const records = await Record.find();

       
for (const record of records) {

    const calculatedDueDate = calculateNextDueDate(
        record.vaccine,
        record.dose,
        record.dateOfBirth,
        record.vaccinationDate
    );

    const existingTime = record.nextDueDate
        ? new Date(record.nextDueDate).getTime()
        : null;

    const calculatedTime = calculatedDueDate
        ? calculatedDueDate.getTime()
        : null;

    const newStatus = calculateNextDoseStatus(calculatedDueDate);

    if (
        existingTime !== calculatedTime ||
        record.nextDoseStatus !== newStatus
    ) {
        record.nextDueDate = calculatedDueDate;
        record.nextDoseStatus = newStatus;

        await record.save();
    }
}


        res.json(records);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch records"
        });
    }
};


// ADD RECORD
const addRecord = async (req, res) => {
    try {
    const {
    name,
    age,
    dateOfBirth,
    vaccine,
    dose,
    vaccinationDate
} = req.body;

const nextDueDate = calculateNextDueDate(vaccine, dose, dateOfBirth, vaccinationDate);
const nextDoseStatus = calculateNextDoseStatus(nextDueDate);

if (!name || !age || !dateOfBirth || !vaccine || !dose || !vaccinationDate) {
    return res.status(400).json({
        message: "All vaccination fields are required"
    });
}

if (age < 0) {
    return res.status(400).json({
        message: "Age cannot be negative"
    });
}

if (dose < 1) {
    return res.status(400).json({
        message: "Dose must be at least 1"
    });
}

const newRecord = new Record({
    name,
    age,
    dateOfBirth,
    vaccine,
    dose,
    vaccinationDate,
    nextDueDate,
    status: "Completed",
    nextDoseStatus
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
};


// DELETE RECORD
const deleteRecord = async (req, res) => {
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
};


// UPDATE RECORD
const updateRecord = async (req, res) => {
    try {
const {
    name,
    age,
    dateOfBirth,
    vaccine,
    dose,
    vaccinationDate
} = req.body;

const nextDueDate = calculateNextDueDate(
    vaccine,
    dose,
    dateOfBirth,
    vaccinationDate
);

const nextDoseStatus = calculateNextDoseStatus(
    nextDueDate
);

const updatedRecord = await Record.findByIdAndUpdate(
    req.params.id,
    {
        name,
        age,
        dateOfBirth,
        vaccine,
        dose,
        vaccinationDate,
        nextDueDate,
        status: "Completed",
        nextDoseStatus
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
};


module.exports = {
    getRecords,
    addRecord,
    deleteRecord,
    updateRecord
};