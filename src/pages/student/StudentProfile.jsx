import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function StudentProfile() {
  const { user } = useContext(AuthContext);
  const [tab, setTab] = useState("info");

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">My Profile</h2>

      {/* Profile Card */}
      <div className="bg-white p-6 rounded-xl border flex gap-6 items-center">
        <div className="avatar placeholder">
          <div className="bg-primary text-primary-content rounded-full w-16">
            <span className="text-xl">
              {user?.name?.slice(0, 2).toUpperCase() || "ST"}
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold">{user?.name}</h3>
          <p className="text-sm text-gray-500">Student ID: {user?.studentId}</p>
          <p className="text-sm text-gray-500">
            Department: {user?.department}
          </p>
          <p className="text-sm text-gray-500">
            Semester: {user?.semester}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-bordered">
        <button
          className={`tab ${tab === "info" ? "tab-active" : ""}`}
          onClick={() => setTab("info")}
        >
          Info
        </button>
        <button
          className={`tab ${tab === "courses" ? "tab-active" : ""}`}
          onClick={() => setTab("courses")}
        >
          My Courses
        </button>
        <button
          className={`tab ${tab === "results" ? "tab-active" : ""}`}
          onClick={() => setTab("results")}
        >
          Results
        </button>
        <button
          className={`tab ${tab === "fees" ? "tab-active" : ""}`}
          onClick={() => setTab("fees")}
        >
          Fees
        </button>
      </div>

      {/* Tab Content */}
      <div className="bg-white p-6 rounded-xl border">
        {tab === "info" && <Info user={user} />}
        {tab === "courses" && <Courses />}
        {tab === "results" && <Results />}
        {tab === "fees" && <Fees />}
      </div>
    </div>
  );
}

/* ---------- Tab Components ---------- */

function Info({ user }) {
  return (
    <div className="space-y-2">
      <p>Email: {user?.email}</p>
      <p>Phone: {user?.phone || "Not added"}</p>
      <p>Address: {user?.address || "Not added"}</p>
    </div>
  );
}

function Courses() {
  return (
    <ul className="list-disc pl-5 space-y-1">
      <li>Data Structures</li>
      <li>Database Management Systems</li>
      <li>Operating Systems</li>
    </ul>
  );
}

function Results() {
  return (
    <div>
      <p className="font-medium">Current GPA</p>
      <p className="text-lg">3.78</p>
    </div>
  );
}

function Fees() {
  return (
    <div className="space-y-1">
      <p>Paid: 45,000 BDT</p>
      <p className="text-red-500">Due: 5,000 BDT</p>
    </div>
  );
}
