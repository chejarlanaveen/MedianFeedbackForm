import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import React from "react";
import Feedback from "./Feedback";
import Login from "./Login";
import FeedbackTable from "./FeedbackTable";
import AdminCourseForm from "./AdminCourseForm";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("authToken");
  return token ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Feedback />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/feedbacks"
          element={
            <ProtectedRoute>
              <FeedbackTable />
            </ProtectedRoute>
          }
        />
        <Route
          path="/courseform"
          element={
            <ProtectedRoute>
              <AdminCourseForm />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
export default App;

