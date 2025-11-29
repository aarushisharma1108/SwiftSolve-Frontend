import { useState } from "react";

export default function RaiseIssue() {
  const [newIssue, setNewIssue] = useState({
    title: "",
    description: "",
    raisedBy: "Admin",
  });

  const handleChange = (e) => {
    setNewIssue({ ...newIssue, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Issue Submitted:", newIssue);
    alert("Issue submitted successfully!");
    setNewIssue({ title: "", description: "", raisedBy: "Admin" });
  };

  return (
    <div className="p-6 flex justify-center">
      <div className="w-full max-w-2xl bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Raise a New Issue
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={newIssue.title}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 p-2"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              value={newIssue.description}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 p-2"
            />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 text-white p-3 font-medium hover:bg-blue-700 transition"
          >
            Submit Issue
          </button>
        </form>
      </div>
    </div>
  );
}
