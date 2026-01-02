const Joi = require("joi");
const mongoose = require("mongoose");

const manyPhotoSchema = mongoose.Schema(
  {
    title: String,
    description: String,
    images: [String],
  },
  { timestamps: true }
);

const manyPhotoValidation = (manyPhoto) => {
  const schema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    images: Joi.array().items(Joi.string()),
  });
  return schema.validate(manyPhoto);
};

const ManyPhoto = mongoose.model("ManyPhoto", manyPhotoSchema);

module.exports = { ManyPhoto, manyPhotoValidation };