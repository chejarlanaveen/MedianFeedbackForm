/* eslint-disable no-undef */
const mongoose = require("mongoose");
const { connection } = require("../config/db");

const courseSchema = new mongoose.Schema({
  courseName: { type: String, required: true },
  mentorName: { type: String, required: true },
  location: { type: String, required: true },
  date: { type: String, required: true },
  courseCode: { type: String, required: true, unique: true },
}, { timestamps: true });

const Course = connection.model("Course", courseSchema);
module.exports = Course;
