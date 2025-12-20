import { Link } from "react-router-dom";

const students = [
  {
    id: "S101",
    name: "Ayesha Rahman",
    department: "CSE",
    semester: "4th",
    status: "Active",
  },
  {
    id: "S102",
    name: "Tanvir Ahmed",
    department: "EEE",
    semester: "6th",
    status: "Inactive",
  },
  {
    id: "S103",
    name: "Nusrat Jahan",
    department: "BBA",
    semester: "2nd",
    status: "Active",
  },
];

export default function Students() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Students</h2>

      <div className="overflow-x-auto bg-white rounded-xl border">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Semester</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td className="font-medium">{s.name}</td>
                <td>{s.department}</td>
                <td>{s.semester}</td>
                <td>
                  <span
                    className={`badge ${
                      s.status === "Active"
                        ? "badge-success"
                        : "badge-error"
                    }`}
                  >
                    {s.status}
                  </span>
                </td>
                <td>
                  <Link
                    to={`/admin/students/${s.id}`}
                    className="btn btn-sm btn-outline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
