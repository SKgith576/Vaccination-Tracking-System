const express = require("express");
const router = express.Router();


const authenticateToken = require("../middleware/authMiddleware");
const requireAdmin = require("../middleware/adminMiddleware");

const {
    getRecords,
    addRecord,
    deleteRecord,
    updateRecord
} = require("../controllers/recordController");


// GET ALL RECORDS
router.get("/", authenticateToken, getRecords);


// ADD RECORD
router.post("/", authenticateToken, requireAdmin, addRecord);


// DELETE RECORD
router.delete("/:id", authenticateToken, requireAdmin, deleteRecord);


// UPDATE RECORD
router.put("/:id", authenticateToken, requireAdmin, updateRecord);


module.exports = router;