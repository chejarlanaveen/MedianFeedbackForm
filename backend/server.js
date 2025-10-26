/* eslint-disable no-undef */
require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const compression = require("compression");
const cors = require("cors");
const { connectDB } = require("./config/db");
const feedbackRoutes = require("./routes/feedbackRoutes");
const userlogin = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const xlsxReportRoutes = require("./xslxreport/feedbackxslx");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

// Connect to MongoDB
connectDB();

// --------------------
// Middleware
// --------------------
app.use(helmet());
app.use(compression());
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// --------------------
// Routes
// --------------------
app.use("/api/feedback", feedbackRoutes);
app.use("/api/auth", userlogin);
app.use("/api/course", courseRoutes);
app.use("/api/feedback", xlsxReportRoutes);

// Error handler
app.use(errorHandler);

// --------------------
// Start server
// --------------------
const PORT = parseInt(process.env.PORT || "5000", 10);
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
