import React, { useState, useEffect } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Box,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminCourseForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    courseName: "",
    mentorName: "",
    location: "",
    date: "",
  });

  const [generatedCode, setGeneratedCode] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      navigate("/login");
      return;
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generateCourseCode = () => {
    const randomPart = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    //const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    return `T-${randomPart}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const courseCode = generateCourseCode();
    setGeneratedCode(courseCode);

    try {
      const token = localStorage.getItem("authToken");
      const response = await axios.post("http://localhost:5000/api/course", {
        ...formData,
        courseCode,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert(response.data.message || "Course details and code sent successfully!");
      setFormData({ courseName: "", mentorName: "", location: "", date: "" });
    } catch (error) {
      alert(error.response?.data?.message || "Error sending course details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      maxWidth="sm"
      sx={{ mt: 6, display: "flex", justifyContent: "center" }}
    >
      <Paper
        elevation={4}
        sx={{
          p: 4,
          borderRadius: 3,
          width: "100%",
          background: "linear-gradient(135deg, #ffffff, #f7f9fb)",
        }}
      >
        <Typography
          variant="h5"
          align="center"
          gutterBottom
          fontWeight={600}
          color="#004080"
        >
          Admin Course Entry
        </Typography>

        <Typography
          variant="subtitle2"
          align="center"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Enter course details below to generate and share the course code.
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Course Name"
              name="courseName"
              value={formData.courseName}
              onChange={handleChange}
              required
              fullWidth
            />

            <TextField
              label="Mentor Name"
              name="mentorName"
              value={formData.mentorName}
              onChange={handleChange}
              required
              fullWidth
            />

            <TextField
              label="Course Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              fullWidth
            />

            <TextField
              type="date"
              label="Course Date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
          </Stack>

          <Box sx={{ mt: 3, textAlign: "center" }}>
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{
                backgroundColor: "#004080",
                "&:hover": { backgroundColor: "#002b55" },
                px: 4,
                py: 1.2,
                borderRadius: 2,
                fontWeight: 600,
              }}
            >
              {loading ? "Sending..." : "Generate & Send Code"}
            </Button>
            <Button
              variant="outlined"
              sx={{
                ml: 2,
                color: "#004080",
                borderColor: "#004080",
                "&:hover": { backgroundColor: "#f0f8ff", borderColor: "#002b55" },
                textTransform: "none",
                px: 3,
                py: 1,
                borderRadius: 2,
              }}
              onClick={() => {
                localStorage.removeItem("authToken");
                navigate("/login");
              }}
            >
              Logout
            </Button>
          </Box>

          {generatedCode && (
            <Box sx={{ mt: 3, textAlign: "center" }}>
              <Typography variant="body1" fontWeight={600} color="#004080">
                Generated Code: {generatedCode}
              </Typography>
            </Box>
          )}
        </form>
      </Paper>
    </Container>
  );
}
