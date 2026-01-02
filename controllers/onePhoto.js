const { OnePhoto, onePhotoValidation } = require("../models/onePhoto");
const { deleteSingleOldImage } = require("../utils/deleteOldImage");
const {
  createMessage,
  editMessage,
  deleteMessage,
  errorMessage
} = require("../utils/infoMessage");


//!LIST
exports.listOnePhoto = async (req, res) => {
  try {
    const data = await OnePhoto.find();
    res.status(200).json({
      dataLength: data.length,
      data: data,
    });
  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


//!GET BY ID
exports.getOnePhotoById = async (req, res) => {
  try {
    const data = await OnePhoto.findById(req.params.id);

    if (!data) {
      return res.status(404).json(errorMessage("OnePhoto not found"));
    }

    res.status(200).json({ data });

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


//!CREATE
exports.createOnePhoto = async (req, res) => {
  try {
    const { error } = onePhotoValidation(req.body);
    if (error) {
      return res.status(400).json(errorMessage(error.message));
    }

    const onePhoto = new OnePhoto(req.body);

    if (req.file) {
      onePhoto.image = req.file.path;
    }

    const result = await onePhoto.save();
    res.status(201).json(createMessage("OnePhoto", result));

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


//!UPDATE
exports.updateOnePhoto = async (req, res) => {
  try {
    const { error } = onePhotoValidation(req.body);
    if (error) {
      return res.status(400).json(errorMessage(error.details[0].message));
    }

    let onePhoto = await OnePhoto.findById(req.params.id);

    if (!onePhoto) {
      return res.status(404).json(errorMessage("OnePhoto not found"));
    }

    // Köhnə datanı update et
    Object.assign(onePhoto, req.body);

    if (req.file) {
      if (onePhoto.image) {
        deleteSingleOldImage(onePhoto.image);
      }
      onePhoto.image = req.file.path;
    }

    const result = await onePhoto.save();
    res.status(200).json(editMessage("OnePhoto", result));

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


//!DELETE
exports.deleteOnePhoto = async (req, res) => {
  try {
    const onePhoto = await OnePhoto.findByIdAndDelete(req.params.id);

    if (!onePhoto) {
      return res.status(404).json(errorMessage("OnePhoto not found"));
    }

    if (onePhoto.image) {
        deleteSingleOldImage(onePhoto.image);
    }

    res.status(200).json(deleteMessage("OnePhoto", onePhoto));

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};