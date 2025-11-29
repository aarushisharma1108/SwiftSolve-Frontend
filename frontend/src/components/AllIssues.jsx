import { useState, useEffect } from "react";

export default function AllIssues() {
  const [issues, setIssues] = useState([]);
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
            user: "Student", // Replace with logged-in user's name/ID
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Comment added successfully!");
        setComment("");
        setSelectedIssue(null);
        fetchIssues(); // Refresh the issue list to show new comment
      } else {
        alert(data.msg || "Error adding comment");
      }
    } catch (error) {
      console.error("Error posting comment:", error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">All Open Issues</h2>

      {issues.length === 0 ? (
        <p>No issues found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow rounded-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-3">ID</th>
                <th className="text-left p-3">Title</th>
                <th className="text-left p-3">Raised By</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Comments</th>
                <th className="text-left p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {issues.map((issue, idx) => (
                <tr
                  key={issue._id || idx}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-3">{idx + 1}</td>
                  <td className="p-3">{issue.title}</td>
                  <td className="p-3">{issue.raisedBy}</td>
                  <td className="p-3 capitalize">{issue.status}</td>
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
      )}
    </div>
  );
}
