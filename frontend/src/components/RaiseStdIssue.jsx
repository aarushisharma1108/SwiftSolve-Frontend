import { useState } from "react";

export default function RaiseIssue() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Example student ID — replace with logged-in student's actual ID
  const studentId = "S123";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(
        "https://swiftsolve-backend.onrender.com/issues",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            description,
            raisedBy: studentId,
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Issue raised successfully!");
        setTitle("");
        setDescription("");
      } else {
        setMessage(`❌ ${data.msg || "Something went wrong"}`);
      }
    } catch (error) {
      setMessage("❌ Server not reachable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Raise a New Issue</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full border rounded p-2"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            value={description}
            placeholder={`Please provide the following details in your description:
• Room number
• Hostel name
• A brief explanation of the issue`}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 w-full border rounded p-2"
            rows={7}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`${
            loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          } text-white px-4 py-2 rounded`}
        >
          {loading ? "Submitting..." : "Submit Issue"}
        </button>

        {message && <p className="mt-4 text-sm">{message}</p>}
      </form>
    </div>
  );
}
