import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function StudentDetail() {
  const { id } = useParams();
  const [tab, setTab] = useState("info");
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        // Note: In a real app, you'd have an endpoint to get a single user
        // For now, we'll get all users and filter
        const response = await axios.get("http://localhost:5000/api/admin/users");
        const foundStudent = response.data.find(user => user._id === id);
        if (foundStudent) {
          setStudent(foundStudent);
        } else {
          setError("Student not found");
        }
      } catch (error) {
        console.error("Failed to fetch student:", error);
        setError("Failed to load student details");
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id]);

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading student details...</div>;
  }

  if (error || !student) {
    return <div className="text-red-500 text-center">{error || "Student not found"}</div>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Student Profile</h2>

      {/* Profile Card */}
      <div className="bg-white p-6 rounded-xl border flex gap-6">
        <div className="avatar placeholder">
          <div className="bg-neutral text-neutral-content rounded-full w-16">
            <span className="text-xl">{student.name.charAt(0)}</span>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold">{student.name}</h3>
          <p className="text-sm text-gray-500">Email: {student.email}</p>
          <p className="text-sm text-gray-500">Department: {student.department || 'N/A'}</p>
          <p className="text-sm text-gray-500">Role: {student.role}</p>
          <p className="text-sm text-gray-500">Joined: {new Date(student.createdAt).toLocaleDateString()}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-bordered">
        <button
          className={`tab ${tab === "info" && "tab-active"}`}
          onClick={() => setTab("info")}
        >
          Info
        </button>
        <button
          className={`tab ${tab === "courses" && "tab-active"}`}
          onClick={() => setTab("courses")}
        >
          Courses
        </button>
        <button
          className={`tab ${tab === "results" && "tab-active"}`}
          onClick={() => setTab("results")}
        >
          Results
        </button>
        <button
          className={`tab ${tab === "fees" && "tab-active"}`}
          onClick={() => setTab("fees")}
        >
          Fees
        </button>
      </div>

      {/* Tab Content */}
      <div className="bg-white p-6 rounded-xl border">
        {tab === "info" && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Personal Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-medium">Full Name:</label>
                <p>{student.name}</p>
              </div>
              <div>
                <label className="font-medium">Email:</label>
                <p>{student.email}</p>
              </div>
              <div>
                <label className="font-medium">Department:</label>
                <p>{student.department || 'N/A'}</p>
              </div>
              <div>
                <label className="font-medium">Role:</label>
                <p>{student.role}</p>
              </div>
              <div>
                <label className="font-medium">Joined:</label>
                <p>{new Date(student.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        )}
        {tab === "courses" && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Enrolled Courses</h3>
            <p className="text-gray-500">Course enrollment data will be displayed here.</p>
          </div>
        )}
        {tab === "results" && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Academic Results</h3>
            <p className="text-gray-500">Grade and GPA information will be displayed here.</p>
          </div>
        )}
        {tab === "fees" && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Fee Information</h3>
            <p className="text-gray-500">Fee payment and due information will be displayed here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
