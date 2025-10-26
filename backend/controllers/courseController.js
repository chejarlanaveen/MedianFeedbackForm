/* eslint-disable no-undef */
const Course = require("../models/Course");

// Get course by courseCode
const getCourseByCode = async (req, res) => {
  try {
    const { code } = req.params;
    const course = await Course.findOne({ courseCode: code });

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json(course);
  } catch (error) {
    console.error("Error fetching course:", error);
    res.status(500).json({ message: "Failed to fetch course", error: error.message });
  }
};

module.exports = {
  getCourseByCode,
};
