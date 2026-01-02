const express = require("express")
const router = express.Router();
const upload = require("../middlewares/uploadFile");
const { listManyPhoto, getManyPhotoById, createManyPhoto, updateManyPhoto, deleteManyPhoto } = require("../controllers/manyPhoto");


// LIST
router.get("/", listManyPhoto);

// GET BY ID
router.get("/:id", getManyPhotoById);

// CREATE (multiple images)
router.post("/", upload.array("images", 10), createManyPhoto);

// UPDATE (multiple images)
router.put("/:id", upload.array("images", 10), updateManyPhoto);

// DELETE
router.delete("/:id", deleteManyPhoto);

module.exports = router;
