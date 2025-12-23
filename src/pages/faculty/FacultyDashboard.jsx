import { useEffect, useRef } from "react";
import { BookOpen, Users, ClipboardCheck, Calendar } from "lucide-react";
import { Chart } from "chart.js/auto";

import logo from "../../assets/faculty_assets/iiuc-logo.png";
import avatar from "../../assets/faculty_assets/hijab.png";

export default function FacultyDashboard() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // 🔴 Destroy old chart (VERY IMPORTANT)
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    // ✅ Create chart
    chartRef.current = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels: ["Algorithms", "DBMS", "TOC"],
        datasets: [
          {
            label: "Mid Term Avg",
            data: [68, 72, 70],
            backgroundColor: "#ED6045",
          },
          {
            label: "Final Term Avg",
            data: [75, 78, 74],
            backgroundColor: "#f5b3a8",
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: "bottom" },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            ticks: { stepSize: 10 },
          },
        },
      },
    });

    // 🧹 Cleanup on unmount
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, []);

  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="fixed top-0 left-0 h-screen w-64 bg-red-950 text-white">
        <div className="flex items-center ml-5 mt-5">
          <img src={logo} className="h-14" alt="IIUC Logo" />
          <h2 className="text-xl font-bold pl-3">Faculty Dashboard</h2>
        </div>

        <ul className="menu mt-5 w-64 font-semibold">
          {[
            "Dashboard",
            "My Courses",
            "Grade Entry",
            "Announcements",
            "Profile Editing",
          ].map((item) => (
            <li key={item} className="hover:bg-[#ED6045]">
              <a>{item}</a>
            </li>
          ))}
        </ul>

        <div className="absolute bottom-3 flex items-center px-5">
          <img src={avatar} className="h-16" alt="Faculty" />
          <ul className="pl-3 text-xs">
            <li className="text-sm font-bold">Fairuj Rahman</li>
            <li>Assistant Professor</li>
            <li>Department: CSE</li>
            <li>ID: 101110101</li>
            <li>
              <button className="btn btn-xs mt-2 bg-[#ED6045] border-none">
                Logout
              </button>
            </li>
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-6 w-full bg-white">
        {/* Profile */}
        <div className="bg-slate-200 rounded-lg p-5 flex items-center">
          <img src={avatar} className="h-60" alt="Profile" />
          <div className="pl-10">
            <h1 className="font-bold text-red-950 text-2xl pb-4 underline">
              Faculty Details
            </h1>
            <ul className="text-lg text-black">
              <li>
                Name: <b>Fairuj Rahman</b>
              </li>
              <li>
                Designation: <b>Assistant Professor</b>
              </li>
              <li>
                Department: <b>CSE</b>
              </li>
              <li>
                Faculty ID: <b>101110101</b>
              </li>
              <li>
                Joining Date: <b>January 1, 2000</b>
              </li>
            </ul>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard icon={<BookOpen />} title="Assigned Courses" value="4" />
          <StatCard icon={<Users />} title="Total Students" value="120" />
          <StatCard
            icon={<ClipboardCheck />}
            title="Pending Grades"
            value="6"
          />
          <StatCard
            icon={<Calendar />}
            title="Upcoming Classes"
            value="No classes scheduled"
          />
        </div>

        {/* Courses & Chart */}
        <section className="mt-10 space-y-8">
          <div className="card bg-slate-300 shadow-md">
            <div className="card-body">
              <div className="flex justify-between">
                <h2 className="text-2xl font-bold text-red-950 mb-4">
                  My Courses (Quick View)
                </h2>
                <a href="#" class="text-sm text-[#ED6045] hover:underline">
                  View all
                </a>
              </div>

              <table className="table">
                <thead className="text-[#ED6045]">
                  <tr>
                    <th>Course Code</th>
                    <th>Course Title</th>
                    <th>Credits</th>
                  </tr>
                </thead>
                <tbody className="text-[#ED6045]">
                  <tr>
                    <td>CSE 2421</td>
                    <td>Algorithms</td>
                    <td>3.0</td>
                  </tr>
                  <tr>
                    <td>CSE 2423</td>
                    <td>DBMS</td>
                    <td>3.0</td>
                  </tr>
                  <tr>
                    <td>CSE 2427</td>
                    <td>TOC</td>
                    <td>3.0</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="card bg-slate-300 shadow">
            <div className="card-body">
              <h2 className="text-2xl font-bold text-red-950 mb-4">
                Grade Overview
              </h2>
              <canvas ref={canvasRef} height="200" />
              <a href="#" class="text-sm text-[#ED6045] hover:underline">
                Go to Grade Entry
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function StatCard({ icon, title, value }) {
  return (
    <div className="card bg-[#ED6045] shadow hover:shadow-md transition cursor-pointer">
      <div className="card-body text-center text-white">
        <div className="flex justify-center gap-3 items-center">
          {icon}
          <h2 className="font-semibold">{title}</h2>
        </div>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}
