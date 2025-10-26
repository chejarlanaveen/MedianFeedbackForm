/* eslint-disable no-undef */
const mongoose = require("mongoose");
// MongoDB URI (using environment variable or fallback)
const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://Naveen:Naveen11142003@usersfeedback.ixrk5dd.mongodb.net/?retryWrites=true&w=majority&appName=UsersFeedBack";
// Connection options (secure and modern driver features)
const options = {
  tls: true,
  serverSelectionTimeoutMS: 30000, // 30 seconds
  maxPoolSize: 10,
  socketTimeoutMS: 45000,
};

// Connect to MongoDB (single default connection for all models)
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI, options);
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
};
// Export the single connection and connect function
module.exports = { connectDB, connection: mongoose.connection };