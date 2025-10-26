/* eslint-disable no-undef */
const mongoose = require("mongoose");
const { connection } = require("../config/db");

// Ratings sub-schema (all required)
const RatingsSchema = new mongoose.Schema(
  {
    structure: { type: Number, required: true, min: 1, max: 5 },
    relevance: { type: Number, required: true, min: 1, max: 5 },
    clarity: { type: Number, required: true, min: 1, max: 5 },
    interaction: { type: Number, required: true, min: 1, max: 5 },
    pace: { type: Number, required: true, min: 1, max: 5 },
  },
  { _id: false }
);

// Main Feedback schema
const FeedbackSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 300 },
    name: { type: String, required: true, trim: true, maxlength: 200 },
    empCode: { type: String, required: true, trim: true, maxlength: 100 },
    empDept: { type: String, required: true, trim: true, maxlength: 200 },
    empDesig: { type: String, required: true, trim: true, maxlength: 200 },
    date: { type: String, required: true, trim: true },
    ratings: { type: RatingsSchema, required: true },
    evaluationPercentage: { type: Number, required: true, min: 0, max: 100 },
    comments: { type: String, required: true, trim: true, maxlength: 2000 },
    facultyRemarks: { type: String, required: true, trim: true, maxlength: 2000 },
    hodRemarks: { type: String, required: true, trim: true, maxlength: 2000 },
    createdAt: { type: Date, default: Date.now },
  },
  { collection: "feedbacks" }
);

const Feedback = connection.model("Feedback", FeedbackSchema);
module.exports = Feedback;
