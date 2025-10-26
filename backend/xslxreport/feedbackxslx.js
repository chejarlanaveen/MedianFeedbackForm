/* eslint-disable no-undef */
const express = require("express");
const ExcelJS = require("exceljs");
const Feedback = require("../models/Feedback");
const authenticateToken = require("../middlewares/authMiddleware");

const router = express.Router();

// 🧾 GET route to generate Excel
router.get("/report", authenticateToken, async (req, res) => {
  try {
    const feedbacks = await Feedback.find().lean();

    if (!feedbacks.length) {
      return res.status(404).json({ message: "No feedbacks found" });
    }

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Feedback Report");

    // 🧱 Define columns
    worksheet.columns = [
      { header: "Title", key: "title", width: 30 },
      { header: "Name", key: "name", width: 25 },
      { header: "Emp Code", key: "empCode", width: 15 },
      { header: "Emp Dept", key: "empDept", width: 20 },
      { header: "Emp Desig", key: "empDesig", width: 20 },
      { header: "Date", key: "date", width: 15 },
      { header: "Structure", key: "structure", width: 15 },
      { header: "Relevance", key: "relevance", width: 15 },
      { header: "Clarity", key: "clarity", width: 15 },
      { header: "Interaction", key: "interaction", width: 15 },
      { header: "Pace", key: "pace", width: 15 },
      { header: "Evaluation %", key: "evaluationPercentage", width: 15 },
      { header: "Comments", key: "comments", width: 40 },
      { header: "Faculty Remarks", key: "facultyRemarks", width: 25 },
      { header: "HOD Remarks", key: "hodRemarks", width: 25 },
    ];

    // 🧩 Add data
    feedbacks.forEach((fb) => {
      worksheet.addRow({
        title: fb.title,
        name: fb.name,
        empCode: fb.empCode,
        empDept: fb.empDept,
        empDesig: fb.empDesig,
        date: fb.date,
        structure: fb.ratings?.structure,
        relevance: fb.ratings?.relevance,
        clarity: fb.ratings?.clarity,
        interaction: fb.ratings?.interaction,
        pace: fb.ratings?.pace,
        evaluationPercentage: fb.evaluationPercentage,
        comments: fb.comments,
        facultyRemarks: fb.facultyRemarks,
        hodRemarks: fb.hodRemarks,
      });
    });

    // 📄 Prepare download
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader("Content-Disposition", "attachment; filename=Feedback_Report.xlsx");

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({ message: "Error generating report", error: error.message });
  }
});

module.exports = router;
