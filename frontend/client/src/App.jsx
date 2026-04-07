import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";

import Navbar from "./components/Navbar.jsx";

// Pages
import Home from "./pages/Home.jsx";
import Jobs from "./pages/Jobs.jsx";
import RecommendedJobs from "./pages/RecommendedJobs.jsx";
import JobDetails from "./pages/JobDetails.jsx";
import Login from "./pages/Login.jsx";
import UserRegister from "./pages/UserRegister.jsx";
import RecruiterRegister from "./pages/RecruiterRegister.jsx";
import Profile from "./pages/Profile.jsx";      // Edit profile page
import MyProfile from "./pages/MyProfile.jsx";  // View profile page
import SavedJobs from "./pages/SavedJobs.jsx";
import AppliedJobs from "./pages/AppliedJobs.jsx";
import JobApplicationForm from "./pages/JobApplicationForm.jsx"; // Import JobApplicationForm
import ChangePassword from "./pages/ChangePassword.jsx";
import LearnMore from "./pages/LearnMore.jsx";
import AboutUs from "./pages/AboutUs.jsx";

// Recruiter Pages
import RecruiterDashboard from "./pages/RecruiterDashboard.jsx";
import PostJob from "./pages/PostJob.jsx";
import JobApplicants from "./pages/JobApplicants.jsx";
import ChatPage from "./pages/ChatPage.jsx";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard.jsx";

import { AuthContext } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  const { token } = useContext(AuthContext);

  return (
    <div style={{ backgroundColor: "#F8FAFC", minHeight: "100vh" }}>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/learn-more" element={<LearnMore />} />
        <Route
          path="/login"
          element={token ? <Navigate to="/jobs" replace /> : <Login />}
        />
        <Route
          path="/register/user"
          element={token ? <Navigate to="/jobs" replace /> : <UserRegister />}
        />
        <Route
          path="/register/recruiter"
          element={token ? <Navigate to="/jobs" replace /> : <RecruiterRegister />}
        />

        {/* Protected Routes */}
        <Route
          path="/jobs"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <Jobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jobs/:id"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <JobDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jobs/:id/apply"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <JobApplicationForm />
            </ProtectedRoute>
          }
        />

        {/* Profile Pages */}
        <Route
          path="/my-profile"
          element={token ? <MyProfile /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/profile/edit"
          element={token ? <Profile /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/change-password"
          element={token ? <ChangePassword /> : <Navigate to="/login" replace />}
        />

        {/* Jobs-related pages */}
        <Route
          path="/recommended-jobs"
          element={token ? <RecommendedJobs /> : <Navigate to="/login" />}
        />
        <Route
          path="/applied-jobs"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <AppliedJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/saved-jobs"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <SavedJobs />
            </ProtectedRoute>
          }
        />

        {/* Recruiter Routes */}
        <Route
          path="/recruiter/dashboard"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <RecruiterDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter/post-job"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <PostJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter/jobs/:jobId/applicants"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <JobApplicants />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chat/:applicationId"
          element={
            <ProtectedRoute allowedRoles={["recruiter", "user"]}>
              <ChatPage />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}  
