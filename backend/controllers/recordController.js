const Record = require("../models/Record");


// GET ALL RECORDS
const getRecords = async (req, res) => {
    try {
        const records = await Record.find();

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
};


module.exports = {
    getRecords,
    addRecord,
    deleteRecord,
    updateRecord
};