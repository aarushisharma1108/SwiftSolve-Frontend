import { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

export default function Overview() {
  const [issues, setIssues] = useState([]);

  // Fetch all issues from backend
  useEffect(() => {
    fetch("https://swiftsolve-backend.onrender.com/issues")
      .then((res) => res.json())
      .then((data) => setIssues(data))
      .catch((err) => console.error("Error fetching issues:", err));
  }, []);

  const totalIssues = issues.length;
  const openIssues = issues.filter((i) => i.status === "Open").length;
  const resolvedIssues = issues.filter((i) => i.status === "Resolved").length;

  const pieData = [
    { name: "Open", value: openIssues },
    { name: "Resolved", value: resolvedIssues },
  ];

  const COLORS = ["#FF4C4C", "#4CAF50"];

  const barData = [
    { name: "Open", count: openIssues },
    { name: "Resolved", count: resolvedIssues },
  ];

  // Recent issues (last 3)
  const recentIssues = [...issues].slice(-3).reverse();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Overview</h2>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-2xl shadow p-4 text-center">
          <p className="text-gray-500">Total Issues</p>
          <p className="text-2xl font-bold">{totalIssues}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-4 text-center">
          <p className="text-gray-500">Open Issues</p>
          <p className="text-2xl font-bold text-red-600">{openIssues}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-4 text-center">
          <p className="text-gray-500">Resolved Issues</p>
          <p className="text-2xl font-bold text-green-600">{resolvedIssues}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Pie Chart */}
        <div className="bg-white rounded-2xl shadow p-4">
          <h3 className="text-lg font-semibold mb-4">Issue Status Pie Chart</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-2xl shadow p-4">
          <h3 className="text-lg font-semibold mb-4">Issues Count</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#4CAF50" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Issues Table */}
      <div className="bg-white rounded-2xl shadow overflow-x-auto">
        <h3 className="text-lg font-semibold p-4 border-b">Recent Issues</h3>
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">#</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Comment (if any)</th>
            </tr>
          </thead>
          <tbody>
            {recentIssues.map((issue, index) => (
              <tr
                key={issue._id || index}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-3">{index + 1}</td>
                <td className="p-3">{issue.title}</td>
                <td
                  className={`p-3 ${
                    issue.status === "Open" ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {issue.status}
                </td>
                {/* <td className="p-3">{issue.raisedBy}</td> */}

                <td className="p-3">
                  {issue.comments?.length > 0 && (
                    <ul className="text-sm text-gray-600 mt-2">
                      {issue.comments.map((c, idx) => (
                        <li key={idx}>
                          💬 <strong>User added a comment</strong>: {c.text}{" "}
                          <span className="text-xs text-gray-400">
                            ({new Date(c.date).toLocaleString()})
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
