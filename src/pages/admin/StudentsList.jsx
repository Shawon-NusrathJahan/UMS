import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/admin/users");
        // Filter only students
        const studentUsers = response.data.filter(user => user.role === 'student');
        setStudents(studentUsers);
      } catch (error) {
        console.error("Failed to fetch students:", error);
        setError("Failed to load students");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading students...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center">{error}</div>;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Students</h2>

      <div className="overflow-x-auto bg-white rounded-xl border">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student._id.slice(-6)}</td>
                <td className="font-medium">{student.name}</td>
                <td>{student.email}</td>
                <td>{student.department || 'N/A'}</td>
                <td>
                  <span className="badge badge-primary">{student.role}</span>
                </td>
                <td>
                  <Link to={`/admin/students/${student._id}`} className="btn btn-sm btn-outline">
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {students.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          No students found. Create some student accounts first.
        </div>
      )}
    </div>
  );
}
