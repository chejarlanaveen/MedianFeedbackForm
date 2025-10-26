/* eslint-disable no-undef */
const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const Course = require("../models/Course");
const validateRequest = require("../middlewares/validateRequest");
const authenticateToken = require("../middlewares/authMiddleware");
const { getCourseByCode } = require("../controllers/courseController");

// POST /api/course → save new course
router.post(
  "/",
  authenticateToken,
  [
    body("courseName").notEmpty().withMessage("Course name is required"),
    body("mentorName").notEmpty().withMessage("Mentor name is required"),
    body("location").notEmpty().withMessage("Location is required"),
    body("date").notEmpty().withMessage("Date is required"),
    body("courseCode").notEmpty().withMessage("Course code is required"),
    validateRequest,
  ],
  async (req, res) => {
    try {
      const { courseName, mentorName, location, date, courseCode } = req.body;

      // Save to MongoDB
      const newCourse = new Course({
        courseName,
        mentorName,
        location,
        date,
        courseCode,
      });

      await newCourse.save();

      res.status(201).json({
        message: "Course details saved successfully!",
        courseCode,
      });
    } catch (error) {
      console.error("Error saving course:", error);
      res.status(500).json({ message: "Failed to save course details", error: error.message });
    }
  }
);

// GET /api/course/:code → get course by courseCode
router.get("/:code", authenticateToken, getCourseByCode);

// Optional: GET all courses
router.get("/", authenticateToken, async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch courses", error: error.message });
  }
});

module.exports = router;
