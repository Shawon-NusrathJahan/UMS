import { Users, GraduationCap, DollarSign, FileText } from "lucide-react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

// Register chart components
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Dashboard() {
  const data = {
    labels: ["CSE", "EEE", "BBA", "LAW"],
    datasets: [
      {
        label: "Total Students",
        data: [420, 310, 280, 150],
        backgroundColor: "#6366f1",
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <h2 className="text-2xl font-display text-slate-900">Dashboard</h2>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Stat title="Total Students" value="12,450" icon={<Users />} />
        <Stat title="Faculty Members" value="842" icon={<GraduationCap />} />
        <Stat title="Course Revenue" value="$2.4M" icon={<DollarSign />} />
        <Stat title="New Applications" value="1,204" icon={<FileText />} />
      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-xl border">
        <h3 className="mb-4 font-medium text-slate-800">
          Students by Department
        </h3>
        <Bar data={data} />
      </div>
    </div>
  );
}

function Stat({ title, value, icon }) {
  return (
    <div className="bg-white p-5 rounded-xl border shadow-sm">
      <div className="flex justify-between">
        <div>
          <p className="text-xs text-slate-500 uppercase">{title}</p>
          <h3 className="text-2xl font-semibold text-slate-900">{value}</h3>
        </div>
        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
          {icon}
        </div>
      </div>
    </div>
  );
}
