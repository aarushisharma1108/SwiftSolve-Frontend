import { useState, useEffect } from "react";

export default function Issues() {
  const [issues, setIssues] = useState([]);
  const [filterStatus, setFilterStatus] = useState("All");
  const [comment, setComment] = useState("");
  const [selectedIssue, setSelectedIssue] = useState(null);

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      const res = await fetch("https://swiftsolve-backend.onrender.com/issues");
      const data = await res.json();
      setIssues(data);
    } catch (error) {
      console.error("Error fetching issues:", error);
    }
  };

  const handleComment = async (issueId) => {
    if (!comment.trim()) return alert("Please enter a comment.");

    try {
      const res = await fetch(
        `https://swiftsolve-backend.onrender.com/issues/${issueId}/comment`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            comment,
            user: "Student", // Replace with actual logged-in user
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Comment added successfully!");
        setComment("");
        setSelectedIssue(null);
        fetchIssues(); // Refresh the list
      } else {
        alert(data.msg || "Error adding comment");
      }
    } catch (error) {
      console.error("Error posting comment:", error);
    }
  };

  const filteredIssues =
    filterStatus === "All"
      ? issues
      : issues.filter((issue) => issue.status === filterStatus);

  return (
    <div className="p-6 flex flex-col">
      <div className="w-full flex flex-col space-y-6">
        {/* Header + Filter */}
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Issues</h2>
          <div>
            <label className="mr-2 font-medium text-gray-700">
              Filter by Status:
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-lg border border-gray-300 p-2"
            >
              <option value="All">All</option>
              <option value="Open">Open</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow rounded-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-3">ID</th>
                <th className="text-left p-3">Title</th>
                <th className="text-left p-3">Description</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Comments</th>
                <th className="text-left p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredIssues.map((issue) => (
                <tr key={issue._id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{issue._id}</td>
                  <td className="p-3">{issue.title}</td>
                  <td className="p-3 whitespace-normal break-words max-w-[200px]">
                    {issue.description}
                  </td>
                  <td className="p-3">{issue.status || "Open"}</td>

                  {/* Comments */}
                  <td className="p-3">
                    {issue.comments && issue.comments.length > 0 ? (
                      <ul className="list-disc list-inside text-sm text-gray-700">
                        {issue.comments.map((c, i) => (
                          <li key={i}>
                            <strong>{c.author}:</strong> {c.text}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-400 italic">No comments</p>
                    )}
                  </td>

                  {/* Add Comment Action */}
                  <td className="p-3">
                    {selectedIssue === issue._id ? (
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          className="border rounded p-1 flex-1"
                          placeholder="Add comment..."
                        />
                        <button
                          onClick={() => handleComment(issue._id)}
                          className="bg-blue-600 text-white px-3 rounded hover:bg-blue-700"
                        >
                          Submit
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setSelectedIssue(issue._id)}
                        className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
                      >
                        Comment
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
