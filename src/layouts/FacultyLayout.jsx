import { Outlet } from "react-router-dom";
import FacultySidebar from "../components/FacultySidebar";

const FacultyLayout = () => {
  return (
    <div className="flex">
      <FacultySidebar />
      <div className="flex-1 ml-64">
        <Outlet />
      </div>
    </div>
  );
};

export default FacultyLayout;
