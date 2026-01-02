const mongoose = require("mongoose");

const connectdb = async () => {
    try {
        // Mongo DB
        await mongoose.connect(
            ``,
        );
        console.log("mongodb connect is successfully");
    } catch (error) {
        console.log(error);
    }
};

module.exports = connectdb;