import { useParams } from "react-router-dom";
import { useState } from "react";

export default function StudentProfile() {
  const { id } = useParams();
  const [tab, setTab] = useState("info");

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Student Profile</h2>

      {/* Profile Card */}
      <div className="bg-white p-6 rounded-xl border flex gap-6">
        <div className="avatar placeholder">
          <div className="bg-neutral text-neutral-content rounded-full w-16">
            <span className="text-xl">ST</span>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold">Student ID: {id}</h3>
          <p className="text-sm text-gray-500">Department: CSE</p>
          <p className="text-sm text-gray-500">Semester: 4th</p>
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
        {tab === "info" && <Info />}
        {tab === "courses" && <Courses />}
        {tab === "results" && <Results />}
        {tab === "fees" && <Fees />}
      </div>
    </div>
  );
}

function Info() {
  return <p>Basic student information goes here.</p>;
}

function Courses() {
  return (
    <ul className="list-disc pl-5">
      <li>Data Structures</li>
      <li>Database Management Systems</li>
      <li>Operating Systems</li>
    </ul>
  );
}

function Results() {
  return <p>GPA: 3.78 (Mock Data)</p>;
}

function Fees() {
  return <p>Paid: 45,000 BDT | Due: 5,000 BDT</p>;
}
