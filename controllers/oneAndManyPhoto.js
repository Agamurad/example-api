const {
  OneAndManyPhoto,
  oneAndManyPhotoValidation
} = require("../models/oneAndManyPhoto");

const {
  createMessage,
  editMessage,
  deleteMessage,
  errorMessage
} = require("../utils/infoMessage");

const {
  deleteSingleOldImage,
  deleteManyOldImage
} = require("../utils/deleteOldImage");


//! LIST
exports.listOneAndManyPhoto = async (req, res) => {
  try {
    const data = await OneAndManyPhoto.find();
    res.status(200).json({
      dataLength: data.length,
      data
    });
  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


//! GET BY ID
exports.getOneAndManyPhotoById = async (req, res) => {
  try {
    const data = await OneAndManyPhoto.findById(req.params.id);

    if (!data) {
      return res.status(404).json(errorMessage("Data not found"));
    }

    res.status(200).json({ data });

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


//! CREATE
exports.createOneAndManyPhoto = async (req, res) => {
  try {
    const { error } = oneAndManyPhotoValidation(req.body);
    if (error) {
      return res.status(400).json(errorMessage(error.message));
    }

    const doc = new OneAndManyPhoto(req.body);

    //! ONE PHOTO
    if (req.files && req.files.image && req.files.image.length > 0) {
      doc.image = req.files.image[0].path;
    }

    //! MANY PHOTOS
    if (req.files && req.files.images && req.files.images.length > 0) {
      doc.images = req.files.images.map(file => file.path);
    }

    const result = await doc.save();
    res.status(201).json(createMessage("OneAndManyPhoto", result));

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


//! UPDATE
exports.updateOneAndManyPhoto = async (req, res) => {
  try {
    const { error } = oneAndManyPhotoValidation(req.body);
    if (error) {
      return res.status(400).json(errorMessage(error.details[0].message));
    }

    let doc = await OneAndManyPhoto.findById(req.params.id);

    if (!doc) {
      return res.status(404).json(errorMessage("Data not found"));
    }

    //! Body-dən gələnlər tətbiq olunur
    Object.assign(doc, req.body);

    //! ONE PHOTO update
    if (req.files?.image && req.files.image.length > 0) {
      if (doc.image) deleteSingleOldImage(doc.image);
      doc.image = req.files.image[0].path;
    }

    //! MANY PHOTO update
    if (req.files?.images && req.files.images.length > 0) {
      if (doc.images && doc.images.length > 0) {
        deleteManyOldImage(doc.images);
      }
      doc.images = req.files.images.map(file => file.path);
    }

    const result = await doc.save();
    res.status(200).json(editMessage("OneAndManyPhoto", result));

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


//! DELETE
exports.deleteOneAndManyPhoto = async (req, res) => {
  try {
    const doc = await OneAndManyPhoto.findByIdAndDelete(req.params.id);

    if (!doc) {
      return res.status(404).json(errorMessage("Data not found"));
    }

    if (doc.image) deleteSingleOldImage(doc.image);
    if (doc.images && doc.images.length > 0) deleteManyOldImage(doc.images);

    res.status(200).json(deleteMessage("OneAndManyPhoto", doc));

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};