import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const navigate = useNavigate();

  const [adminInfo, setAdminInfo] = useState({
    name: "Name",
    email: "abc@example.com",
    password: "abc123", // current password (for demo purposes)
  });

  const [selectedField, setSelectedField] = useState("");
  const [fieldValue, setFieldValue] = useState(""); // for name/email
  const [passwords, setPasswords] = useState({ old: "", new: "", confirm: "" });

  const handleFieldChange = (e) => {
    setFieldValue(e.target.value);
  };

  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handleSaveField = (e) => {
    e.preventDefault();
    if (!fieldValue) return alert("Please enter a value");
    setAdminInfo({ ...adminInfo, [selectedField]: fieldValue });
    alert(`${selectedField} updated successfully!`);
    setFieldValue("");
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passwords.old !== adminInfo.password) {
      return alert("Old password is incorrect!");
    }
    if (passwords.new !== passwords.confirm) {
      return alert("New passwords do not match!");
    }
    setAdminInfo({ ...adminInfo, password: passwords.new });
    alert("Password updated successfully!");
    setPasswords({ old: "", new: "", confirm: "" });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="p-6 flex justify-center">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Settings</h2>

        {/* Select field */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select detail to update:
          </label>
          <select
            value={selectedField}
            onChange={(e) => {
              setSelectedField(e.target.value);
              setFieldValue(adminInfo[e.target.value] || "");
            }}
            className="w-full rounded-lg border border-gray-300 p-2"
          >
            <option value="">-- Select --</option>
            <option value="name">Name</option>
            <option value="email">Email</option>
            <option value="password">Password</option>
          </select>
        </div>

        {/* Update Name or Email */}
        {(selectedField === "name" || selectedField === "email") && (
          <form onSubmit={handleSaveField} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 capitalize">
                {selectedField}
              </label>
              <input
                type="text"
                value={fieldValue}
                onChange={handleFieldChange}
                className="mt-1 w-full rounded-lg border border-gray-300 p-2"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 text-white p-3 font-medium hover:bg-blue-700 transition"
            >
              Update {selectedField}
            </button>
          </form>
        )}

        {/* Update Password */}
        {selectedField === "password" && (
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Old Password
              </label>
              <input
                type="password"
                name="old"
                value={passwords.old}
                onChange={handlePasswordChange}
                className="mt-1 w-full rounded-lg border border-gray-300 p-2"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                New Password
              </label>
              <input
                type="password"
                name="new"
                value={passwords.new}
                onChange={handlePasswordChange}
                className="mt-1 w-full rounded-lg border border-gray-300 p-2"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Confirm New Password
              </label>
              <input
                type="password"
                name="confirm"
                value={passwords.confirm}
                onChange={handlePasswordChange}
                className="mt-1 w-full rounded-lg border border-gray-300 p-2"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-green-600 text-white p-3 font-medium hover:bg-green-700 transition"
            >
              Update Password
            </button>
          </form>
        )}

        {/* Logout button */}
        <button
          onClick={handleLogout}
          className="w-full rounded-lg bg-red-600 text-white p-3 font-medium hover:bg-red-700 transition mt-4"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
