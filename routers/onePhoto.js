const express = require("express")
const router = express.Router();
const upload = require("../middlewares/uploadFile");
const { listOnePhoto, getOnePhotoById, createOnePhoto, updateOnePhoto, deleteOnePhoto } = require("../controllers/onePhoto");

// LIST
router.get("/", listOnePhoto);

// GET BY ID
router.get("/:id", getOnePhotoById);

// CREATE (single image)
router.post("/", upload.single("image"), createOnePhoto);

// UPDATE (single image)
router.put("/:id", upload.single("image"), updateOnePhoto);

// DELETE
router.delete("/:id", deleteOnePhoto);

module.exports = router;
