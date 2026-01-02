const Joi = require("joi");
const { default: mongoose } = require("mongoose");

const onePhotoSchema = mongoose.Schema({
    title: String,
    description: String,
    image: String,
}, {timestamps: true});

const onePhotoValidation = (onePhoto) => {
    const schema = Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        image: Joi.string(),
    });
    return schema.validate(onePhoto);
}

const OnePhoto = mongoose.model("OnePhoto", onePhotoSchema);

module.exports = {OnePhoto, onePhotoValidation};