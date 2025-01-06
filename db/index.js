const mongoose = require("mongoose");

module.exports.connectDB = async () => {
    try {
        const mongoURI = "mongodb://localhost:27017/new_backend";
        await mongoose.connect(mongoURI);
        console.log("MongoDB connected successfully!");
    } catch (error) {
        console.error("MongoDB connection error:", error);
    }
};
