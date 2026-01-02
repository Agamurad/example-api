const { ManyPhoto, manyPhotoValidation } = require("../models/manyPhoto");
const { deleteManyOldImage } = require("../utils/deleteOldImage");
const {
  createMessage,
  editMessage,
  deleteMessage,
  errorMessage
} = require("../utils/infoMessage");


//! LIST
exports.listManyPhoto = async (req, res) => {
  try {
    const data = await ManyPhoto.find();
    res.status(200).json({
      dataLength: data.length,
      data
    });
  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


//! GET BY ID
exports.getManyPhotoById = async (req, res) => {
  try {
    const data = await ManyPhoto.findById(req.params.id);

    if (!data) {
      return res.status(404).json(errorMessage("ManyPhoto not found"));
    }

    res.status(200).json({ data });

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


//! CREATE
exports.createManyPhoto = async (req, res) => {
  try {
    const { error } = manyPhotoValidation(req.body);
    if (error) {
      return res.status(400).json(errorMessage(error.message));
    }

    const manyPhoto = new ManyPhoto(req.body);

    //! Əgər çoxlu şəkil yüklənibsə
    if (req.files && req.files.length > 0) {
      manyPhoto.images = req.files.map(file => file.path);
    }

    const result = await manyPhoto.save();
    res.status(201).json(createMessage("ManyPhoto", result));

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


//! UPDATE
exports.updateManyPhoto = async (req, res) => {
  try {
    const { error } = manyPhotoValidation(req.body);
    if (error) {
      return res.status(400).json(errorMessage(error.details[0].message));
    }

    let manyPhoto = await ManyPhoto.findById(req.params.id);

    if (!manyPhoto) {
      return res.status(404).json(errorMessage("ManyPhoto not found"));
    }

    //! body-dən gələn datanı update edirik
    Object.assign(manyPhoto, req.body);

    //! Əgər yeni şəkillər yüklənibsə
    if (req.files && req.files.length > 0) {
      if (manyPhoto.images && manyPhoto.images.length > 0) {
        deleteManyOldImage(manyPhoto.images);
      }
      manyPhoto.images = req.files.map(file => file.path);
    }

    const result = await manyPhoto.save();
    res.status(200).json(editMessage("ManyPhoto", result));

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


//! DELETE
exports.deleteManyPhoto = async (req, res) => {
  try {
    const manyPhoto = await ManyPhoto.findByIdAndDelete(req.params.id);

    if (!manyPhoto) {
      return res.status(404).json(errorMessage("ManyPhoto not found"));
    }

    if (manyPhoto.images && manyPhoto.images.length > 0) {
      deleteManyOldImage(manyPhoto.images);
    }

    res.status(200).json(deleteMessage("ManyPhoto", manyPhoto));

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};