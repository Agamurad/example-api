const { Example, validateExample } = require("../models/example");
const {
  createMessage,
  editMessage,
  deleteMessage,
  errorMessage
} = require("../utils/infoMessage");

exports.listExample = async (req, res) => {
  try {
    let examples;

    if (req.query.title) {
      examples = await Example.find({ title: req.query.title });
    } else {
      examples = await Example.find();
    }

    res.status(200).json({
      dataLength: examples.length,
      data: examples,
    });

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


exports.getExampleById = async (req, res) => {
  try {
    const example = await Example.findById(req.params.id);

    if (!example) {
      return res.status(404).json(errorMessage("Example not found"));
    }

    res.status(200).json({ data: example });

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


exports.createExample = async (req, res) => {
  try {
    const { error } = validateExample(req.body);
    if (error) {
      return res.status(400).json(errorMessage(error.details[0].message));
    }

    const example = new Example(req.body);
    const result = await example.save();

    res.status(201).json(createMessage("Example", result));

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


exports.updateExample = async (req, res) => {
  try {
    const { error } = validateExample(req.body);
    if (error) {
      return res.status(400).json(errorMessage(error.details[0].message));
    }

    const example = await Example.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true }
    );

    if (!example) {
      return res.status(404).json(errorMessage("Example not found"));
    }

    res.status(200).json(editMessage("Example", example));

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};


exports.deleteExample = async (req, res) => {
  try {
    const example = await Example.findByIdAndDelete(req.params.id);

    if (!example) {
      return res.status(404).json(errorMessage("Example not found"));
    }

    res.status(200).json(deleteMessage("Example", example));

  } catch (error) {
    res.status(500).json(errorMessage("Something went wrong", error.message));
  }
};