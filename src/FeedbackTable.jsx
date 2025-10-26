// import React, { useState, useEffect } from "react";
// import {
//   Container,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   TextField,
//   Grid,
// } from "@mui/material";
// import dayjs from "dayjs";
// import axios from "axios";

// const FeedbackTable = () => {
//   const [feedbacks, setFeedbacks] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   useEffect(() => {
//     const fetchFeedbacks = async () => {
//       try {
//         const token = localStorage.getItem("authToken");
//         const res = await axios.get("http://localhost:5000/api/feedback", {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });
//         setFeedbacks(res.data.data || res.data);
//       } catch (error) {
//         console.error("Error fetching feedback data:", error);
//       }
//     };

//     fetchFeedbacks();
//   }, []);

//   // Filter by name/empCode and date range
//   const filteredFeedbacks = feedbacks.filter((fb) => {
//     const searchMatch =
//       fb.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       fb.empCode?.toLowerCase().includes(searchTerm.toLowerCase());

//     const fbDate = dayjs(fb.date);
//     const start = startDate ? dayjs(startDate) : null;
//     const end = endDate ? dayjs(endDate) : null;

//     const dateMatch =
//       (!start || fbDate.isAfter(start.subtract(1, "day"))) &&
//       (!end || fbDate.isBefore(end.add(1, "day")));

//     return searchMatch && dateMatch;
//   });

//   return (
//     <Container maxWidth="xl" sx={{ mt: 4, mb: 6 }}>
//       {/* Page Title */}
//       <Typography
//         variant="h5"
//         align="center"
//         gutterBottom
//         fontWeight="bold"
//         color="#004080"
//       >
//         Feedback Records
//       </Typography>

//       {/* Search + Date Filters */}
//       <Grid container spacing={2} justifyContent="center" sx={{ mb: 3 }}>
//         <Grid item xs={12} sm={4} md={3}>
//           <TextField
//             fullWidth
//             label="Search by Name or Employee Code"
//             variant="outlined"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </Grid>
//         <Grid item xs={6} sm={4} md={2}>
//           <TextField
//             fullWidth
//             label="From Date"
//             type="date"
//             value={startDate}
//             onChange={(e) => setStartDate(e.target.value)}
//             InputLabelProps={{ shrink: true }}
//           />
//         </Grid>
//         <Grid item xs={6} sm={4} md={2}>
//           <TextField
//             fullWidth
//             label="To Date"
//             type="date"
//             value={endDate}
//             onChange={(e) => setEndDate(e.target.value)}
//             InputLabelProps={{ shrink: true }}
//           />
//         </Grid>
//       </Grid>

//       {/* Record Count */}
//       <Typography variant="subtitle1" sx={{ mb: 2, textAlign: "center" }}>
//         Total Records: <strong>{filteredFeedbacks.length}</strong>
//       </Typography>

//       {/* Feedback Table */}
//       <TableContainer
//         component={Paper}
//         sx={{
//           width: "100%",
//           overflowX: "auto",
//           boxShadow: 3,
//           borderRadius: 2,
//         }}
//       >
//         <Table stickyHeader size="small">
//           {/* ✅ Table Header (Visible & Sticky) */}
//           <TableHead>
//             <TableRow sx={{ backgroundColor: "#003366" }}>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Name</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Title</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Emp Code</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Dept</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Designation</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Date</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Structure</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Relevance</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Clarity</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Interaction</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Pace</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Evaluation %</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Comments</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>Faculty Remarks</TableCell>
//               <TableCell sx={{ color: "black", fontWeight: 600 }}>HOD Remarks</TableCell>
//             </TableRow>
//           </TableHead>

//           {/* Table Body */}
//           <TableBody>
//             {filteredFeedbacks.length > 0 ? (
//               filteredFeedbacks.map((fb) => (
//                 <TableRow
//                   key={fb._id}
//                   sx={{
//                     "&:nth-of-type(odd)": { backgroundColor: "#f9fafb" },
//                     "&:hover": { backgroundColor: "#eef3f9" },
//                   }}
//                 >
//                   <TableCell>{fb.name}</TableCell>
//                   <TableCell>{fb.title}</TableCell>
//                   <TableCell>{fb.empCode}</TableCell>
//                   <TableCell>{fb.empDept}</TableCell>
//                   <TableCell>{fb.empDesig}</TableCell>
//                   <TableCell>
//                     {fb.date ? dayjs(fb.date).format("YYYY-MM-DD") : ""}
//                   </TableCell>
//                   <TableCell>{fb.ratings?.structure}</TableCell>
//                   <TableCell>{fb.ratings?.relevance}</TableCell>
//                   <TableCell>{fb.ratings?.clarity}</TableCell>
//                   <TableCell>{fb.ratings?.interaction}</TableCell>
//                   <TableCell>{fb.ratings?.pace}</TableCell>
//                   <TableCell>{fb.evaluationPercentage}%</TableCell>
//                   <TableCell>{fb.comments}</TableCell>
//                   <TableCell>{fb.facultyRemarks}</TableCell>
//                   <TableCell>{fb.hodRemarks}</TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={15} align="center">
//                   No feedbacks found for the selected filters.
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </Container>
//   );
// };

