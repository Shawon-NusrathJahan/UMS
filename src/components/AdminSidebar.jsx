import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  BookOpen,
  Users,
  GraduationCap,
  CreditCard,
  Bell
} from "lucide-react";

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition
   ${isActive ? "bg-slate-100 text-slate-900 font-medium" : "text-slate-600 hover:bg-slate-50"}`;

export default function AdminSidebar() {
  return (
    <aside className="w-64 bg-white border-r hidden md:flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b">
        <GraduationCap className="text-indigo-600" />
        <span className="ml-2 font-display text-lg text-slate-900">UMS-TOOLS</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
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
      </nav>
    </aside>
  );
}
