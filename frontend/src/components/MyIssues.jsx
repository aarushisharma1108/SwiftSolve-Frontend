import { useState, useEffect } from "react";

export default function MyIssues() {
  const [myIssues, setMyIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const studentId = "S123"; // Replace with actual logged-in student's ID

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const res = await fetch(
          `https://swiftsolve-backend.onrender.com/issues/my-issues/${studentId}`
        );
        if (!res.ok) throw new Error("Failed to fetch issues");
        const data = await res.json();
        setMyIssues(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchIssues();
  }, []);

  const markResolved = async (id) => {
    try {
      const res = await fetch(
        `https://swiftsolve-backend.onrender.com/issues/${id}/status`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "Resolved" }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setMyIssues((prev) =>
          prev.map((issue) =>
            issue._id === id ? { ...issue, status: "Resolved" } : issue
          )
        );
      } else {
        alert(`Failed to update: ${data.msg}`);
      }
    } catch (err) {
      alert("Server error updating issue status");
      console.error("Error:", err);
    }
  };

  if (loading) return <p className="p-6">Loading issues...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">My Issues</h2>

      {myIssues.length === 0 ? (
        <p>No issues raised yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow rounded-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-3">ID</th>
                <th className="text-left p-3">Title</th>
                <th className="text-left p-3">Description</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {myIssues.map((issue) => (
                <tr key={issue._id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{issue._id}</td>
                  <td className="p-3">{issue.title}</td>
                  <td className="p-3 whitespace-normal break-words max-w-[200px]">
                    {issue.description}
                  </td>
                  <td className="p-3">{issue.status || "Open"}</td>
                  <td className="p-3">
                    {issue.status !== "Resolved" && (
                      <button
                        onClick={() => markResolved(issue._id)}
                        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                      >
                        Mark Resolved
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
