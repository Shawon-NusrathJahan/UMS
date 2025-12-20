import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "../pages/forpublic/LandingPage";
import LoginPage from "../pages/forpublic/LoginPage";
import RegisterPage from "../pages/forpublic/RegisterPage";
import ForgotPasswordPage from "../pages/forpublic/ForgotPasswordPage";

import FacultyLayout from "../layouts/FacultyLayout";
import FacultyDashboard from "../pages/faculty/FacultyDashboard";

import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
import Students from "../pages/admin/Students";
import StudentProfile from "../pages/admin/StudentProfile";
// import Departments from "../pages/admin/Departments";
// import Courses from "../pages/admin/Courses";
// import Faculty from "../pages/admin/Faculty";
// import Fees from "../pages/admin/Fees";

export default function AppRoutes() {
    return (
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      <Route path="/faculty" element={<FacultyDashboard />} />
      <Route path="/facultyLayout" element={<FacultyLayout />} />

       <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="students" element={<Students />} />
        <Route path="students/:id" element={<StudentProfile />} />
        {/* <Route path="departments" element={<Departments />} />
        <Route path="courses" element={<Courses />} />
        <Route path="faculty" element={<Faculty />} />
        <Route path="fees" element={<Fees />} /> */}
        
      </Route>

    </Routes>
        </BrowserRouter>
    );
}
