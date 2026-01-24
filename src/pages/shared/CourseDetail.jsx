import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function CourseDetail() {
  const { user } = useContext(AuthContext);

  return (
    <div className="p-6 bg-white shadow-md rounded-md">
      <h2 className="text-2xl font-bold mb-4">Course Detail</h2>
      <p>Course: Data Structures</p>
      {user.role === "student" && <p>Your Grade: A</p>}
      {user.role === "faculty" && <button className="btn btn-sm bg-red-700 hover:bg-red-800 text-white mt-2">Enter Grades</button>}
    </div>
  );
}

//nothing

