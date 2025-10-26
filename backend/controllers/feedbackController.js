/* eslint-disable no-undef */
const Feedback = require("../models/Feedback");
exports.createFeedback = async (req, res, next) => {
  try {
    const {
      title,
      name,
      empCode,
      empDept,
      empDesig,
      date,
      ratings,
      comments,
      facultyRemarks,
      hodRemarks,
      evaluationPercentage,
    } = req.body;

    // Check for existing feedback based on empCode, title, and date
    const existingFeedback = await Feedback.findOne({ empCode, title, date });
    if (existingFeedback) {
      return res.status(400).json({ success: false, message: "Feedback already submitted for this employee code, course title, and date." });
    }

    const feedback = new Feedback({
      title,
      name,
      empCode,
      empDept,
      empDesig,
      date,
      ratings,
      comments,
      facultyRemarks,
      hodRemarks,
      evaluationPercentage,
    });

    await feedback.save();

    res.status(201).json({ success: true, message: "Feedback submitted", data: feedback });
  } catch (err) {
    next(err);
  }
};

exports.getFeedbacks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page || "1", 10);
    const limit = parseInt(req.query.limit || "20", 10);
    const skip = (page - 1) * limit;

    const [total, items] = await Promise.all([
      Feedback.countDocuments({}),
      Feedback.find({}).sort({ createdAt: -1 }).skip(skip).limit(limit),
    ]);

    res.json({
      success: true,
      meta: { total, page, limit },
      data: items,
    });
  } catch (err) {
    next(err);
  }
};

exports.deleteAllFeedbacks = async (req, res, next) => {
  try {
    await Feedback.deleteMany({});
    res.json({ success: true, message: "All feedbacks deleted successfully" });
  } catch (err) {
    next(err);
  }
};