// export default FeedbackTable;


import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  CircularProgress,
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Slide,
  TextField,
  Grid,
} from "@mui/material";
import axios from "axios";
import FileSaver from "file-saver";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";

// 🔹 Smooth slide-up animation for popups
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function FeedbackTable() {
  const navigate = useNavigate();
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [openNoData, setOpenNoData] = useState(false); // popup for empty data
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      navigate("/login");
      return;
    }
  }, [navigate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const response = await axios.get("http://localhost:5000/api/feedback", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setFeedbacks(response.data.data || []);
      } catch (error) {
        console.error("Error fetching feedbacks:", error);
        if (error.response?.status === 401 || error.response?.status === 403) {
          localStorage.removeItem("authToken");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  // Filter by name/empCode and date range
  const filteredFeedbacks = feedbacks.filter((fb) => {
    const searchMatch =
      fb.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fb.empCode?.toLowerCase().includes(searchTerm.toLowerCase());

    const fbDate = dayjs(fb.date);
    const start = startDate ? dayjs(startDate) : null;
    const end = endDate ? dayjs(endDate) : null;

    const dateMatch =
      (!start || fbDate.isAfter(start.subtract(1, "day"))) &&
      (!end || fbDate.isBefore(end.add(1, "day")));

    return searchMatch && dateMatch;
  });

  // 📄 Generate Excel report
  const handleGenerateReport = async () => {
    if (!feedbacks || feedbacks.length === 0) {
      // 🧭 show "no data" popup instead of downloading
      setOpenNoData(true);
      return;
    }

    try {
      const token = localStorage.getItem("authToken");
      const response = await axios.get(
        "http://localhost:5000/api/feedback/report",
        {
          responseType: "blob",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      FileSaver.saveAs(blob, "Feedback_Report.xlsx");

      // 🧭 Open delete confirmation popup
      setOpenConfirm(true);
    } catch (error) {
      alert(error.response?.data?.message || "Error generating report");
    }
  };

  // 🗑️ Delete all feedbacks
  const handleDeleteAll = async () => {
    try {
      const token = localStorage.getItem("authToken");
      await axios.delete("http://localhost:5000/api/feedback/deleteAll", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setFeedbacks([]);
      setOpenConfirm(false);
      alert("All feedback records deleted successfully!");
    } catch (error) {
      alert("Error deleting data");
      console.error(error);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
      <Paper
        elevation={6}
        sx={{
          p: 3,
          borderRadius: "16px",
          backgroundColor: "#f8fbff",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <Typography
          variant="h5"
          align="center"
          sx={{
            color: "#003366",
            fontWeight: 700,
            mb: 3,
            fontFamily: "Poppins, sans-serif",
          }}
        >
          Feedback Summary
        </Typography>

        {/* Search + Date Filters */}
        <Grid container spacing={2} justifyContent="center" sx={{ mb: 3 }}>
          <Grid item xs={12} sm={4} md={3}>
            <TextField
              fullWidth
              label="Search by Name or Employee Code"
              variant="outlined"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={2}>
            <TextField
              fullWidth
              label="From Date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={2}>
            <TextField
              fullWidth
              label="To Date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
        </Grid>

        {/* Record Count */}
        <Typography variant="subtitle1" sx={{ mb: 2, textAlign: "center" }}>
          Total Records: <strong>{filteredFeedbacks.length}</strong>
        </Typography>

        {/* Buttons */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mb: 2 }}>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#004080",
              "&:hover": { backgroundColor: "#002b55" },
              textTransform: "none",
              px: 3,
              py: 1,
              borderRadius: "10px",
            }}
            onClick={() => navigate("/courseform")}
          >
            Generate Course Code
          </Button>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#004080",
              "&:hover": { backgroundColor: "#002b55" },
              textTransform: "none",
              px: 3,
              py: 1,
              borderRadius: "10px",
            }}
            onClick={handleGenerateReport}
          >
            Generate XLSX Report
          </Button>
          <Button
            variant="outlined"
            sx={{
              color: "#004080",
              borderColor: "#004080",
              "&:hover": { backgroundColor: "#f0f8ff", borderColor: "#002b55" },
              textTransform: "none",
              px: 3,
              py: 1,
              borderRadius: "10px",
            }}
            onClick={() => {
              localStorage.removeItem("authToken");
              navigate("/login");
            }}
          >
            Logout
          </Button>
        </Box>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer
            component={Paper}
            sx={{
              borderRadius: "12px",
              overflowX: "auto",
            }}
          >
            <Table stickyHeader>
           <TableHead>
             <TableRow sx={{ backgroundColor: "#003366" }}>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Name</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Title</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Emp Code</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Dept</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Designation</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Date</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Structure</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Relevance</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Clarity</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Interaction</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Pace</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Evaluation %</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Comments</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>Faculty Remarks</TableCell>
               <TableCell sx={{ color: "black", fontWeight: 600 }}>HOD Remarks</TableCell>
             </TableRow>
           </TableHead>
              <TableBody>
                {filteredFeedbacks.length > 0 ? (
                  filteredFeedbacks.map((fb, index) => (
                    <TableRow
                      key={index}
                      hover
                      sx={{
                        "&:hover": { backgroundColor: "#f1f6ff" },
                      }}
                    >
                      <TableCell>{fb.name}</TableCell>
                      <TableCell>{fb.title}</TableCell>
                      <TableCell>{fb.empCode}</TableCell>
                      <TableCell>{fb.empDept}</TableCell>
                      <TableCell>{fb.empDesig}</TableCell>
                      <TableCell>{fb.date ? dayjs(fb.date).format("YYYY-MM-DD") : ""}</TableCell>
                      <TableCell>{fb.ratings?.structure}</TableCell>
                      <TableCell>{fb.ratings?.relevance}</TableCell>
                      <TableCell>{fb.ratings?.clarity}</TableCell>
                      <TableCell>{fb.ratings?.interaction}</TableCell>
                      <TableCell>{fb.ratings?.pace}</TableCell>
                      <TableCell>{fb.evaluationPercentage}%</TableCell>
                      <TableCell>{fb.comments}</TableCell>
                      <TableCell>{fb.facultyRemarks}</TableCell>
                      <TableCell>{fb.hodRemarks}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={15} align="center">
                      No feedbacks found for the selected filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* 🧭 Confirmation popup for delete */}
      <Dialog
        open={openConfirm}
        TransitionComponent={Transition}
        keepMounted
        onClose={() => setOpenConfirm(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
            textAlign: "center",
            backgroundColor: "#004080",
            color: "white",
            fontFamily: "Poppins, sans-serif",
          }}
        >
          Confirm Deletion
        </DialogTitle>
        <DialogContent sx={{ textAlign: "center", py: 3 }}>
          <DialogContentText sx={{ fontSize: "16px", color: "#333" }}>
            The Excel report has been generated successfully.
            <br />
            <strong>Do you want to delete all feedback data from the database?</strong>
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
          <Button
            onClick={() => setOpenConfirm(false)}
            sx={{
              backgroundColor: "#ccc",
              color: "#000",
              "&:hover": { backgroundColor: "#b3b3b3" },
              borderRadius: "8px",
              px: 3,
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDeleteAll}
            sx={{
              backgroundColor: "#d32f2f",
              color: "white",
              "&:hover": { backgroundColor: "#a30000" },
              borderRadius: "8px",
              px: 3,
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* ⚠️ Popup for no data */}
      <Dialog
        open={openNoData}
        TransitionComponent={Transition}
        keepMounted
        onClose={() => setOpenNoData(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
            textAlign: "center",
            backgroundColor: "#ff9800",
            color: "white",
            fontFamily: "Poppins, sans-serif",
          }}
        >
          No Data Available
        </DialogTitle>
        <DialogContent sx={{ textAlign: "center", py: 3 }}>
          <DialogContentText sx={{ fontSize: "16px", color: "#333" }}>
            There is no feedback information in the database.
            <br />
            Please collect feedback before generating a report.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
          <Button
            onClick={() => setOpenNoData(false)}
            sx={{
              backgroundColor: "#004080",
              color: "white",
              "&:hover": { backgroundColor: "#002b55" },
              borderRadius: "8px",
              px: 4,
            }}
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

