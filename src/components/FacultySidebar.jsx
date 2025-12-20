import { NavLink } from "react-router-dom";

const FacultySidebar = () => {
  return (
    <div className="fixed top-0 left-0 h-screen w-64 bg-red-950 text-white">
      <div className="flex items-center gap-3 p-5">
        <img src="/ums_assets/IIUC LOGO.png" className="h-12" />
        <h2 className="font-bold">Faculty Dashboard</h2>
      </div>

      <ul className="menu">
        <li><NavLink to="/faculty">Dashboard</NavLink></li>
        <li><NavLink to="/faculty/courses">My Courses</NavLink></li>
        <li><NavLink to="/faculty/grades">Grade Entry</NavLink></li>
        <li><NavLink to="/faculty/profile">Profile</NavLink></li>
      </ul>
    </div>
  );
};

export default FacultySidebar;
