import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import {
  LayoutDashboard,
  Building2,
  BookOpen,
  Users,
  GraduationCap,
  CreditCard,
  Bell,
  FileText,
  User
} from "lucide-react";
import logo from "../assets/logo.svg";

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-2 rounded-md text-sm transition
   ${
     isActive
       ? "bg-orange-600 text-white font-medium"
       : "text-gray-200 hover:bg-[#5a0a12]"
   }`;

export default function Sidebar() {

const { user } = useContext(AuthContext); // { role: "admin" | "faculty" | "student" }

  return (
    <aside className="w-64 bg-[#43040C] min-h-screen hidden md:flex flex-col">
      
      {/* Logo */}
      <div className="h-16 flex items-center gap-2 px-6 border-b border-white/10">
        <img src={logo} alt="UMS Logo" className="h-7" />
        <span className="text-white font-semibold text-lg">UMS</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">

        {/* ADMIN */}
        {user?.role === "admin" && (
          <>
            <NavLink to="/admin/dashboard" className={linkClass}>
              <LayoutDashboard size={18} /> Dashboard
            </NavLink>
            <NavLink to="/admin/departments" className={linkClass}>
              <Building2 size={18} /> Departments
            </NavLink>
            <NavLink to="/admin/courses" className={linkClass}>
              <BookOpen size={18} /> Courses
            </NavLink>
            <NavLink to="/admin/students" className={linkClass}>
              <Users size={18} /> Students
            </NavLink>
            <NavLink to="/admin/faculty" className={linkClass}>
              <GraduationCap size={18} /> Faculty
            </NavLink>
            <NavLink to="/admin/fees" className={linkClass}>
              <CreditCard size={18} /> Fees
            </NavLink>
            <NavLink to="/admin/notices" className={linkClass}>
              <Bell size={18} /> Notices
            </NavLink>
          </>
        )}

        {/* FACULTY */}
        {user?.role === "faculty" && (
          <>
            <NavLink to="/faculty/dashboard" className={linkClass}>
              <LayoutDashboard size={18} /> Dashboard
            </NavLink>
            <NavLink to="/faculty/courses" className={linkClass}>
              <BookOpen size={18} /> My Courses
            </NavLink>
            <NavLink to="/faculty/grades" className={linkClass}>
              <FileText size={18} /> Grade Entry
            </NavLink>
            <NavLink to="/faculty/profile" className={linkClass}>
              <User size={18} /> Profile
            </NavLink>
          </>
        )}

        {/* STUDENT */}
        {user?.role === "student" && (
          <>
            <NavLink to="/student/dashboard" className={linkClass}>
              <LayoutDashboard size={18} /> Dashboard
            </NavLink>
            <NavLink to="/student/courses" className={linkClass}>
              <BookOpen size={18} /> My Courses
            </NavLink>
            <NavLink to="/student/results" className={linkClass}>
              <FileText size={18} /> Results
            </NavLink>
            <NavLink to="/student/fees" className={linkClass}>
              <CreditCard size={18} /> Payment Status
            </NavLink>
          </>
        )}

      </nav>
    </aside>
  );
}
