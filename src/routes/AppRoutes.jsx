import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public Pages
import LandingPage from "../pages/forpublic/LandingPage";
import LoginPage from "../pages/forpublic/LoginPage";
import RegisterPage from "../pages/forpublic/RegisterPage";
import ForgotPasswordPage from "../pages/forpublic/ForgotPasswordPage";

// Shared Pages
// import CourseDetail from "../pages/shared/CourseDetail";

// Layouts
import AdminLayout from "../layouts/AdminLayout";
import FacultyLayout from "../layouts/FacultyLayout";
import StudentLayout from "../layouts/StudentLayout";

// Route Protection
import ProtectedRoute from "../components/ProtectedRoute";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import StudentsList from "../pages/admin/StudentsList";
import StudentDetailAdmin from "../pages/admin/StudentDetail";
// import Departments from "../pages/admin/Departments";
// import CoursesListAdmin from "../pages/admin/CoursesList";
// import FacultyList from "../pages/admin/FacultyList";
// import FacultyDetailAdmin from "../pages/admin/FacultyDetail";
// import Fees from "../pages/admin/Fees";

// Faculty Pages
import FacultyDashboard from "../pages/faculty/FacultyDashboard";
// import CoursesListFaculty from "../pages/faculty/CoursesList";
// import FacultyProfile from "../pages/faculty/FacultyProfile";
// import StudentDetailFaculty from "../pages/faculty/StudentDetail";
// import FacultyNoticeboard from "../pages/faculty/FacultyNoticeboard";
// import GradeEntryPage from "../pages/faculty/GradeEntryPage";

// Student Pages
import StudentDashboard from "../pages/student/StudentDashboard";
// import CoursesListStudent from "../pages/student/CoursesList";
//import StudentProfilePage from "../pages/student/StudentProfile";
// import FacultyDetailStudent from "../pages/student/FacultyDetail";
// import ExamResultsPage from "../pages/student/ExamResultsPage";
// import FeeStatusPage from "../pages/student/FeeStatusPage";
// import StudentNoticeboard from "../pages/student/StudentNoticeboard";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminLayout /></ProtectedRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="students" element={<StudentsList />} />
          <Route path="students/:id" element={<StudentDetailAdmin />} />
          {/* <Route path="departments" element={<Departments />} /> */}
          {/* <Route path="courses" element={<CoursesListAdmin />} /> */}
          {/* <Route path="faculty" element={<FacultyList />} />
          <Route path="faculty/:id" element={<FacultyDetailAdmin />} />
          <Route path="fees" element={<Fees />} /> */}
        </Route>

        {/* Faculty Routes */}
        <Route path="/faculty" element={<ProtectedRoute requiredRole="faculty"><FacultyLayout /></ProtectedRoute>}>
          <Route index element={<FacultyDashboard />} />
          <Route path="dashboard" element={<FacultyDashboard />} />
          {/* <Route path="my-courses" element={<CoursesListFaculty />} /> */}
          {/* <Route path="profile" element={<FacultyProfile />} />
          <Route path="students/:id" element={<StudentDetailFaculty />} />
          <Route path="noticeboard" element={<FacultyNoticeboard />} />
          <Route path="grade-entry" element={<GradeEntryPage />} /> */}
        </Route>

        {/* Student Routes */}
        <Route path="/student" element={<ProtectedRoute requiredRole="student"><StudentLayout /></ProtectedRoute>}>
         <Route index element={<StudentDashboard />} />
          <Route path="dashboard" element={<StudentDashboard />} />
          {/* <Route path="my-courses" element={<CoursesListStudent />} /> */}
        {/*  <Route path="profile" element={<StudentProfilePage />} />*/}
          {/* <Route path="courses/:id" element={<CourseDetail />} /> */}
          {/* <Route path="faculty/:id" element={<FacultyDetailStudent />} />
          <Route path="exam-results" element={<ExamResultsPage />} />
          <Route path="fee-status" element={<FeeStatusPage />} />
          <Route path="noticeboard" element={<StudentNoticeboard />} /> */}
        </Route>

        {/* Shared / fallback route */}
        {/* <Route path="/courses/:id" element={<CourseDetail />} /> */}
      </Routes>
    </BrowserRouter>
  );
}
