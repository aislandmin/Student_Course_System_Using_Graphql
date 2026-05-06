// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import RequireAuth from "./components/RequireAuth.jsx";
import AppNavbar from "./components/Navbar.jsx";
import LoginPage from "./components/LoginPage.jsx";
import SignupPage from "./components/SignupPage.jsx";
import Dashboard from "./components/Dashboard.jsx";
import CoursesPage from "./components/CoursesPage.jsx";
import StudentsPage from "./components/StudentsPage.jsx";
import CourseStudentsPage from "./components/CourseStudentsPage.jsx";
import StudentCoursesPage from "./components/StudentCoursesPage.jsx";

const App = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Protected routes */}
      <Route
        path="/*"
        element={
          <RequireAuth>
            <>
              <AppNavbar />
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path="/courses/:courseId" element={<CourseStudentsPage />} />
                <Route path="/students" element={<StudentsPage />} />
                <Route path="/students/:studentId/courses" element={<StudentCoursesPage />} />
              </Routes>
            </>
          </RequireAuth>
        }
      />
    </Routes>
  );
};

export default App;