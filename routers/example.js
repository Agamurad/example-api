const express = require("express");
const { listExample, getExampleById, createExample, updateExample, deleteExample } = require("../controllers/example");
const router = express.Router();

// Get all examples
router.get("/", listExample);

// Get example by ID
router.get("/:id", getExampleById);

// Create example
router.post("/", createExample);

// Update example
router.put("/:id", updateExample);

// Delete example
router.delete("/:id", deleteExample);

module.exports = router;
