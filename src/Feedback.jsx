import React, { useState, useEffect } from "react";
 import Logo from "./assets/Logo.png";
import {
  Container,
  TextField,
  Typography,
  Button,
  Radio,
  Paper,
  Box,
  Divider,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import axios from "axios";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";

export default function Feedback() {
  const navigate = useNavigate();

  const [courseCode, setCourseCode] = useState("");
  const [courseDetails, setCourseDetails] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    name: "",
    empCode: "",
    empDept: "",
    empDesig: "",
    date: dayjs().format("DD-MM-YYYY"),
    ratings: {
      structure: "",
      relevance: "",
      clarity: "",
      interaction: "",
      pace: "",
    },
    comments: "",
    facultyRemarks: "",
    hodRemarks: "",
  });

  const [evaluationPercentage, setEvaluationPercentage] = useState(0);

  useEffect(() => {
    const ratings = Object.values(formData.ratings).filter((r) => r !== "");
    if (ratings.length > 0) {
      const total = ratings.reduce((sum, rating) => sum + parseInt(rating), 0);
      const percentage = ((total / 25) * 100).toFixed(2);
      setEvaluationPercentage(percentage);
    } else {
      setEvaluationPercentage(0);
    }
  }, [formData.ratings]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (
      ["structure", "relevance", "clarity", "interaction", "pace"].includes(name)
    ) {
      setFormData((prev) => ({
        ...prev,
        ratings: { ...prev.ratings, [name]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleCourseCodeChange = async (e) => {
    const code = e.target.value;
    setCourseCode(code);
    if (code.trim()) {
      try {
        const response = await axios.get(`http://localhost:5000/api/course/${code}`);
        const course = response.data;
        setCourseDetails(course);
        // Populate form fields with course details
        setFormData((prev) => ({
          ...prev,
          title: course.courseName || prev.title,
          date: course.date || prev.date,
        }));
      } catch (error) {
        console.error("Error fetching course:", error);
        setCourseDetails(null);
      }
    } else {
      setCourseDetails(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const submitData = {
      ...formData,
      evaluationPercentage,
    };

    try {
      const response = await axios.post(
        "http://localhost:5000/api/feedback",
        submitData
      );
      alert(response.data.message || "Feedback submitted successfully!");
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || "Error submitting feedback");
    }
  };

  const ratingParameters = [
    { key: "structure", label: "Structure of the program" },
    { key: "relevance", label: "Relevance of content" },
    { key: "clarity", label: "Clarity of presentation" },
    { key: "interaction", label: "Interaction & engagement" },
    { key: "pace", label: "Pace and time management" },
  ];

  return (
    <Container
      maxWidth="lg"
      sx={{
        mt: 4,
        mb: 4,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          borderRadius: "16px",
          width: "100%",
          maxWidth: "700px",
          background: "linear-gradient(135deg, #ffffff, #f7f9fb)",
        }}
      >
        {/* Header with Logo */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <img
            src={Logo}
            alt="Meiden Logo"
            style={{ width: "150px", height: "auto", marginBottom: "1rem" }}
          />
          <Typography
            variant="h5"
            fontWeight={600}
            color="#003366"
            gutterBottom
            sx={{ fontSize: { xs: "1.25rem", sm: "1.5rem" } }}
          >
            Meiden T&D (India) Ltd
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Training Feedback Form
          </Typography>
          <Divider sx={{ mt: 2, borderColor: "#004080" }} />
        </Box>

        {/* Course Code Input */}
        <Grid container spacing={2} sx={{ alignItems: "center", mb: 2 }}>
          <Grid item xs={12}>
            <TextField
              label="Enter Course Code"
              placeholder="Enter course code"
              fullWidth
              value={courseCode}
              onChange={handleCourseCodeChange}
              size="medium"
              InputProps={{ sx: { height: 50, fontSize: "0.95rem" } }}
            />
          </Grid>
        </Grid>

        {/* Course Details Display */}
        {courseDetails && (
          <Box sx={{ mb: 3, p: 2, backgroundColor: "#f0f8ff", borderRadius: "8px", border: "1px solid #004080" }}>
            <Typography variant="h6" sx={{ color: "#004080", fontWeight: 600, mb: 1 }}>
              Course Details
            </Typography>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              <strong>Course Name:</strong> {courseDetails.courseName}
            </Typography>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              <strong>Mentor Name:</strong> {courseDetails.mentorName}
            </Typography>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              <strong>Location:</strong> {courseDetails.location}
            </Typography>
            <Typography variant="body2">
              <strong>Date:</strong> {courseDetails.date}
            </Typography>
          </Box>
        )}

        {/* Section A */}
        <Typography
          variant="h6"
          sx={{
            mt: 2,
            mb: 2,
            color: "#004080",
            fontWeight: 600,
            fontSize: { xs: "1rem", sm: "1.25rem" },
          }}
        >
          Section A: Basic Information
        </Typography>

        <Grid container spacing={2} sx={{ alignItems: "center", mb: 2 }}>
          <Grid item xs={12}>
            <TextField
              label="Title of the Program"
              placeholder="Enter the title of the program"
              fullWidth
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              size="medium"
              InputProps={{ sx: { height: 50, fontSize: "0.95rem" } }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              label="Name"
              placeholder="Enter your full name"
              fullWidth
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              size="medium"
              InputProps={{ sx: { height: 50, fontSize: "0.95rem" } }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              label="Employee Code"
              placeholder="Enter employee code"
              fullWidth
              name="empCode"
              value={formData.empCode}
              onChange={handleChange}
              size="medium"
              InputProps={{ sx: { height: 50, fontSize: "0.95rem" } }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              label="Department"
              placeholder="Enter your department"
              fullWidth
              name="empDept"
              value={formData.empDept}
              onChange={handleChange}
              size="medium"
              InputProps={{ sx: { height: 50, fontSize: "0.95rem" } }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Designation"
              placeholder="Enter your designation"
              fullWidth
              name="empDesig"
              value={formData.empDesig}
              onChange={handleChange}
              size="medium"
              InputProps={{ sx: { height: 50, fontSize: "0.95rem" } }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Date"
              fullWidth
              name="date"
              value={formData.date}
              onChange={handleChange}
              size="medium"
              InputProps={{ sx: { height: 50, fontSize: "0.95rem" } }}
            />
          </Grid>
        </Grid>

        {/* Section B */}
        <Typography
          variant="h6"
          sx={{
            mt: 4,
            mb: 2,
            color: "#004080",
            fontWeight: 600,
            fontSize: { xs: "1rem", sm: "1.25rem" },
          }}
        >
          Section B: Rating Parameters
        </Typography>

        <TableContainer component={Paper} sx={{ boxShadow: 2, mb: 2 }}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#003366" }}>
                <TableCell
                  sx={{
                    color: "white",
                    fontWeight: 600,
                    fontSize: { xs: "0.75rem", sm: "0.875rem" },
                  }}
                >
                  Parameter
                </TableCell>
                {["1", "2", "3", "4", "5"].map((val, i) => (
                  <TableCell
                    key={i}
                    align="center"
                    sx={{
                      color: "white",
                      fontWeight: 600,
                      fontSize: { xs: "0.7rem", sm: "0.875rem" },
                    }}
                  >
                    {["Very Poor", "Poor", "Good", "Very Good", "Excellent"][i]} ({val})
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {ratingParameters.map((param, index) => (
                <TableRow
                  key={param.key}
                  sx={{
                    backgroundColor: index % 2 === 0 ? "#f9fafb" : "white",
                    "&:hover": { backgroundColor: "#f1f5f9" },
                  }}
                >
                  <TableCell sx={{ fontWeight: 500 }}>
                    {param.label}
                  </TableCell>
                  {[1, 2, 3, 4, 5].map((val) => (
                    <TableCell key={val} align="center">
                      <Radio
                        name={param.key}
                        value={val}
                        checked={formData.ratings[param.key] === String(val)}
                        onChange={handleChange}
                        sx={{
                          color: "#004080",
                          padding: { xs: "4px", sm: "9px" },
                          "& .MuiSvgIcon-root": {
                            fontSize: { xs: "1rem", sm: "1.5rem" },
                          },
                        }}
                      />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Section C */}
        <Typography
          variant="h6"
          sx={{
            mt: 4,
            mb: 1,
            color: "#004080",
            fontWeight: 600,
            fontSize: { xs: "1rem", sm: "1.25rem" },
          }}
        >
          Section C: Overall Comments
        </Typography>
        <Typography variant="body2" sx={{ mb: 1, color: "text.secondary" }}>
          Please share your feedback about the program:
        </Typography>
        <TextField
          placeholder="Your suggestions, positives, areas of improvement..."
          fullWidth
          multiline
          rows={3}
          name="comments"
          value={formData.comments}
          onChange={handleChange}
          sx={{ backgroundColor: "#f9fafb", borderRadius: "8px" }}
        />

        {/* Section D */}
        <Typography
          variant="h6"
          sx={{
            mt: 4,
            mb: 2,
            color: "#004080",
            fontWeight: 600,
            fontSize: { xs: "1rem", sm: "1.25rem" },
          }}
        >
          Section D: Review and Approval
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
              Review Remarks by Faculty (Date & Signature):
            </Typography>
            <TextField
              placeholder="Faculty remarks..."
              fullWidth
              multiline
              rows={2}
              name="facultyRemarks"
              value={formData.facultyRemarks}
              onChange={handleChange}
              sx={{ backgroundColor: "#f9fafb", borderRadius: "8px" }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
              Review Remarks by HOD (Date & Signature):
            </Typography>
            <TextField
              placeholder="HOD remarks..."
              fullWidth
              multiline
              rows={2}
              name="hodRemarks"
              value={formData.hodRemarks}
              onChange={handleChange}
              sx={{ backgroundColor: "#f9fafb", borderRadius: "8px" }}
            />
          </Grid>
        </Grid>

        {/* Evaluation */}
        <Box sx={{ mt: 3 }}>
          <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
            % of Evaluation (based on ratings out of 25):
          </Typography>
          <TextField
            value={
              evaluationPercentage > 0
                ? `${evaluationPercentage}%`
                : "Calculated automatically"
            }
            fullWidth
            disabled
            sx={{
              backgroundColor: "#e5e7eb",
              borderRadius: "8px",
              "& .MuiInputBase-input": {
                color: evaluationPercentage > 0 ? "#004080" : "text.secondary",
                fontWeight: evaluationPercentage > 0 ? 600 : 400,
              },
            }}
          />
        </Box>

        {/* Submit + View Feedback Buttons */}
        <Box
          sx={{
            mt: 4,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
          }}
        >
          <Button
            variant="contained"
            fullWidth
            sx={{
              py: 1.5,
              backgroundColor: "#004080",
              "&:hover": { backgroundColor: "#002b55" },
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "1rem",
              textTransform: "none",
            }}
            onClick={handleSubmit}
          >
            Submit Feedback
          </Button>

          <Button
            variant="outlined"
            fullWidth
            sx={{
              py: 1.5,
              borderColor: "#004080",
              color: "#004080",
              fontWeight: 600,
              fontSize: "1rem",
              textTransform: "none",
            }}
            onClick={() => navigate("/login")}
          >
            View Feedbacks
          </Button>
        </Box>

        {/* Footer */}
        <Box
          sx={{
            mt: 4,
            pt: 2,
            borderTop: "1px solid #e5e7eb",
            textAlign: "center",
          }}
        >
        </Box>
      </Paper>
    </Container>
  );
}
