const Joi = require("joi");
const { default: mongoose } = require("mongoose");

const exampleSchema = mongoose.Schema({
    title: String,
    description: String
}, {timestamps: true});

const exampleValidation = (example) => {
    const schema = Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required()
    });
    return schema.validate(example);
}

const Example = mongoose.model("Example", exampleSchema);

module.exports = {Example, exampleValidation};