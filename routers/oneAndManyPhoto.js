const express = require("express")
const router = express.Router();
const upload = require("../middlewares/uploadFile");
const { listOneAndManyPhoto, getOneAndManyPhotoById, createOneAndManyPhoto, updateOneAndManyPhoto, deleteOneAndManyPhoto } = require("../controllers/oneAndManyPhoto");

// LIST
router.get("/", listOneAndManyPhoto);

// GET BY ID
router.get("/:id", getOneAndManyPhotoById);

// CREATE (one + many)
router.post("/", upload.fields([{ name: "image", maxCount: 1 },{ name: "images", maxCount: 10 }]), createOneAndManyPhoto);

// UPDATE (one + many)
router.put("/:id", upload.fields([{ name: "image", maxCount: 1 },{ name: "images", maxCount: 10 }]), updateOneAndManyPhoto);

// DELETE
router.delete("/:id", deleteOneAndManyPhoto);

module.exports = router;
