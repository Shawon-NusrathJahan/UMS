import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

export default function FacultyLayout() {
  return (
    <div className="min-h-screen">
      <Outlet />
    </div>
  );
}
