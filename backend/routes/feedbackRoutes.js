/* eslint-disable no-undef */
const express = require("express");
const { body } = require("express-validator");
const feedbackController = require("../controllers/feedbackController");
const validateRequest = require("../middlewares/validateRequest");
const authenticateToken = require("../middlewares/authMiddleware");
const Feedback = require("../models/Feedback");

const router = express.Router();

// ✅ Validation rules (all required)
const feedbackValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 300 }),

  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ max: 200 }),

  body("empCode")
    .trim()
    .notEmpty()
    .withMessage("Employee Code is required")
    .isLength({ max: 100 }),

  body("empDept")
    .trim()
    .notEmpty()
    .withMessage("Employee Department is required")
    .isLength({ max: 200 }),

  body("empDesig")
    .trim()
    .notEmpty()
    .withMessage("Employee Designation is required")
    .isLength({ max: 200 }),

  body("date")
    .trim()
    .notEmpty()
    .withMessage("Date is required")
    .isLength({ max: 50 }),

  // ✅ Ratings (all required and between 1–5)
  body("ratings")
    .notEmpty()
    .isObject()
    .withMessage("Ratings are required"),

  body("ratings.structure")
    .notEmpty()
    .withMessage("Structure rating is required")
    .isInt({ min: 1, max: 5 })
    .withMessage("Structure rating must be between 1 and 5"),

  body("ratings.relevance")
    .notEmpty()
    .withMessage("Relevance rating is required")
    .isInt({ min: 1, max: 5 })
    .withMessage("Relevance rating must be between 1 and 5"),

  body("ratings.clarity")
    .notEmpty()
    .withMessage("Clarity rating is required")
    .isInt({ min: 1, max: 5 })
    .withMessage("Clarity rating must be between 1 and 5"),

  body("ratings.interaction")
    .notEmpty()
    .withMessage("Interaction rating is required")
    .isInt({ min: 1, max: 5 })
    .withMessage("Interaction rating must be between 1 and 5"),

  body("ratings.pace")
    .notEmpty()
    .withMessage("Pace rating is required")
    .isInt({ min: 1, max: 5 })
    .withMessage("Pace rating must be between 1 and 5"),

  body("evaluationPercentage")
    .notEmpty()
    .withMessage("Evaluation Percentage is required")
    .isFloat({ min: 0, max: 100 })
    .withMessage("Evaluation Percentage must be between 0 and 100"),

  body("comments")
    .trim()
    .notEmpty()
    .withMessage("Comments are required")
    .isLength({ max: 2000 }),

  body("facultyRemarks")
    .trim()
    .notEmpty()
    .withMessage("Faculty Remarks are required")
    .isLength({ max: 2000 }),

  body("hodRemarks")
    .trim()
    .notEmpty()
    .withMessage("HOD Remarks are required")
    .isLength({ max: 2000 }),

  validateRequest,
];

// ✅ POST /api/feedback
router.post("/", feedbackValidation, feedbackController.createFeedback);

// ✅ GET /api/feedback
router.get("/", authenticateToken, feedbackController.getFeedbacks);

// ✅ DELETE /api/feedback/deleteAll
router.delete("/deleteAll", authenticateToken, feedbackController.deleteAllFeedbacks);

module.exports = router;
