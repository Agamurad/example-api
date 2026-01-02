const Joi = require("joi");
const mongoose = require("mongoose");

const oneAndManyPhotoSchema = mongoose.Schema(
  {
    title: String,
    description: String,
    image: String,      //! One Photo
    images: [String],   //! Many Photos
  },
  { timestamps: true }
);

const oneAndManyPhotoValidation = (data) => {
  const schema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    image: Joi.string(),
    images: Joi.array().items(Joi.string()),
  });

  return schema.validate(data);
};

const OneAndManyPhoto = mongoose.model("OneAndManyPhoto", oneAndManyPhotoSchema);

module.exports = { OneAndManyPhoto, oneAndManyPhotoValidation };